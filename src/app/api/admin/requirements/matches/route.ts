import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getAuthenticatedUser } from "@/lib/auth";
import { MatchActionStatus } from "@prisma/client";
import { logAuditEvent } from "@/lib/audit";
import { getEffectivePermissions } from "@/lib/permissions";
import { crossCheckPropertyWithRequirements } from "@/lib/requirementMatching";

export const dynamic = "force-dynamic";

// GET - Retrieve all Requirement Matches for Admin ("Requirement Met" Table)
export async function GET(req: Request) {
  try {
    const user = await getAuthenticatedUser(req);
    if (!user || user.role !== "ADMIN") {
      return NextResponse.json({ error: "Access denied. Administrator privileges required." }, { status: 403 });
    }

    const { searchParams } = new URL(req.url);
    const actionStatus = searchParams.get("actionStatus");
    const service = searchParams.get("service");
    const search = searchParams.get("search")?.trim();

    const where: any = {};
    if (actionStatus && actionStatus !== "ALL") {
      where.actionStatus = actionStatus as MatchActionStatus;
    }

    if (service && service !== "ALL") {
      where.requirement = { service };
    }

    if (search) {
      where.OR = [
        { requirement: { requirementCode: { contains: search, mode: "insensitive" } } },
        { requirement: { userName: { contains: search, mode: "insensitive" } } },
        { requirement: { contactNumber: { contains: search } } },
        { requirement: { city: { contains: search, mode: "insensitive" } } },
        { requirement: { location: { contains: search, mode: "insensitive" } } },
        { property: { title: { contains: search, mode: "insensitive" } } },
        { property: { fullAddress: { contains: search, mode: "insensitive" } } },
        { property: { contactNumber: { contains: search } } },
        { matchReason: { contains: search, mode: "insensitive" } },
      ];
    }

    const matches = await prisma.requirementMatch.findMany({
      where,
      orderBy: { updatedAt: "desc" },
      include: {
        requirement: {
          select: {
            id: true,
            requirementCode: true,
            service: true,
            category: true,
            subcategory: true,
            city: true,
            location: true,
            bhk: true,
            customBhk: true,
            siteSize: true,
            siteFacing: true,
            acres: true,
            rooms: true,
            contactNumber: true,
            email: true,
            userName: true,
            status: true,
            specifications: true,
            createdAt: true,
          },
        },
        property: {
          select: {
            id: true,
            title: true,
            category: true,
            subcategory: true,
            transactionType: true,
            price: true,
            pricePerSqFt: true,
            monthlyRent: true,
            securityDeposit: true,
            status: true,
            fullAddress: true,
            contactNumber: true,
            contactEmail: true,
            guestName: true,
            ownerType: true,
            bhk: true,
            customBhk: true,
            siteSize: true,
            facing: true,
            acres: true,
            createdAt: true,
            city: { select: { id: true, name: true } },
            locality: { select: { id: true, name: true } },
            images: {
              take: 1,
              orderBy: { sortOrder: "asc" },
              select: { url: true },
            },
            owner: {
              select: { id: true, name: true, phone: true, email: true },
            },
          },
        },
      },
    });

    // Format Decimal prices to numeric floats
    const formattedMatches = matches.map((m, idx) => ({
      slNo: idx + 1,
      id: m.id,
      requirementId: m.requirementId,
      propertyId: m.propertyId,
      matchedFields: m.matchedFields,
      matchReason: m.matchReason,
      actionStatus: m.actionStatus,
      actionNotes: m.actionNotes,
      notifiedAdmin: m.notifiedAdmin,
      createdAt: m.createdAt,
      updatedAt: m.updatedAt,
      // Direct Admin & Public Links
      buyerRequirementLink: `/admin/requirements?reqId=${m.requirement.id}`,
      sellerPropertyLink: `/admin/properties?editId=${m.property.id}`,
      publicPropertyLink: `/properties/${m.property.id}`,
      requirement: m.requirement,
      property: {
        ...m.property,
        price: parseFloat(m.property.price.toString()),
        perSqFtPrice: m.property.pricePerSqFt ? parseFloat(m.property.pricePerSqFt.toString()) : null,
        monthlyRent: m.property.monthlyRent ? parseFloat(m.property.monthlyRent.toString()) : null,
        securityDeposit: m.property.securityDeposit ? parseFloat(m.property.securityDeposit.toString()) : null,
      },
    }));

    return NextResponse.json({
      success: true,
      count: formattedMatches.length,
      matches: formattedMatches,
    });
  } catch (error: any) {
    console.error("Fetch requirement matches error:", error);
    return NextResponse.json({ error: error.message || "Failed to fetch requirement matches" }, { status: 500 });
  }
}

// PUT - Update Match Action Details (Accepted, Updated User, Waiting for Response, User Liked, User Rejected, Deal Done)
export async function PUT(req: Request) {
  try {
    const user = await getAuthenticatedUser(req);
    if (!user || user.role !== "ADMIN") {
      return NextResponse.json({ error: "Access denied. Administrator privileges required." }, { status: 403 });
    }

    const body = await req.json();
    const { matchId, actionStatus, actionNotes } = body;

    if (!matchId) {
      return NextResponse.json({ error: "Match ID is required." }, { status: 400 });
    }

    // Validate action status
    const validStatuses = Object.values(MatchActionStatus);
    if (actionStatus && !validStatuses.includes(actionStatus as MatchActionStatus)) {
      return NextResponse.json({
        error: `Invalid action status. Must be one of: ${validStatuses.join(", ")}`,
      }, { status: 400 });
    }

    const existingMatch = await prisma.requirementMatch.findUnique({
      where: { id: matchId },
      include: { requirement: true, property: true },
    });

    if (!existingMatch) {
      return NextResponse.json({ error: "Requirement match not found." }, { status: 404 });
    }

    const updateData: any = {};
    if (actionStatus) {
      updateData.actionStatus = actionStatus as MatchActionStatus;
    }
    if (actionNotes !== undefined) {
      updateData.actionNotes = actionNotes;
    }

    const updatedMatch = await prisma.requirementMatch.update({
      where: { id: matchId },
      data: updateData,
      include: {
        requirement: true,
        property: {
          include: {
            city: true,
            locality: true,
            images: { take: 1, orderBy: { sortOrder: "asc" } },
          },
        },
      },
    });

    // Log administrative action update
    await logAuditEvent({
      userId: user.id,
      userName: user.name,
      userRole: user.role,
      action: "REQUIREMENT_MATCH_ACTION_UPDATE",
      serviceName: "Selling-Buying Matcher",
      recordId: matchId,
      status: "SUCCESS",
      details: {
        requirementCode: existingMatch.requirement.requirementCode,
        propertyId: existingMatch.propertyId,
        previousStatus: existingMatch.actionStatus,
        newStatus: actionStatus || existingMatch.actionStatus,
        notes: actionNotes,
      },
      req,
    });

    return NextResponse.json({
      success: true,
      message: "Action details updated successfully.",
      match: {
        ...updatedMatch,
        property: {
          ...updatedMatch.property,
          price: parseFloat(updatedMatch.property.price.toString()),
        },
      },
    });
  } catch (error: any) {
    console.error("Update match action error:", error);
    return NextResponse.json({ error: error.message || "Failed to update action details" }, { status: 500 });
  }
}

// POST - Trigger Manual Cross-Check for a Property or Run Full Re-Scan
export async function POST(req: Request) {
  try {
    const user = await getAuthenticatedUser(req);
    if (!user || user.role !== "ADMIN") {
      return NextResponse.json({ error: "Access denied. Administrator privileges required." }, { status: 403 });
    }

    const body = await req.json();
    const { propertyId, rescanAll } = body;

    if (propertyId) {
      const results = await crossCheckPropertyWithRequirements(propertyId);
      return NextResponse.json({
        success: true,
        message: `Cross-check completed. Found ${results.length} matches.`,
        matches: results,
      });
    }

    if (rescanAll) {
      // Fetch all active or pending properties
      const properties = await prisma.property.findMany({
        select: { id: true },
      });

      let totalMatches = 0;
      for (const prop of properties) {
        const found = await crossCheckPropertyWithRequirements(prop.id);
        totalMatches += found.length;
      }

      return NextResponse.json({
        success: true,
        message: `Full scan completed across ${properties.length} properties. Total matches found: ${totalMatches}.`,
        totalMatches,
      });
    }

    return NextResponse.json({ error: "Provide propertyId or set rescanAll: true" }, { status: 400 });
  } catch (error: any) {
    console.error("Trigger match error:", error);
    return NextResponse.json({ error: error.message || "Failed to trigger cross-check" }, { status: 500 });
  }
}

// DELETE - Delete a Requirement Met match record
export async function DELETE(req: Request) {
  try {
    const user = await getAuthenticatedUser(req);
    if (!user || user.role !== "ADMIN") {
      return NextResponse.json({ error: "Access denied. Administrator privileges required." }, { status: 403 });
    }

    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json({ error: "Match ID is required." }, { status: 400 });
    }

    const existing = await prisma.requirementMatch.findUnique({
      where: { id },
      include: {
        requirement: { select: { requirementCode: true, service: true } },
      },
    });

    if (!existing) {
      return NextResponse.json({ error: "Requirement Met record not found." }, { status: 404 });
    }

    const perms = await getEffectivePermissions(user.id, existing.requirement.service.toLowerCase());
    if (!perms.canDelete && !perms.isSuperAdmin) {
      return NextResponse.json({ error: "Permission denied: canDelete permission required." }, { status: 403 });
    }

    await prisma.requirementMatch.delete({ where: { id } });

    await logAuditEvent({
      userId: user.id,
      userName: user.name,
      userRole: user.role,
      action: "DELETE_REQUIREMENT_MATCH",
      serviceName: existing.requirement.service,
      recordId: existing.requirement.requirementCode,
      status: "SUCCESS",
      req,
      details: { matchId: id, propertyId: existing.propertyId },
    });

    return NextResponse.json({
      success: true,
      message: `Requirement Met match for ${existing.requirement.requirementCode} deleted successfully.`,
    });
  } catch (error: any) {
    console.error("Delete requirement match error:", error);
    return NextResponse.json({ error: error.message || "Failed to delete Requirement Met record." }, { status: 500 });
  }
}
