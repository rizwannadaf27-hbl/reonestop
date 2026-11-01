import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getAuthenticatedUser } from "@/lib/auth";

export const dynamic = "force-dynamic";

/**
 * GET - Retrieve audit history for Coming Soon configuration changes.
 * Strictly restricted to Super Admin users only (Section 10).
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
    if (!isSuperAdmin) {
      return NextResponse.json(
        { error: "Access denied. Dedicated Coming Soon audit history is restricted to Super Admin only." },
        { status: 403 }
      );
    }

    const auditLogs = await prisma.auditLog.findMany({
      where: { action: "COMING_SOON_TOGGLE" },
      orderBy: { timestamp: "desc" },
      take: 100,
    });

    return NextResponse.json({
      success: true,
      count: auditLogs.length,
      auditLogs,
    });
  } catch (error: any) {
    console.error("Coming Soon audit log fetch error:", error);
    return NextResponse.json(
      { error: error.message || "Failed to load Coming Soon audit history" },
      { status: 500 }
    );
  }
}
