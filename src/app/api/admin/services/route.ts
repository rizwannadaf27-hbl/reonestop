import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getAuthenticatedUser } from "@/lib/auth";
import { isSuperAdmin } from "@/lib/permissions";
import { logAuditEvent } from "@/lib/audit";
import { revalidatePath } from "next/cache";

export async function GET(req: Request) {
  try {
    const user = await getAuthenticatedUser(req);
    if (!user || !isSuperAdmin(user)) {
      if (user) {
        await logAuditEvent({
          userId: user.id,
          userName: user.name,
          userRole: user.role,
          action: "UNAUTHORIZED_SERVICE_MANAGEMENT_ACCESS",
          status: "FAILED",
          details: { error: "User is not a Super Admin" },
          req,
        });
      }
      return NextResponse.json({ error: "Access restricted to Super Admin only." }, { status: 403 });
    }

    const services = await prisma.reService.findMany({
      orderBy: [{ displayOrder: "asc" }, { createdAt: "asc" }],
      include: {
        assignments: {
          include: {
            user: { select: { id: true, name: true, email: true, role: true, avatar: true } },
            group: { select: { id: true, name: true, description: true } },
          },
        },
      },
    });

    // Also get requirement counts per service
    const requirementCounts = await prisma.propertyRequirement.groupBy({
      by: ["service"],
      _count: { id: true },
    });

    const countMap: Record<string, number> = {};
    for (const item of requirementCounts) {
      countMap[item.service.toLowerCase()] = item._count.id;
    }

    const enrichedServices = services.map(s => ({
      ...s,
      requirementsCount: countMap[s.slug.toLowerCase()] || countMap[s.name.toLowerCase()] || 0,
    }));

    // Fetch candidate users and groups for assignment pickers
    const users = await prisma.user.findMany({
      where: { isSuspended: false },
      select: { id: true, name: true, email: true, role: true, avatar: true },
      orderBy: { name: "asc" },
    });

    const groups = await prisma.userGroup.findMany({
      include: {
        _count: { select: { members: true } },
      },
      orderBy: { name: "asc" },
    });

    return NextResponse.json({
      services: enrichedServices,
      users,
      groups,
    });
  } catch (error) {
    console.error("Super Admin services fetch error:", error);
    return NextResponse.json({ error: "Failed to fetch services." }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const user = await getAuthenticatedUser(req);
    if (!user || !isSuperAdmin(user)) {
      return NextResponse.json({ error: "Access restricted to Super Admin only." }, { status: 403 });
    }

    const body = await req.json();
    const { action } = body;

    // ── ACTION: REORDER SERVICES ──
    if (action === "reorder") {
      const { orderedIds } = body as { orderedIds: string[] };
      if (!Array.isArray(orderedIds)) {
        return NextResponse.json({ error: "Invalid orderedIds array" }, { status: 400 });
      }

      await prisma.$transaction(
        orderedIds.map((id, index) =>
          prisma.reService.update({
            where: { id },
            data: { displayOrder: index + 1 },
          })
        )
      );

      await logAuditEvent({
        userId: user.id,
        userName: user.name,
        userRole: user.role,
        action: "SERVICES_REORDERED",
        status: "SUCCESS",
        details: { newOrderCount: orderedIds.length, orderedIds },
        req,
      });

      revalidatePath("/");
      return NextResponse.json({ message: "Services reordered successfully." });
    }

    // ── ACTION: TOGGLE ACTIVE ──
    if (action === "toggleActive") {
      const { id, isActive } = body;
      const updated = await prisma.reService.update({
        where: { id },
        data: { isActive: Boolean(isActive) },
      });

      await logAuditEvent({
        userId: user.id,
        userName: user.name,
        userRole: user.role,
        action: isActive ? "SERVICE_ACTIVATED" : "SERVICE_DEACTIVATED",
        serviceId: updated.id,
        serviceName: updated.name,
        status: "SUCCESS",
        details: { isActive },
        req,
      });

      revalidatePath("/");
      return NextResponse.json({ message: `Service ${isActive ? "activated" : "deactivated"} successfully.`, service: updated });
    }

    // ── ACTION: TOGGLE SHOW ON HOME ──
    if (action === "toggleShowOnHome") {
      const { id, showOnHome } = body;
      const updated = await prisma.reService.update({
        where: { id },
        data: { showOnHome: Boolean(showOnHome) },
      });

      await logAuditEvent({
        userId: user.id,
        userName: user.name,
        userRole: user.role,
        action: "SERVICE_HOME_VISIBILITY_CHANGED",
        serviceId: updated.id,
        serviceName: updated.name,
        status: "SUCCESS",
        details: { showOnHome },
        req,
      });

      revalidatePath("/");
      return NextResponse.json({ message: `Service Home visibility updated to ${showOnHome}.`, service: updated });
    }

    // ── ACTION: ASSIGN USER OR GROUP ──
    if (action === "assign") {
      const { serviceId, userId: targetUserId, groupId: targetGroupId, permissions } = body;
      if (!serviceId || (!targetUserId && !targetGroupId)) {
        return NextResponse.json({ error: "Service ID and User ID or Group ID required." }, { status: 400 });
      }

      const perms = {
        canView: permissions?.canView !== undefined ? Boolean(permissions.canView) : true,
        canCreate: Boolean(permissions?.canCreate),
        canEdit: Boolean(permissions?.canEdit),
        canUpdate: Boolean(permissions?.canUpdate),
        canDelete: Boolean(permissions?.canDelete),
        canPublish: Boolean(permissions?.canPublish),
        canRespondEmail: Boolean(permissions?.canRespondEmail),
      };

      let assignment;
      if (targetUserId) {
        assignment = await prisma.serviceAssignment.upsert({
          where: { serviceId_userId: { serviceId, userId: targetUserId } },
          update: perms,
          create: { serviceId, userId: targetUserId, ...perms },
          include: {
            user: { select: { id: true, name: true, email: true } },
            service: { select: { id: true, name: true } },
          },
        });
      } else {
        assignment = await prisma.serviceAssignment.upsert({
          where: { serviceId_groupId: { serviceId, groupId: targetGroupId } },
          update: perms,
          create: { serviceId, groupId: targetGroupId, ...perms },
          include: {
            group: { select: { id: true, name: true } },
            service: { select: { id: true, name: true } },
          },
        });
      }

      await logAuditEvent({
        userId: user.id,
        userName: user.name,
        userRole: user.role,
        action: targetUserId ? "USER_ASSIGNED_TO_SERVICE" : "GROUP_ASSIGNED_TO_SERVICE",
        serviceId,
        serviceName: assignment.service.name,
        recordId: assignment.id,
        status: "SUCCESS",
        details: {
          targetUserId,
          targetGroupId,
          permissions: perms,
        },
        req,
      });

      return NextResponse.json({ message: "Assignment updated successfully.", assignment });
    }

    // ── ACTION: REMOVE ASSIGNMENT ──
    if (action === "removeAssignment") {
      const { assignmentId } = body;
      if (!assignmentId) {
        return NextResponse.json({ error: "Assignment ID required." }, { status: 400 });
      }

      const existing = await prisma.serviceAssignment.findUnique({
        where: { id: assignmentId },
        include: { service: true, user: true, group: true },
      });

      if (!existing) {
        return NextResponse.json({ error: "Assignment not found." }, { status: 404 });
      }

      await prisma.serviceAssignment.delete({ where: { id: assignmentId } });

      await logAuditEvent({
        userId: user.id,
        userName: user.name,
        userRole: user.role,
        action: "SERVICE_ASSIGNMENT_REMOVED",
        serviceId: existing.serviceId,
        serviceName: existing.service.name,
        recordId: assignmentId,
        status: "SUCCESS",
        details: {
          removedUser: existing.user ? { id: existing.user.id, name: existing.user.name } : null,
          removedGroup: existing.group ? { id: existing.group.id, name: existing.group.name } : null,
        },
        req,
      });

      return NextResponse.json({ message: "Assignment removed successfully." });
    }

    // ── STANDARD CREATE NEW SERVICE ──
    const { name, slug, description, icon, displayOrder, isActive, showOnHome } = body;
    if (!name || !slug) {
      return NextResponse.json({ error: "Service Name and Slug are required." }, { status: 400 });
    }

    const cleanSlug = slug.trim().toLowerCase().replace(/[^a-z0-9_-]/g, "_");

    const existingService = await prisma.reService.findUnique({
      where: { slug: cleanSlug },
    });
    if (existingService) {
      return NextResponse.json({ error: `Service with slug '${cleanSlug}' already exists.` }, { status: 400 });
    }

    const service = await prisma.reService.create({
      data: {
        name: name.trim(),
        slug: cleanSlug,
        description: description?.trim() || null,
        icon: icon || "Briefcase",
        displayOrder: Number(displayOrder) || (await prisma.reService.count()) + 1,
        isActive: isActive !== undefined ? Boolean(isActive) : true,
        showOnHome: showOnHome !== undefined ? Boolean(showOnHome) : true,
        isSystem: false,
      },
    });

    await logAuditEvent({
      userId: user.id,
      userName: user.name,
      userRole: user.role,
      action: "SERVICE_CREATED",
      serviceId: service.id,
      serviceName: service.name,
      recordId: service.id,
      status: "SUCCESS",
      details: { name: service.name, slug: service.slug, displayOrder: service.displayOrder },
      req,
    });

    revalidatePath("/");
    return NextResponse.json({ message: "Service created successfully.", service });
  } catch (error: any) {
    console.error("Super Admin service POST error:", error);
    return NextResponse.json({ error: error.message || "Operation failed." }, { status: 500 });
  }
}

export async function PUT(req: Request) {
  try {
    const user = await getAuthenticatedUser(req);
    if (!user || !isSuperAdmin(user)) {
      return NextResponse.json({ error: "Access restricted to Super Admin only." }, { status: 403 });
    }

    const body = await req.json();
    const { id, name, slug, description, icon, displayOrder, isActive, showOnHome } = body;

    if (!id) {
      return NextResponse.json({ error: "Service ID is required." }, { status: 400 });
    }

    const existing = await prisma.reService.findUnique({ where: { id } });
    if (!existing) {
      return NextResponse.json({ error: "Service not found." }, { status: 404 });
    }

    const updateData: any = {};
    if (name !== undefined) updateData.name = name.trim();
    if (slug !== undefined) updateData.slug = slug.trim().toLowerCase().replace(/[^a-z0-9_-]/g, "_");
    if (description !== undefined) updateData.description = description?.trim() || null;
    if (icon !== undefined) updateData.icon = icon;
    if (displayOrder !== undefined) updateData.displayOrder = Number(displayOrder);
    if (isActive !== undefined) updateData.isActive = Boolean(isActive);
    if (showOnHome !== undefined) updateData.showOnHome = Boolean(showOnHome);

    const updated = await prisma.reService.update({
      where: { id },
      data: updateData,
    });

    await logAuditEvent({
      userId: user.id,
      userName: user.name,
      userRole: user.role,
      action: "SERVICE_UPDATED",
      serviceId: updated.id,
      serviceName: updated.name,
      recordId: updated.id,
      status: "SUCCESS",
      details: {
        before: { name: existing.name, slug: existing.slug, isActive: existing.isActive, showOnHome: existing.showOnHome },
        after: updateData,
      },
      req,
    });

    revalidatePath("/");
    return NextResponse.json({ message: "Service updated successfully.", service: updated });
  } catch (error: any) {
    console.error("Super Admin service PUT error:", error);
    return NextResponse.json({ error: error.message || "Update failed." }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  try {
    const user = await getAuthenticatedUser(req);
    if (!user || !isSuperAdmin(user)) {
      return NextResponse.json({ error: "Access restricted to Super Admin only." }, { status: 403 });
    }

    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json({ error: "Service ID is required." }, { status: 400 });
    }

    const service = await prisma.reService.findUnique({ where: { id } });
    if (!service) {
      return NextResponse.json({ error: "Service not found." }, { status: 404 });
    }

    // ── DATA PROTECTION REQUIREMENT (Section 4.2) ──
    // Check if this service has existing associated business records (PropertyRequirement)
    const associatedCount = await prisma.propertyRequirement.count({
      where: {
        OR: [
          { service: { equals: service.name, mode: "insensitive" } },
          { service: { equals: service.slug, mode: "insensitive" } },
        ],
      },
    });

    if (associatedCount > 0) {
      // Prevent permanent deletion to protect historical business transactions
      return NextResponse.json({
        error: `Cannot delete '${service.name}' because it has ${associatedCount} existing requirement records. Please deactivate it instead to preserve audit history and historical transactions.`,
        hasAssociatedRecords: true,
        associatedCount,
      }, { status: 409 });
    }

    await prisma.reService.delete({ where: { id } });

    await logAuditEvent({
      userId: user.id,
      userName: user.name,
      userRole: user.role,
      action: "SERVICE_REMOVED",
      serviceId: service.id,
      serviceName: service.name,
      recordId: service.id,
      status: "SUCCESS",
      details: { removedService: { name: service.name, slug: service.slug } },
      req,
    });

    revalidatePath("/");
    return NextResponse.json({ message: `Service '${service.name}' deleted successfully.` });
  } catch (error: any) {
    console.error("Super Admin service DELETE error:", error);
    return NextResponse.json({ error: error.message || "Delete failed." }, { status: 500 });
  }
}
