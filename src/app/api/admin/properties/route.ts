import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { getAuthenticatedUser } from "@/lib/auth";
import { logAuditEvent } from "@/lib/audit";
import { crossCheckPropertyWithRequirements } from "@/lib/requirementMatching";
import { 
  PropertyStatus, 
  TransactionType, 
  PropertyType, 
  FurnishingStatus, 
  PossessionStatus, 
  FacingDirection, 
  AreaUnit, 
  OwnershipType, 
  TenantPreference,
  PropertyImageCategory
} from "@prisma/client";

export const dynamic = "force-dynamic";

// GET - List properties partitioned by Active, Suspended, Archived OR single property by ID
export async function GET(req: Request) {
  try {
    const user = await getAuthenticatedUser(req);
    if (!user || user.role !== "ADMIN") {
      return NextResponse.json({ error: "Access denied. Administrator privileges required." }, { status: 403 });
    }

    const { searchParams } = new URL(req.url);
    const propertyId = searchParams.get("id");
    const ownerId = searchParams.get("ownerId");

    // Single Property Full Details for Viewing & Editing
    if (propertyId) {
      const prop = await prisma.property.findUnique({
        where: { id: propertyId },
        include: {
          city: true,
          locality: true,
          images: { orderBy: { sortOrder: "asc" } },
          amenities: { include: { amenity: true } },
          owner: { select: { id: true, name: true, email: true, phone: true, role: true, customId: true } },
        },
      });

      if (!prop) {
        return NextResponse.json({ error: "Property not found" }, { status: 404 });
      }

      return NextResponse.json({
        property: {
          ...prop,
          price: parseFloat(prop.price.toString()),
          monthlyRent: prop.monthlyRent ? parseFloat(prop.monthlyRent.toString()) : null,
          securityDeposit: prop.securityDeposit ? parseFloat(prop.securityDeposit.toString()) : null,
          maintenanceCharges: prop.maintenanceCharges ? parseFloat(prop.maintenanceCharges.toString()) : null,
        },
      });
    }

    const whereClause: any = {};
    if (ownerId) {
      whereClause.ownerId = ownerId;
    }

    const properties = await prisma.property.findMany({
      where: whereClause,
      include: {
        images: { take: 1, orderBy: { sortOrder: "asc" } },
        city: { select: { id: true, name: true } },
        locality: { select: { id: true, name: true } },
        owner: { select: { id: true, customId: true, name: true, role: true, email: true } },
      },
      orderBy: { updatedAt: "desc" },
    });

    const formatProp = (p: any) => ({
      ...p,
      price: parseFloat(p.price.toString()),
      monthlyRent: p.monthlyRent ? parseFloat(p.monthlyRent.toString()) : null,
      securityDeposit: p.securityDeposit ? parseFloat(p.securityDeposit.toString()) : null,
      maintenanceCharges: p.maintenanceCharges ? parseFloat(p.maintenanceCharges.toString()) : null,
    });

    const active = properties
      .filter((p) => p.status === PropertyStatus.ACTIVE)
      .map(formatProp);

    const pending = properties
      .filter((p) => p.status === PropertyStatus.PENDING_VERIFICATION || p.status === PropertyStatus.DRAFT)
      .map(formatProp);

    const changesRequested = properties
      .filter((p) => p.status === PropertyStatus.CHANGES_REQUESTED)
      .map(formatProp);

    const approved = properties
      .filter((p) => p.status === PropertyStatus.APPROVED)
      .map(formatProp);

    const rejected = properties
      .filter((p) => p.status === PropertyStatus.REJECTED)
      .map(formatProp);

    const suspended = properties
      .filter((p) => p.status === PropertyStatus.SUSPENDED)
      .map(formatProp);

    const archived = properties
      .filter((p) => p.status === PropertyStatus.ARCHIVED)
      .map(formatProp);

    return NextResponse.json({ 
      active, 
      pending, 
      changesRequested, 
      approved, 
      rejected, 
      suspended, 
      archived 
    });
  } catch (error: any) {
    console.error("Admin fetch properties error:", error);
    return NextResponse.json({ error: "Failed to fetch admin properties" }, { status: 500 });
  }
}

// POST - Quick actions: toggleStatus, suspend, activate, archive, restore, toggleFeatured, delete
export async function POST(req: Request) {
  try {
    const user = await getAuthenticatedUser(req);
    if (!user || user.role !== "ADMIN") {
      return NextResponse.json({ error: "Access denied. Administrator privileges required." }, { status: 403 });
    }

    const body = await req.json();
    const { id, action, reason, targetStatus } = body;

    if (!id) {
      return NextResponse.json({ error: "Property ID is required" }, { status: 400 });
    }

    const existing = await prisma.property.findUnique({
      where: { id },
      include: {
        images: { take: 1, orderBy: { sortOrder: "asc" } },
        city: { select: { id: true, name: true } },
        locality: { select: { id: true, name: true } },
        owner: { select: { id: true, customId: true, name: true, role: true, email: true } },
      },
    });

    if (!existing) {
      return NextResponse.json({ error: "Property not found" }, { status: 404 });
    }

    // 0a. Approve Property
    if (action === "approve") {
      const updated = await prisma.property.update({
        where: { id },
        data: {
          status: PropertyStatus.APPROVED,
          isVerified: true,
          approvedAt: new Date(),
          approvedById: user.id,
          rejectionReason: null,
          changesRequestedNotes: null,
        },
        include: {
          images: { take: 1, orderBy: { sortOrder: "asc" } },
          city: { select: { id: true, name: true } },
          locality: { select: { id: true, name: true } },
          owner: { select: { id: true, customId: true, name: true, role: true, email: true } },
        },
      });

      await logAuditEvent({
        userId: user.id,
        userName: user.name,
        userRole: user.role,
        action: "PROPERTY_APPROVED",
        serviceName: "Selling",
        recordId: id,
        status: "SUCCESS",
        details: { previousStatus: existing.status, newStatus: "APPROVED" },
        req,
      });

      revalidatePath("/");
      revalidatePath("/properties");
      revalidatePath(`/properties/${id}`);
      revalidatePath("/admin/properties");

      return NextResponse.json({
        message: "Property approved successfully",
        property: { ...updated, price: parseFloat(updated.price.toString()) },
      });
    }

    // 0b. Publish Property (Active on site)
    if (action === "publish") {
      const updated = await prisma.property.update({
        where: { id },
        data: {
          status: PropertyStatus.ACTIVE,
          isVerified: true,
          publishedAt: new Date(),
          approvedAt: existing.approvedAt || new Date(),
          approvedById: existing.approvedById || user.id,
          rejectionReason: null,
          changesRequestedNotes: null,
        },
        include: {
          images: { take: 1, orderBy: { sortOrder: "asc" } },
          city: { select: { id: true, name: true } },
          locality: { select: { id: true, name: true } },
          owner: { select: { id: true, customId: true, name: true, role: true, email: true } },
        },
      });

      await logAuditEvent({
        userId: user.id,
        userName: user.name,
        userRole: user.role,
        action: "PROPERTY_PUBLISHED",
        serviceName: "Selling",
        recordId: id,
        status: "SUCCESS",
        details: { previousStatus: existing.status, newStatus: "ACTIVE" },
        req,
      });

      revalidatePath("/");
      revalidatePath("/properties");
      revalidatePath(`/properties/${id}`);
      revalidatePath("/admin/properties");

      return NextResponse.json({
        message: "Property published successfully and is now active on the site",
        property: { ...updated, price: parseFloat(updated.price.toString()) },
      });
    }

    // 0c. Request Changes
    if (action === "requestChanges") {
      const updated = await prisma.property.update({
        where: { id },
        data: {
          status: PropertyStatus.CHANGES_REQUESTED,
          changesRequestedNotes: reason || body.notes || "Modifications requested by administrator",
        },
        include: {
          images: { take: 1, orderBy: { sortOrder: "asc" } },
          city: { select: { id: true, name: true } },
          locality: { select: { id: true, name: true } },
          owner: { select: { id: true, customId: true, name: true, role: true, email: true } },
        },
      });

      await logAuditEvent({
        userId: user.id,
        userName: user.name,
        userRole: user.role,
        action: "PROPERTY_CHANGES_REQUESTED",
        serviceName: "Selling",
        recordId: id,
        status: "SUCCESS",
        details: { notes: reason || body.notes },
        req,
      });

      revalidatePath("/admin/properties");

      return NextResponse.json({
        message: "Changes requested from property submitter",
        property: { ...updated, price: parseFloat(updated.price.toString()) },
      });
    }

    // 0d. Reject Property
    if (action === "reject") {
      const updated = await prisma.property.update({
        where: { id },
        data: {
          status: PropertyStatus.REJECTED,
          rejectionReason: reason || "Listing rejected by administrator",
        },
        include: {
          images: { take: 1, orderBy: { sortOrder: "asc" } },
          city: { select: { id: true, name: true } },
          locality: { select: { id: true, name: true } },
          owner: { select: { id: true, customId: true, name: true, role: true, email: true } },
        },
      });

      await logAuditEvent({
        userId: user.id,
        userName: user.name,
        userRole: user.role,
        action: "PROPERTY_REJECTED",
        serviceName: "Selling",
        recordId: id,
        status: "SUCCESS",
        details: { reason: reason || "Rejected by administrator" },
        req,
      });

      revalidatePath("/admin/properties");

      return NextResponse.json({
        message: "Property listing rejected",
        property: { ...updated, price: parseFloat(updated.price.toString()) },
      });
    }

    // 1. Toggle Status between Active and Suspended
    if (action === "toggleStatus") {
      const nextStatus = existing.status === PropertyStatus.ACTIVE 
        ? PropertyStatus.SUSPENDED 
        : PropertyStatus.ACTIVE;

      const updated = await prisma.property.update({
        where: { id },
        data: {
          status: nextStatus,
          isVerified: nextStatus === PropertyStatus.ACTIVE ? true : undefined,
          rejectionReason: nextStatus === PropertyStatus.SUSPENDED ? (reason || "Suspended by Administrator") : null,
        },
        include: {
          images: { take: 1, orderBy: { sortOrder: "asc" } },
          city: { select: { id: true, name: true } },
          locality: { select: { id: true, name: true } },
          owner: { select: { id: true, customId: true, name: true, role: true, email: true } },
        },
      });

      revalidatePath("/");
      revalidatePath("/properties");
      revalidatePath(`/properties/${id}`);
      revalidatePath("/admin/properties");
      revalidatePath("/dashboard/properties");

      return NextResponse.json({
        message: `Property status changed to ${nextStatus}`,
        property: {
          ...updated,
          price: parseFloat(updated.price.toString()),
        },
      });
    }

    // 2. Explicit Suspend Action
    if (action === "suspend") {
      const updated = await prisma.property.update({
        where: { id },
        data: {
          status: PropertyStatus.SUSPENDED,
          rejectionReason: reason || "Suspended by Administrator",
        },
        include: {
          images: { take: 1, orderBy: { sortOrder: "asc" } },
          city: { select: { id: true, name: true } },
          locality: { select: { id: true, name: true } },
          owner: { select: { id: true, customId: true, name: true, role: true, email: true } },
        },
      });

      revalidatePath("/");
      revalidatePath("/properties");
      revalidatePath(`/properties/${id}`);
      revalidatePath("/admin/properties");
      revalidatePath("/dashboard/properties");

      return NextResponse.json({
        message: "Property suspended successfully",
        property: {
          ...updated,
          price: parseFloat(updated.price.toString()),
        },
      });
    }

    // 3. Explicit Activate / Reactivate Action
    if (action === "activate" || action === "reactivate") {
      const updated = await prisma.property.update({
        where: { id },
        data: {
          status: PropertyStatus.ACTIVE,
          isVerified: true,
          rejectionReason: null,
        },
        include: {
          images: { take: 1, orderBy: { sortOrder: "asc" } },
          city: { select: { id: true, name: true } },
          locality: { select: { id: true, name: true } },
          owner: { select: { id: true, customId: true, name: true, role: true, email: true } },
        },
      });

      revalidatePath("/");
      revalidatePath("/properties");
      revalidatePath(`/properties/${id}`);
      revalidatePath("/admin/properties");
      revalidatePath("/dashboard/properties");

      return NextResponse.json({
        message: "Property activated successfully",
        property: {
          ...updated,
          price: parseFloat(updated.price.toString()),
        },
      });
    }

    // 4. Archive (Soft-delete)
    if (action === "archive") {
      const updated = await prisma.property.update({
        where: { id },
        data: {
          status: PropertyStatus.ARCHIVED,
          rejectionReason: reason || "Archived by Administrator",
        },
        include: {
          images: { take: 1, orderBy: { sortOrder: "asc" } },
          city: { select: { id: true, name: true } },
          locality: { select: { id: true, name: true } },
          owner: { select: { id: true, customId: true, name: true, role: true, email: true } },
        },
      });

      revalidatePath("/");
      revalidatePath("/properties");
      revalidatePath(`/properties/${id}`);
      revalidatePath("/admin/properties");
      revalidatePath("/dashboard/properties");

      return NextResponse.json({
        message: "Property moved to Deleted / Archived",
        property: {
          ...updated,
          price: parseFloat(updated.price.toString()),
        },
      });
    }

    // 5. Restore from Archive
    if (action === "restore") {
      const updated = await prisma.property.update({
        where: { id },
        data: {
          status: PropertyStatus.ACTIVE,
          isVerified: true,
          rejectionReason: null,
        },
        include: {
          images: { take: 1, orderBy: { sortOrder: "asc" } },
          city: { select: { id: true, name: true } },
          locality: { select: { id: true, name: true } },
          owner: { select: { id: true, customId: true, name: true, role: true, email: true } },
        },
      });

      revalidatePath("/");
      revalidatePath("/properties");
      revalidatePath(`/properties/${id}`);
      revalidatePath("/admin/properties");
      revalidatePath("/dashboard/properties");

      return NextResponse.json({
        message: "Property restored to Active listings",
        property: {
          ...updated,
          price: parseFloat(updated.price.toString()),
        },
      });
    }

    // 6. Hard Delete Permanently
    if (action === "delete") {
      await prisma.property.delete({
        where: { id },
      });

      revalidatePath("/");
      revalidatePath("/properties");
      revalidatePath(`/properties/${id}`);
      revalidatePath("/admin/properties");
      revalidatePath("/dashboard/properties");

      return NextResponse.json({ message: "Property permanently deleted" });
    }

    // 7. Toggle Featured
    if (action === "toggleFeatured") {
      const updated = await prisma.property.update({
        where: { id },
        data: {
          isFeatured: !existing.isFeatured,
        },
        include: {
          images: { take: 1, orderBy: { sortOrder: "asc" } },
          city: { select: { id: true, name: true } },
          locality: { select: { id: true, name: true } },
          owner: { select: { id: true, customId: true, name: true, role: true, email: true } },
        },
      });

      revalidatePath("/");
      revalidatePath("/properties");
      revalidatePath(`/properties/${id}`);
      revalidatePath("/admin/properties");

      return NextResponse.json({
        message: "Featured status updated",
        property: {
          ...updated,
          price: parseFloat(updated.price.toString()),
        },
      });
    }

    return NextResponse.json({ error: "Invalid action specified." }, { status: 400 });
  } catch (error: any) {
    console.error("Admin action properties error:", error);
    return NextResponse.json({ error: error.message || "Action failed" }, { status: 500 });
  }
}

// PUT - Full Update of Property Details (Admin Only)
export async function PUT(req: Request) {
  try {
    const user = await getAuthenticatedUser(req);
    if (!user || user.role !== "ADMIN") {
      return NextResponse.json({ error: "Access denied. Administrator privileges required." }, { status: 403 });
    }

    const body = await req.json();
    const { id } = body;

    if (!id) {
      return NextResponse.json({ error: "Property ID is required." }, { status: 400 });
    }

    const existingProperty = await prisma.property.findUnique({
      where: { id },
      include: { images: true, amenities: true, owner: true },
    });

    if (!existingProperty) {
      return NextResponse.json({ error: "Property not found." }, { status: 404 });
    }

    // Validation
    if (body.title && body.title.trim().length < 5) {
      return NextResponse.json({ error: "Title must be at least 5 characters long." }, { status: 400 });
    }

    if (body.description && body.description.trim().length < 10) {
      return NextResponse.json({ error: "Description must be at least 10 characters long." }, { status: 400 });
    }

    if (body.price !== undefined && Number(body.price) <= 0) {
      return NextResponse.json({ error: "Price must be a positive number." }, { status: 400 });
    }

    if (body.carpetArea !== undefined && Number(body.carpetArea) <= 0) {
      return NextResponse.json({ error: "Carpet area must be a positive number." }, { status: 400 });
    }

    // Atomic database update transaction
    const updatedProperty = await prisma.$transaction(async (tx) => {
      const updateData: any = {};

      // 0. Owner Reassignment & User Name Modification (Admin Only)
      let targetOwnerId = existingProperty.ownerId;

      if (body.ownerId !== undefined && body.ownerId.trim() !== "") {
        const candidateUser = await tx.user.findUnique({
          where: { id: body.ownerId.trim() },
          select: { id: true, name: true, email: true },
        });
        if (!candidateUser) {
          throw new Error("The specified owner user does not exist in the database.");
        }
        updateData.ownerId = candidateUser.id;
        targetOwnerId = candidateUser.id;
      }

      // Update owner's name if edited
      if (targetOwnerId && body.ownerName !== undefined && typeof body.ownerName === "string" && body.ownerName.trim() !== "") {
        await tx.user.update({
          where: { id: targetOwnerId },
          data: { name: body.ownerName.trim() },
        });
      }

      if (body.title !== undefined) updateData.title = body.title.trim();
      if (body.description !== undefined) updateData.description = body.description.trim();
      if (body.transactionType !== undefined) updateData.transactionType = body.transactionType as TransactionType;
      if (body.propertyType !== undefined) updateData.propertyType = body.propertyType as PropertyType;
      if (body.price !== undefined) updateData.price = Number(body.price);
      if (body.pricePerSqFt !== undefined) updateData.pricePerSqFt = body.pricePerSqFt ? Number(body.pricePerSqFt) : null;
      if (body.monthlyRent !== undefined) updateData.monthlyRent = body.monthlyRent ? Number(body.monthlyRent) : null;
      if (body.securityDeposit !== undefined) updateData.securityDeposit = body.securityDeposit ? Number(body.securityDeposit) : null;
      if (body.maintenanceCharges !== undefined) updateData.maintenanceCharges = body.maintenanceCharges ? Number(body.maintenanceCharges) : null;
      if (body.leaseDuration !== undefined) updateData.leaseDuration = body.leaseDuration ? parseInt(body.leaseDuration, 10) : null;
      if (body.priceNegotiable !== undefined) updateData.priceNegotiable = Boolean(body.priceNegotiable);

      if (body.bhk !== undefined) updateData.bhk = body.bhk !== null && body.bhk !== "" ? parseInt(body.bhk, 10) : null;
      if (body.bedrooms !== undefined) updateData.bedrooms = body.bedrooms !== null && body.bedrooms !== "" ? parseInt(body.bedrooms, 10) : null;
      if (body.bathrooms !== undefined) updateData.bathrooms = body.bathrooms !== null && body.bathrooms !== "" ? parseInt(body.bathrooms, 10) : null;
      if (body.balconies !== undefined) updateData.balconies = body.balconies !== null && body.balconies !== "" ? parseInt(body.balconies, 10) : null;
      if (body.totalRooms !== undefined) updateData.totalRooms = body.totalRooms !== null && body.totalRooms !== "" ? parseInt(body.totalRooms, 10) : null;

      if (body.carpetArea !== undefined) updateData.carpetArea = parseInt(body.carpetArea, 10);
      if (body.builtUpArea !== undefined) updateData.builtUpArea = body.builtUpArea ? parseInt(body.builtUpArea, 10) : null;
      if (body.superBuiltUpArea !== undefined) updateData.superBuiltUpArea = body.superBuiltUpArea ? parseInt(body.superBuiltUpArea, 10) : null;
      if (body.plotArea !== undefined) updateData.plotArea = body.plotArea ? parseInt(body.plotArea, 10) : null;
      if (body.areaUnit !== undefined) updateData.areaUnit = body.areaUnit as AreaUnit;

      if (body.possessionStatus !== undefined) updateData.possessionStatus = body.possessionStatus as PossessionStatus;
      if (body.furnishingStatus !== undefined) updateData.furnishingStatus = body.furnishingStatus as FurnishingStatus;
      if (body.facing !== undefined) updateData.facing = body.facing ? (body.facing as FacingDirection) : null;

      if (body.coveredParking !== undefined) updateData.coveredParking = parseInt(body.coveredParking, 10) || 0;
      if (body.openParking !== undefined) updateData.openParking = parseInt(body.openParking, 10) || 0;
      if (body.ownershipType !== undefined) updateData.ownershipType = body.ownershipType as OwnershipType;
      if (body.tenantPreference !== undefined) updateData.tenantPreference = body.tenantPreference as TenantPreference;
      if (body.videoUrl !== undefined) updateData.videoUrl = body.videoUrl || null;

      if (body.ownerType !== undefined) updateData.ownerType = body.ownerType ? body.ownerType.trim() : null;
      if (body.category !== undefined) updateData.category = body.category ? body.category.trim() : null;
      if (body.subcategory !== undefined) updateData.subcategory = body.subcategory ? body.subcategory.trim() : null;
      if (body.customBhk !== undefined) updateData.customBhk = body.customBhk ? Number(body.customBhk) : null;
      if (body.siteSize !== undefined) updateData.siteSize = body.siteSize ? body.siteSize.trim() : null;
      if (body.landSize !== undefined) updateData.landSize = body.landSize ? body.landSize.trim() : null;
      if (body.siteFacing !== undefined) updateData.siteFacing = body.siteFacing ? body.siteFacing.trim() : null;
      if (body.acres !== undefined) updateData.acres = body.acres ? Number(body.acres) : null;
      if (body.developerName !== undefined) updateData.developerName = body.developerName ? body.developerName.trim() : null;
      if (body.layoutName !== undefined) updateData.layoutName = body.layoutName ? body.layoutName.trim() : null;
      if (body.industrialAreaName !== undefined) updateData.industrialAreaName = body.industrialAreaName ? body.industrialAreaName.trim() : null;
      if (body.hotelRooms !== undefined) updateData.hotelRooms = body.hotelRooms ? Number(body.hotelRooms) : null;
      if (body.additionalDetails !== undefined) updateData.additionalDetails = body.additionalDetails ? body.additionalDetails.trim() : null;
      if (body.privateSellingReason !== undefined) updateData.privateSellingReason = body.privateSellingReason ? body.privateSellingReason.trim() : null;
      if (body.contactNumber !== undefined) updateData.contactNumber = body.contactNumber ? body.contactNumber.trim() : null;
      if (body.contactEmail !== undefined) updateData.contactEmail = body.contactEmail ? body.contactEmail.trim() : null;
      if (body.changesRequestedNotes !== undefined) updateData.changesRequestedNotes = body.changesRequestedNotes ? body.changesRequestedNotes.trim() : null;

      if (body.state !== undefined) updateData.state = body.state.trim();
      if (body.cityId !== undefined) updateData.cityId = body.cityId;
      if (body.localityId !== undefined) updateData.localityId = body.localityId;
      if (body.fullAddress !== undefined) updateData.fullAddress = body.fullAddress.trim();
      if (body.landmark !== undefined) updateData.landmark = body.landmark ? body.landmark.trim() : null;
      if (body.pincode !== undefined) updateData.pincode = body.pincode.trim();

      if (body.reraId !== undefined) updateData.reraId = body.reraId ? body.reraId.trim() : null;
      if (body.isReraApproved !== undefined) updateData.isReraApproved = Boolean(body.isReraApproved);
      if (body.isFeatured !== undefined) updateData.isFeatured = Boolean(body.isFeatured);

      if (body.status !== undefined) {
        updateData.status = body.status as PropertyStatus;
        if (body.status === "ACTIVE") {
          updateData.isVerified = true;
          updateData.rejectionReason = null;
        } else if (body.status === "SUSPENDED") {
          updateData.rejectionReason = body.rejectionReason || "Suspended by Administrator";
        }
      }

      // 1. Update main record
      const prop = await tx.property.update({
        where: { id },
        data: updateData,
      });

      // 2. Handle Images if provided
      if (Array.isArray(body.images) && body.images.length > 0) {
        await tx.propertyImage.deleteMany({ where: { propertyId: id } });
        await tx.propertyImage.createMany({
          data: body.images.map((img: any, idx: number) => ({
            propertyId: id,
            url: typeof img === "string" ? img : img.url,
            category: (typeof img === "object" && img.category) ? (img.category as PropertyImageCategory) : PropertyImageCategory.EXTERIOR,
            isPrimary: idx === 0,
            sortOrder: idx,
          })),
        });
      }

      // 3. Handle Amenities if provided
      if (Array.isArray(body.amenities)) {
        await tx.propertyAmenity.deleteMany({ where: { propertyId: id } });
        if (body.amenities.length > 0) {
          await tx.propertyAmenity.createMany({
            data: body.amenities.map((amenityId: string) => ({
              propertyId: id,
              amenityId,
            })),
          });
        }
      }

      return await tx.property.findUnique({
        where: { id },
        include: {
          city: true,
          locality: true,
          images: { orderBy: { sortOrder: "asc" } },
          amenities: { include: { amenity: true } },
          owner: { select: { id: true, customId: true, name: true, role: true, email: true, phone: true } },
        },
      });
    });

    await logAuditEvent({
      userId: user.id,
      userName: user.name,
      userRole: user.role,
      action: "PROPERTY_ADMIN_UPDATE",
      serviceName: "Selling",
      recordId: id,
      status: "SUCCESS",
      details: {
        title: updatedProperty?.title,
        status: updatedProperty?.status,
        price: updatedProperty ? parseFloat(updatedProperty.price.toString()) : undefined,
      },
      req,
    });

    // Cross-check updated property against buyer requirements
    try {
      await crossCheckPropertyWithRequirements(id);
    } catch (crossCheckErr) {
      console.warn("Cross checking property after admin update failed:", crossCheckErr);
    }

    // Invalidate Next.js static / server caches
    revalidatePath("/");
    revalidatePath("/properties");
    revalidatePath(`/properties/${id}`);
    revalidatePath("/admin/properties");
    revalidatePath("/dashboard/properties");
    revalidatePath("/admin/users");

    return NextResponse.json({
      message: "Property details updated successfully.",
      property: {
        ...updatedProperty,
        price: parseFloat(updatedProperty!.price.toString()),
        monthlyRent: updatedProperty!.monthlyRent ? parseFloat(updatedProperty!.monthlyRent.toString()) : null,
        securityDeposit: updatedProperty!.securityDeposit ? parseFloat(updatedProperty!.securityDeposit.toString()) : null,
        maintenanceCharges: updatedProperty!.maintenanceCharges ? parseFloat(updatedProperty!.maintenanceCharges.toString()) : null,
      },
    });
  } catch (error: any) {
    console.error("Admin update property error:", error);
    return NextResponse.json({ error: error.message || "Failed to update property details" }, { status: 500 });
  }
}
