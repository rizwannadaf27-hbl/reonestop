import { NextResponse } from "next/server";
import { getAuthenticatedUser } from "@/lib/auth";
import { getAllEvaluatedComingSoon, updateComingSoonPageStatus } from "@/lib/comingSoon";

export const dynamic = "force-dynamic";

/**
 * GET - Retrieve all Coming Soon records with Saved and Effective statuses.
 * Accessible to authorized Super Admin and Admin users.
 */
export async function GET(req: Request) {
  try {
    const user = await getAuthenticatedUser(req);
    if (!user || user.role !== "ADMIN") {
      return NextResponse.json(
        { error: "Access denied. Administrator privileges required." },
        { status: 403 }
      );
    }

    const isSuperAdmin = user.isSuperAdmin === true || user.email === "admin@rentahouse.in";
    const configs = await getAllEvaluatedComingSoon();
    const homeItem = configs.find((c) => c.pageKey === "home");

    return NextResponse.json(
      {
        success: true,
        homeOverrideActive: homeItem?.isComingSoon === true,
        isSuperAdmin,
        configs,
      },
      {
        headers: {
          "Cache-Control": "no-store, no-cache, must-revalidate, proxy-revalidate, max-age=0",
        },
      }
    );
  } catch (error: any) {
    console.error("Admin Coming Soon GET error:", error);
    return NextResponse.json(
      { error: error.message || "Failed to load Coming Soon configurations" },
      { status: 500 }
    );
  }
}

/**
 * PUT - Update Coming Soon status (ON/OFF) and optional administrative remarks.
 * Accessible to authorized Super Admin and Admin users.
 */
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
    const { pageKey, isComingSoon, remarks } = body;

    if (!pageKey || typeof isComingSoon !== "boolean") {
      return NextResponse.json(
        { error: "Page identifier (pageKey) and boolean status (isComingSoon) are required." },
        { status: 400 }
      );
    }

    const result = await updateComingSoonPageStatus({
      pageKey,
      isComingSoon,
      remarks,
      user: {
        id: user.id,
        name: user.name,
        role: user.role,
        email: user.email,
      },
      req,
    });

    const homeItem = result.allEvaluated.find((c) => c.pageKey === "home");

    return NextResponse.json({
      success: true,
      message: `Updated Coming Soon status for ${result.updatedItem.pageName} to ${isComingSoon ? "ON" : "OFF"}.`,
      updatedItem: result.updatedItem,
      configs: result.allEvaluated,
      homeOverrideActive: homeItem?.isComingSoon === true,
    });
  } catch (error: any) {
    console.error("Admin Coming Soon PUT error:", error);
    return NextResponse.json(
      { error: error.message || "Failed to update Coming Soon configuration" },
      { status: 500 }
    );
  }
}
