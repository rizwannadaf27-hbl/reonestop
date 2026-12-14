import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getAuthenticatedUser, comparePassword, hashPassword } from "@/lib/auth";
import { isSuperAdmin } from "@/lib/permissions";
import { logAuditEvent } from "@/lib/audit";
import {
  ADMIN_LOGIN_PASSWORD_VISIBILITY_KEY,
  getAdminPasswordVisibilitySetting,
} from "@/lib/dataMode";

export const dynamic = "force-dynamic";

const changePasswordSchema = z
  .object({
    currentPassword: z.string().min(1, "Current password is required"),
    newPassword: z.string().min(8, "New password must be at least 8 characters long"),
    confirmPassword: z.string().min(1, "Please confirm your new password"),
  })
  .refine((d) => d.newPassword === d.confirmPassword, {
    message: "New password and confirmation do not match",
    path: ["confirmPassword"],
  });

const visibilitySchema = z.object({
  showAdminPasswordOnMainLogin: z.boolean(),
});

// GET - Fetch current admin info + main login password visibility setting
export async function GET(req: Request) {
  try {
    const user = await getAuthenticatedUser(req);
    if (!user || user.role !== "ADMIN") {
      return NextResponse.json(
        { error: "Access denied. Administrator privileges required." },
        { status: 403 }
      );
    }

    const visibility = await getAdminPasswordVisibilitySetting();

    return NextResponse.json(
      {
        admin: {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
          isSuperAdmin: isSuperAdmin(user),
        },
        ...visibility,
      },
      { headers: { "Cache-Control": "no-store, max-age=0" } }
    );
  } catch (error) {
    console.error("Admin security GET error:", error);
    return NextResponse.json({ error: "Failed to load admin security settings" }, { status: 500 });
  }
}

// POST - Allow authenticated Admin to change their own password
export async function POST(req: Request) {
  try {
    const user = await getAuthenticatedUser(req);
    if (!user || user.role !== "ADMIN") {
      return NextResponse.json(
        { error: "Access denied. Administrator privileges required." },
        { status: 403 }
      );
    }

    const body = await req.json();
    const parsed = changePasswordSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0].message },
        { status: 400 }
      );
    }

    const { currentPassword, newPassword } = parsed.data;

    const dbUser = await prisma.user.findUnique({
      where: { id: user.id },
      select: { id: true, email: true, name: true, role: true, passwordHash: true },
    });

    if (!dbUser) {
      return NextResponse.json({ error: "Admin account not found" }, { status: 404 });
    }

    const valid = await comparePassword(currentPassword, dbUser.passwordHash);
    if (!valid) {
      return NextResponse.json(
        { error: "Current password is incorrect." },
        { status: 401 }
      );
    }

    const passwordHash = await hashPassword(newPassword);

    await prisma.user.update({
      where: { id: dbUser.id },
      data: {
        passwordHash,
        plainPassword: newPassword,
      },
    });

    await logAuditEvent({
      userId: dbUser.id,
      userName: dbUser.name || dbUser.email,
      userRole: dbUser.role,
      action: "ADMIN_CHANGE_OWN_PASSWORD",
      recordId: dbUser.id,
      status: "SUCCESS",
      req,
      details: { email: dbUser.email },
    });

    return NextResponse.json({
      success: true,
      message: "Your administrator password has been updated successfully.",
    });
  } catch (error) {
    console.error("Admin change own password error:", error);
    return NextResponse.json({ error: "Failed to update password." }, { status: 500 });
  }
}

// PUT - Toggle whether Admin password is visible on the main login page
export async function PUT(req: Request) {
  try {
    const user = await getAuthenticatedUser(req);
    if (!user || user.role !== "ADMIN") {
      return NextResponse.json(
        { error: "Access denied. Administrator privileges required." },
        { status: 403 }
      );
    }

    const body = await req.json();
    const parsed = visibilitySchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid visibility flag" }, { status: 400 });
    }

    const payload = {
      showAdminPasswordOnMainLogin: parsed.data.showAdminPasswordOnMainLogin,
      updatedAt: new Date().toISOString(),
      updatedByEmail: user.email,
    };

    await prisma.systemSetting.upsert({
      where: { key: ADMIN_LOGIN_PASSWORD_VISIBILITY_KEY },
      create: {
        key: ADMIN_LOGIN_PASSWORD_VISIBILITY_KEY,
        value: JSON.stringify(payload),
      },
      update: {
        value: JSON.stringify(payload),
      },
    });

    await logAuditEvent({
      userId: user.id,
      userName: user.name || user.email,
      userRole: user.role,
      action: "TOGGLE_ADMIN_MAIN_LOGIN_PASSWORD_VISIBILITY",
      recordId: ADMIN_LOGIN_PASSWORD_VISIBILITY_KEY,
      status: "SUCCESS",
      req,
      details: {
        showAdminPasswordOnMainLogin: payload.showAdminPasswordOnMainLogin,
      },
    });

    return NextResponse.json({
      success: true,
      ...payload,
      message: payload.showAdminPasswordOnMainLogin
        ? "Admin password visibility on main login page is now ENABLED."
        : "Admin password is now HIDDEN on the main login page.",
    });
  } catch (error) {
    console.error("Admin security PUT error:", error);
    return NextResponse.json({ error: "Failed to update login password visibility." }, { status: 500 });
  }
}
