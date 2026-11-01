import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getAuthenticatedUser } from "@/lib/auth";
import { isSuperAdmin } from "@/lib/permissions";
import { logAuditEvent } from "@/lib/audit";

export async function GET(req: Request) {
  try {
    const user = await getAuthenticatedUser(req);
    if (!user || !isSuperAdmin(user)) {
      if (user) {
        await logAuditEvent({
          userId: user.id,
          userName: user.name,
          userRole: user.role,
          action: "UNAUTHORIZED_AUDIT_LOG_ACCESS_ATTEMPT",
          status: "FAILED",
          details: { error: "Non-Super-Admin attempted to access Audit Logs." },
          req,
        });
      }
      return NextResponse.json({ error: "Access restricted to Super Admin only." }, { status: 403 });
    }

    const { searchParams } = new URL(req.url);
    const search = searchParams.get("search")?.trim() || "";
    const action = searchParams.get("action")?.trim() || "";
    const status = searchParams.get("status")?.trim() || "";
    const service = searchParams.get("service")?.trim() || "";
    const fromDate = searchParams.get("from");
    const toDate = searchParams.get("to");
    const page = parseInt(searchParams.get("page") || "1", 10);
    const limit = parseInt(searchParams.get("limit") || "50", 10);
    const skip = (page - 1) * limit;

    const where: any = {};

    if (action) {
      where.action = action;
    }

    if (status) {
      where.status = status;
    }

    if (service) {
      where.OR = [
        { serviceName: { contains: service, mode: "insensitive" } },
        { serviceId: service },
      ];
    }

    if (search) {
      where.OR = [
        { userName: { contains: search, mode: "insensitive" } },
        { userRole: { contains: search, mode: "insensitive" } },
        { action: { contains: search, mode: "insensitive" } },
        { serviceName: { contains: search, mode: "insensitive" } },
        { recordId: { contains: search, mode: "insensitive" } },
      ];
    }

    if (fromDate || toDate) {
      where.timestamp = {};
      if (fromDate) where.timestamp.gte = new Date(fromDate);
      if (toDate) where.timestamp.lte = new Date(toDate);
    }

    const [logs, total] = await Promise.all([
      prisma.auditLog.findMany({
        where,
        orderBy: { timestamp: "desc" },
        skip,
        take: limit,
      }),
      prisma.auditLog.count({ where }),
    ]);

    // Unique actions for filters
    const distinctActions = await prisma.auditLog.findMany({
      select: { action: true },
      distinct: ["action"],
    });

    return NextResponse.json({
      logs,
      total,
      page,
      totalPages: Math.ceil(total / limit),
      availableActions: distinctActions.map(a => a.action),
    });
  } catch (error) {
    console.error("Super Admin audit logs fetch error:", error);
    return NextResponse.json({ error: "Failed to fetch audit logs." }, { status: 500 });
  }
}
