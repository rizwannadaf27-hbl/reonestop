import { NextResponse } from "next/server";
import { z } from "zod";
import { getAuthenticatedUser } from "@/lib/auth";
import { isSuperAdmin } from "@/lib/permissions";
import { logAuditEvent } from "@/lib/audit";
import {
  getPlatformDataMode,
  setPlatformDataMode,
  getAdminPasswordVisibilitySetting,
  isDemoUserEmail,
  isDemoProperty,
  DEMO_NON_ADMIN_EMAILS,
  DEMO_ADMIN_EMAIL,
} from "@/lib/dataMode";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

const updateSchema = z.object({
  mode: z.enum(["DEMO", "ACTUAL"]),
});

// GET - Publicly returns active platform mode; for Super Admin / Admin also returns separation summary
export async function GET(req: Request) {
  try {
    const state = await getPlatformDataMode();
    const visibility = await getAdminPasswordVisibilitySetting();

    let adminDemoPassword: string | null = null;
    if (state.demoLoginEnabled && visibility.showAdminPasswordOnMainLogin) {
      const adminUser = await prisma.user.findUnique({
        where: { email: DEMO_ADMIN_EMAIL },
        select: { plainPassword: true },
      });
      adminDemoPassword = adminUser?.plainPassword || "admin123";
    }

    const publicState = {
      ...state,
      showAdminPasswordOnMainLogin: visibility.showAdminPasswordOnMainLogin,
      adminDemoPassword,
    };

    const { searchParams } = new URL(req.url);
    const includeSummary = searchParams.get("summary") === "true";

    if (!includeSummary) {
      return NextResponse.json(publicState, {
        headers: { "Cache-Control": "no-store, max-age=0" },
      });
    }

    const user = await getAuthenticatedUser(req);
    if (!user || user.role !== "ADMIN") {
      return NextResponse.json(publicState);
    }

    const [users, properties] = await Promise.all([
      prisma.user.findMany({
        select: {
          id: true,
          customId: true,
          name: true,
          email: true,
          phone: true,
          role: true,
          isApproved: true,
          isSuspended: true,
          createdAt: true,
          updatedAt: true,
        },
        orderBy: { updatedAt: "desc" },
      }),
      prisma.property.findMany({
        select: {
          id: true,
          title: true,
          status: true,
          transactionType: true,
          price: true,
          isGuestSubmission: true,
          guestName: true,
          updatedAt: true,
          owner: { select: { email: true, name: true, role: true } },
          images: { select: { url: true }, take: 2 },
        },
        orderBy: { updatedAt: "desc" },
      }),
    ]);

    const demoUsers = users.filter((u) => isDemoUserEmail(u.email));
    const actualUsers = users.filter((u) => !isDemoUserEmail(u.email));

    const demoProperties = properties.filter((p) => isDemoProperty(p));
    const actualProperties = properties.filter((p) => !isDemoProperty(p));

    return NextResponse.json(
      {
        ...state,
        isSuperAdmin: isSuperAdmin(user),
        summary: {
          demoUsersCount: demoUsers.length,
          actualUsersCount: actualUsers.length,
          demoPropertiesCount: demoProperties.length,
          actualPropertiesCount: actualProperties.length,
          demoUsers,
          actualUsers,
          demoProperties: demoProperties.slice(0, 25).map((p) => ({
            ...p,
            price: parseFloat(p.price.toString()),
          })),
          actualProperties: actualProperties.slice(0, 25).map((p) => ({
            ...p,
            price: parseFloat(p.price.toString()),
          })),
          demoLoginEmails: DEMO_NON_ADMIN_EMAILS,
        },
      },
      { headers: { "Cache-Control": "no-store, max-age=0" } }
    );
  } catch (error) {
    console.error("Data mode GET error:", error);
    return NextResponse.json({ error: "Failed to load data mode" }, { status: 500 });
  }
}

// PUT - Super Admin Only: Toggle between DEMO and ACTUAL data/login mode
export async function PUT(req: Request) {
  try {
    const user = await getAuthenticatedUser(req);
    if (!user || !isSuperAdmin(user)) {
      return NextResponse.json(
        { error: "Forbidden. Only Super Admin can switch between Demo and Actual Data modes." },
        { status: 403 }
      );
    }

    const body = await req.json();
    const parsed = updateSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid mode specified" }, { status: 400 });
    }

    const prevState = await getPlatformDataMode();
    const nextState = await setPlatformDataMode(parsed.data.mode, user.email);

    await logAuditEvent({
      userId: user.id,
      userName: user.name || user.email,
      userRole: user.role,
      action: "SWITCH_PLATFORM_DATA_MODE",
      recordId: "platform_data_mode",
      status: "SUCCESS",
      req,
      details: {
        previousMode: prevState.mode,
        newMode: nextState.mode,
        demoLoginEnabled: nextState.demoLoginEnabled,
        actualDataEnabled: nextState.actualDataEnabled,
      },
    });

    return NextResponse.json({
      success: true,
      ...nextState,
      message:
        nextState.mode === "DEMO"
          ? "Demo Mode enabled. Actual user/owner/agent data is saved and disabled."
          : "Actual Data Mode enabled. Demo data and demo login information are now disabled.",
    });
  } catch (error) {
    console.error("Data mode PUT error:", error);
    return NextResponse.json({ error: "Failed to update data mode" }, { status: 500 });
  }
}
