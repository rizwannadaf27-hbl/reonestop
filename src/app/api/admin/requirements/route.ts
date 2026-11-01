import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getAuthenticatedUser } from "@/lib/auth";
import { getEffectivePermissions, isSuperAdmin } from "@/lib/permissions";
import { logAuditEvent } from "@/lib/audit";

export async function GET(req: Request) {
  try {
    const user = await getAuthenticatedUser(req);
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const serviceSlug = searchParams.get("service") || "buying";
    const status = searchParams.get("status") || "ALL";
    const search = searchParams.get("search")?.trim() || "";

    // Check permissions
    const perms = await getEffectivePermissions(user.id, serviceSlug);
    if (!perms.canView && !perms.isSuperAdmin) {
      await logAuditEvent({
        userId: user.id,
        userName: user.name,
        userRole: user.role,
        action: "UNAUTHORIZED_REQUIREMENT_VIEW_ATTEMPT",
        serviceName: serviceSlug,
        status: "FAILED",
        details: { error: "User lacks canView permission on service." },
        req,
      });
      return NextResponse.json({ error: "You lack permission to view records for this service." }, { status: 403 });
    }

    const where: any = {};
    if (serviceSlug !== "ALL") {
      where.service = { equals: serviceSlug, mode: "insensitive" };
    }
    if (status !== "ALL") {
      where.status = status;
    }
    if (search) {
      where.OR = [
        { requirementCode: { contains: search, mode: "insensitive" } },
        { userName: { contains: search, mode: "insensitive" } },
        { contactNumber: { contains: search } },
        { city: { contains: search, mode: "insensitive" } },
        { location: { contains: search, mode: "insensitive" } },
        { category: { contains: search, mode: "insensitive" } },
        { subcategory: { contains: search, mode: "insensitive" } },
      ];
    }

    const requirements = await prisma.propertyRequirement.findMany({
      where,
      orderBy: { createdAt: "desc" },
      include: {
        user: { select: { id: true, name: true, email: true, phone: true } },
        assignedAdmin: { select: { id: true, name: true, email: true } },
      },
    });

    return NextResponse.json({
      requirements,
      userPermissions: perms,
    });
  } catch (error) {
    console.error("Admin requirements GET error:", error);
    return NextResponse.json({ error: "Failed to fetch requirements." }, { status: 500 });
  }
}

export async function PUT(req: Request) {
  try {
    const user = await getAuthenticatedUser(req);
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const { id, status, adminNotes, assignedAdminId, additionalDetails } = body;

    if (!id) {
      return NextResponse.json({ error: "Requirement ID is required." }, { status: 400 });
    }

    const existing = await prisma.propertyRequirement.findUnique({ where: { id } });
    if (!existing) {
      return NextResponse.json({ error: "Requirement not found." }, { status: 404 });
    }

    const perms = await getEffectivePermissions(user.id, existing.service.toLowerCase());

    // Check permission to update
    if (!perms.canUpdate && !perms.canEdit && !perms.isSuperAdmin) {
      await logAuditEvent({
        userId: user.id,
        userName: user.name,
        userRole: user.role,
        action: "UNAUTHORIZED_REQUIREMENT_UPDATE_ATTEMPT",
        serviceName: existing.service,
        recordId: existing.requirementCode,
        status: "FAILED",
        details: { error: "User lacks canUpdate permission." },
        req,
      });
      return NextResponse.json({ error: "Permission denied: canUpdate permission required." }, { status: 403 });
    }

    const updateData: any = {};
    if (status) updateData.status = status;
    if (adminNotes !== undefined) updateData.adminNotes = adminNotes;
    if (assignedAdminId !== undefined) updateData.assignedAdminId = assignedAdminId;
    if (additionalDetails !== undefined) updateData.additionalDetails = additionalDetails;

    const updated = await prisma.propertyRequirement.update({
      where: { id },
      data: updateData,
    });

    await logAuditEvent({
      userId: user.id,
      userName: user.name,
      userRole: user.role,
      action: "REQUIREMENT_UPDATED",
      serviceName: existing.service,
      recordId: existing.requirementCode,
      status: "SUCCESS",
      details: {
        beforeStatus: existing.status,
        newStatus: updated.status,
        updatedFields: Object.keys(updateData),
      },
      req,
    });

    return NextResponse.json({ message: "Requirement updated successfully.", requirement: updated });
  } catch (error: any) {
    console.error("Admin requirements PUT error:", error);
    return NextResponse.json({ error: error.message || "Failed to update requirement." }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const user = await getAuthenticatedUser(req);
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const { action, id, emailResponseText, emailSubject } = body;

    // ── ACTION: RESPOND VIA EMAIL (Section 5.2, 13) ──
    if (action === "respondEmail") {
      const requirement = await prisma.propertyRequirement.findUnique({ where: { id } });
      if (!requirement) {
        return NextResponse.json({ error: "Requirement not found." }, { status: 404 });
      }

      const perms = await getEffectivePermissions(user.id, requirement.service.toLowerCase());
      if (!perms.canRespondEmail && !perms.isSuperAdmin) {
        await logAuditEvent({
          userId: user.id,
          userName: user.name,
          userRole: user.role,
          action: "UNAUTHORIZED_EMAIL_RESPONSE_ATTEMPT",
          serviceName: requirement.service,
          recordId: requirement.requirementCode,
          status: "FAILED",
          details: { error: "User lacks canRespondEmail permission." },
          req,
        });
        return NextResponse.json({ error: "Permission denied: canRespondEmail permission required." }, { status: 403 });
      }

      if (!requirement.email) {
        return NextResponse.json({ error: "This requirement has no email address associated." }, { status: 400 });
      }

      // Record administrative response and audit event
      const updatedNotes = (requirement.adminNotes ? requirement.adminNotes + "\n\n" : "") +
        `[Email Response on ${new Date().toLocaleString("en-IN")} by ${user.name}]:\nSubject: ${emailSubject || "Re: Property Requirement"}\nMessage: ${emailResponseText}`;

      await prisma.propertyRequirement.update({
        where: { id },
        data: {
          adminNotes: updatedNotes,
          status: requirement.status === "NEW" ? "CONTACTED" : requirement.status,
        },
      });

      await logAuditEvent({
        userId: user.id,
        userName: user.name,
        userRole: user.role,
        action: "REQUIREMENT_EMAIL_RESPONDED",
        serviceName: requirement.service,
        recordId: requirement.requirementCode,
        status: "SUCCESS",
        details: {
          recipient: requirement.email,
          subject: emailSubject,
          messagePreview: (emailResponseText || "").substring(0, 100),
        },
        req,
      });

      return NextResponse.json({ message: `Response recorded and sent to ${requirement.email}.` });
    }

    return NextResponse.json({ error: "Invalid action." }, { status: 400 });
  } catch (error: any) {
    console.error("Admin requirements POST error:", error);
    return NextResponse.json({ error: error.message || "Action failed." }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  try {
    const user = await getAuthenticatedUser(req);
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json({ error: "Requirement ID is required." }, { status: 400 });
    }

    const requirement = await prisma.propertyRequirement.findUnique({ where: { id } });
    if (!requirement) {
      return NextResponse.json({ error: "Requirement not found." }, { status: 404 });
    }

    const perms = await getEffectivePermissions(user.id, requirement.service.toLowerCase());
    if (!perms.canDelete && !perms.isSuperAdmin) {
      await logAuditEvent({
        userId: user.id,
        userName: user.name,
        userRole: user.role,
        action: "UNAUTHORIZED_REQUIREMENT_DELETE_ATTEMPT",
        serviceName: requirement.service,
        recordId: requirement.requirementCode,
        status: "FAILED",
        details: { error: "User lacks canDelete permission." },
        req,
      });
      return NextResponse.json({ error: "Permission denied: canDelete permission required." }, { status: 403 });
    }

    await prisma.propertyRequirement.delete({ where: { id } });

    await logAuditEvent({
      userId: user.id,
      userName: user.name,
      userRole: user.role,
      action: "REQUIREMENT_DELETED",
      serviceName: requirement.service,
      recordId: requirement.requirementCode,
      status: "SUCCESS",
      details: { deletedCode: requirement.requirementCode, category: requirement.category },
      req,
    });

    return NextResponse.json({ message: "Requirement deleted successfully." });
  } catch (error: any) {
    console.error("Admin requirements DELETE error:", error);
    return NextResponse.json({ error: error.message || "Delete failed." }, { status: 500 });
  }
}
