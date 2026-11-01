import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getAuthenticatedUser } from "@/lib/auth";
import { logAuditEvent } from "@/lib/audit";
import { crossCheckPropertyWithRequirements } from "@/lib/requirementMatching";
import { 
  PropertyStatus, 
  PropertyType, 
  TransactionType, 
  FurnishingStatus, 
  PossessionStatus, 
  OwnershipType, 
  FacingDirection, 
  AreaUnit, 
  TenantPreference,
  PropertyImageCategory
} from "@prisma/client";

export const dynamic = "force-dynamic";

function slugify(text: string): string {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-")
    .replace(/[^\w\-]+/g, "")
    .replace(/\-\-+/g, "-")
    .replace(/^-+/, "")
    .replace(/-+$/, "");
}

// Map 14 Renting/Leasing Subcategories to PropertyType enum
const SUBCATEGORY_TO_PROPERTY_TYPE: Record<string, PropertyType> = {
  // House
  "Apartment Flat": PropertyType.APARTMENT,
  "Independent House": PropertyType.INDEPENDENT_HOUSE,
  "Bungalow": PropertyType.INDEPENDENT_HOUSE,
  "Villa": PropertyType.VILLA,
  "Studio Apartment": PropertyType.STUDIO_APARTMENT,
  // Lands (No Developer Sites for Renting/Leasing)
  "Plots": PropertyType.PLOT,
  "Agriculture Land": PropertyType.AGRICULTURE_LAND,
  "Resort": PropertyType.RESORT,
  // Industrial
  "Industrial Site": PropertyType.INDUSTRIAL_SITE,
  "Industrial Building": PropertyType.INDUSTRIAL_BUILDING,
  // Commercial
  "Hotel": PropertyType.HOTEL,
  "Complex": PropertyType.COMMERCIAL_COMPLEX,
  "Shops": PropertyType.SHOP,
  "Land": PropertyType.COMMERCIAL_LAND,
};

const FURNISHING_MAP: Record<string, FurnishingStatus> = {
  "Fully Furnished": FurnishingStatus.FULLY_FURNISHED,
  "Semi-Furnished": FurnishingStatus.SEMI_FURNISHED,
  "Unfurnished": FurnishingStatus.UNFURNISHED,
  "FULLY_FURNISHED": FurnishingStatus.FULLY_FURNISHED,
  "SEMI_FURNISHED": FurnishingStatus.SEMI_FURNISHED,
  "UNFURNISHED": FurnishingStatus.UNFURNISHED,
};

const FACING_MAP: Record<string, FacingDirection> = {
  "East": FacingDirection.EAST,
  "West": FacingDirection.WEST,
  "North": FacingDirection.NORTH,
  "South": FacingDirection.SOUTH,
  "North-East": FacingDirection.NORTHEAST,
  "North-West": FacingDirection.NORTHWEST,
  "South-East": FacingDirection.SOUTHEAST,
  "South-West": FacingDirection.SOUTHWEST,
};

// GET - Retrieve properties / submissions for Renting or Leasing
export async function GET(req: Request) {
  try {
    const user = await getAuthenticatedUser(req);
    const { searchParams } = new URL(req.url);
    const service = searchParams.get("service") || "Renting";
    const category = searchParams.get("category");
    const subcategory = searchParams.get("subcategory");
    const mySubmissions = searchParams.get("mySubmissions") === "true";

    const targetTxType = service.toLowerCase() === "leasing" ? TransactionType.LEASE : TransactionType.RENT;

    // If requesting user's own submissions
    if (mySubmissions) {
      if (!user) {
        return NextResponse.json({ error: "Please log in to view your submissions." }, { status: 401 });
      }

      const submissions = await prisma.property.findMany({
        where: {
          ownerId: user.id,
          transactionType: targetTxType,
        },
        include: {
          city: { select: { name: true } },
          locality: { select: { name: true } },
          images: { take: 1, select: { url: true } },
        },
        orderBy: { createdAt: "desc" },
      });

      return NextResponse.json({
        success: true,
        submissions: submissions.map((p) => ({
          ...p,
          price: parseFloat(p.price.toString()),
          monthlyRent: p.monthlyRent ? parseFloat(p.monthlyRent.toString()) : null,
          securityDeposit: p.securityDeposit ? parseFloat(p.securityDeposit.toString()) : null,
        })),
      });
    }

    // Showcase / Active listings for the service
    const whereClause: any = {
      transactionType: targetTxType,
      status: { notIn: [PropertyStatus.REJECTED, PropertyStatus.ARCHIVED] },
    };

    if (category && category !== "ALL") {
      whereClause.category = { equals: category, mode: "insensitive" };
    }

    if (subcategory && subcategory !== "ALL") {
      whereClause.subcategory = { equals: subcategory, mode: "insensitive" };
    }

    const properties = await prisma.property.findMany({
      where: whereClause,
      include: {
        city: { select: { name: true } },
        locality: { select: { name: true } },
        images: { take: 1, select: { url: true } },
        owner: { select: { name: true, phone: true } },
      },
      orderBy: { createdAt: "desc" },
      take: 20,
    });

    return NextResponse.json({
      success: true,
      service,
      count: properties.length,
      properties: properties.map((p) => ({
        ...p,
        price: parseFloat(p.price.toString()),
        monthlyRent: p.monthlyRent ? parseFloat(p.monthlyRent.toString()) : null,
        securityDeposit: p.securityDeposit ? parseFloat(p.securityDeposit.toString()) : null,
      })),
    });
  } catch (error: any) {
    console.error("Fetch renting/leasing properties error:", error);
    return NextResponse.json({ error: error.message || "Failed to fetch properties" }, { status: 500 });
  }
}

// POST - Ad Posting: Submit Property Available for Renting or Leasing
export async function POST(req: Request) {
  try {
    const user = await getAuthenticatedUser(req);
    const body = await req.json();

    const service = body.service || "Renting"; // "Renting" or "Leasing"
    const isLeasing = service.toLowerCase() === "leasing";
    const transactionType = isLeasing ? TransactionType.LEASE : TransactionType.RENT;

    // 1. Validate Category and Subcategory
    const category = body.category;
    const subcategory = body.subcategory;

    const validCategories = ["House", "Lands", "Industrial", "Commercial"];
    if (!category || !validCategories.includes(category)) {
      return NextResponse.json({
        error: `Invalid category. Must be one of: ${validCategories.join(", ")}`,
      }, { status: 400 });
    }

    const propType = SUBCATEGORY_TO_PROPERTY_TYPE[subcategory] || PropertyType.APARTMENT;

    // 2. Validate City and Location
    const trimmedCity = body.city ? String(body.city).trim() : "";
    const trimmedLocality = body.location ? String(body.location).trim() : "";

    if (!trimmedCity) {
      return NextResponse.json({ error: "City Name is required." }, { status: 400 });
    }

    if (!trimmedLocality) {
      return NextResponse.json({ error: "Location Name is required." }, { status: 400 });
    }

    // 3. Validate Contact Information
    const rawContact = body.contactNumber || (user ? user.phone : "");
    const cleanContact = (rawContact || "").replace(/\D/g, "");

    if (!cleanContact || cleanContact.length < 10) {
      return NextResponse.json({
        error: "A valid 10-digit Contact Number is required.",
      }, { status: 400 });
    }

    const email = body.email || (user ? user.email : null);

    // 4. Validate Financial Details according to Service Rules
    let numericRentOrLeasePrice = 0;
    let numericFixedDeposit: number | null = null;

    if (isLeasing) {
      // LEASING RULES:
      // Collect Lease Amount. Strictly DO NOT require or store Fixed Deposit.
      numericRentOrLeasePrice = Number(body.leaseAmount || body.price || 0);
      if (isNaN(numericRentOrLeasePrice) || numericRentOrLeasePrice <= 0) {
        return NextResponse.json({
          error: "Please enter a valid positive Lease Amount.",
        }, { status: 400 });
      }
      numericFixedDeposit = null; // Strictly null for Leasing
    } else {
      // RENTING RULES:
      // Collect Rental Price per Month. Collect Fixed Deposit.
      numericRentOrLeasePrice = Number(body.monthlyRent || body.price || 0);
      if (isNaN(numericRentOrLeasePrice) || numericRentOrLeasePrice <= 0) {
        return NextResponse.json({
          error: "Please enter a valid positive Monthly Rental Price.",
        }, { status: 400 });
      }

      if (body.fixedDeposit !== undefined && body.fixedDeposit !== null && body.fixedDeposit !== "") {
        const parsedDeposit = Number(body.fixedDeposit);
        if (!isNaN(parsedDeposit) && parsedDeposit >= 0) {
          numericFixedDeposit = parsedDeposit;
        }
      }
    }

    // 5. Category-Specific Validations
    let bhkNum: number | null = null;
    let customBhkNum: number | null = null;

    if (category === "House") {
      if (subcategory !== "Studio Apartment") {
        if (body.customBhk !== undefined && body.customBhk !== null && body.customBhk !== "") {
          const parsed = Number(body.customBhk);
          if (!Number.isInteger(parsed) || parsed < 4 || parsed > 9) {
            return NextResponse.json({
              error: "Custom BHK must be a whole number between 4 and 9 only.",
            }, { status: 400 });
          }
          customBhkNum = parsed;
        } else if (body.bhk) {
          const parsedBhk = Number(body.bhk);
          if (!isNaN(parsedBhk) && parsedBhk >= 1 && parsedBhk <= 3) {
            bhkNum = parsedBhk;
          }
        }
      }
    }

    // Number of Acres for Agriculture Land and Resort
    let acresNum: number | null = null;
    if (subcategory === "Agriculture Land" || subcategory === "Resort") {
      if (body.acres !== undefined && body.acres !== null && body.acres !== "") {
        const parsedAcres = parseFloat(String(body.acres));
        if (isNaN(parsedAcres) || parsedAcres <= 0) {
          return NextResponse.json({ error: "Please enter a valid positive Number of Acres." }, { status: 400 });
        }
        acresNum = parsedAcres;
      }
    }

    // Number of Rooms for Hotel
    let roomsNum: number | null = null;
    if (subcategory === "Hotel") {
      const parsedRooms = parseInt(String(body.rooms || body.hotelRooms || 0), 10);
      if (isNaN(parsedRooms) || parsedRooms <= 0) {
        return NextResponse.json({ error: "Number of Rooms Available must be a positive integer." }, { status: 400 });
      }
      roomsNum = parsedRooms;
    }

    // 6. Resolve City and Locality records
    let cityRecord = await prisma.city.findFirst({
      where: { name: { equals: trimmedCity, mode: "insensitive" } },
    });

    if (!cityRecord) {
      const citySlug = slugify(trimmedCity) || "city";
      cityRecord = await prisma.city.upsert({
        where: { name: trimmedCity },
        update: {},
        create: {
          name: trimmedCity,
          slug: `${citySlug}-${Date.now().toString().slice(-4)}`,
        },
      });
    }

    let localityRecord = await prisma.locality.findFirst({
      where: {
        name: { equals: trimmedLocality, mode: "insensitive" },
        cityId: cityRecord.id,
      },
    });

    if (!localityRecord) {
      const locSlug = slugify(trimmedLocality) || "locality";
      localityRecord = await prisma.locality.upsert({
        where: {
          name_cityId: {
            name: trimmedLocality,
            cityId: cityRecord.id,
          },
        },
        update: {},
        create: {
          name: trimmedLocality,
          slug: `${locSlug}-${Date.now().toString().slice(-4)}`,
          cityId: cityRecord.id,
        },
      });
    }

    // 7. Determine User vs Guest Ownership
    const isGuest = !user;
    const ownerId = user ? user.id : null;
    const guestName = isGuest ? (body.guestName || body.userName || "Guest Property Advertiser") : null;

    // 8. Generate unique Title and Slug
    const title = body.title && body.title.trim().length >= 5
      ? body.title.trim()
      : isLeasing
      ? `${subcategory} available for Lease in ${trimmedLocality}, ${trimmedCity}`
      : `${subcategory} available for Rent in ${trimmedLocality}, ${trimmedCity}`;

    const baseSlug = slugify(title);
    const uniqueSlug = `${baseSlug}-${Date.now().toString().slice(-6)}`;

    // Area calculations
    const carpetAreaNum = body.carpetArea ? Number(body.carpetArea) : 800;
    const builtUpAreaNum = body.builtUpArea ? Number(body.builtUpArea) : null;
    const superBuiltUpAreaNum = body.superBuiltUpArea ? Number(body.superBuiltUpArea) : null;

    // Tenant Preference / Tenant Type mapping
    let tenantPref: TenantPreference = TenantPreference.ANY;
    const tenantType = body.tenantType || body.tenantUsageType;
    if (tenantType) {
      if (tenantType === "Single") tenantPref = TenantPreference.BACHELORS;
      else if (tenantType.includes("Family")) tenantPref = TenantPreference.FAMILY;
    }

    // 9. Create Property in Atomic Transaction
    const newProperty = await prisma.$transaction(async (tx) => {
      const prop = await tx.property.create({
        data: {
          title,
          slug: uniqueSlug,
          description: body.description || `${service} advertisement for ${subcategory} located in ${trimmedLocality}, ${trimmedCity}. Verified property listing.`,
          transactionType,
          propertyType: propType,
          
          // Financials
          price: numericRentOrLeasePrice,
          monthlyRent: isLeasing ? null : numericRentOrLeasePrice,
          securityDeposit: numericFixedDeposit,
          priceNegotiable: Boolean(body.priceNegotiable),

          // Areas & Furnishing
          carpetArea: carpetAreaNum,
          builtUpArea: builtUpAreaNum,
          superBuiltUpArea: superBuiltUpAreaNum,
          areaUnit: AreaUnit.SQFT,
          possessionStatus: PossessionStatus.READY_TO_MOVE,
          furnishingStatus: FURNISHING_MAP[body.furnishingStatus] || FurnishingStatus.SEMI_FURNISHED,
          facing: FACING_MAP[body.siteFacing || body.facing] || null,
          bhk: bhkNum,
          bedrooms: bhkNum || customBhkNum || 1,
          customBhk: customBhkNum,
          ownershipType: OwnershipType.FREEHOLD,
          tenantPreference: tenantPref,

          // Location
          state: body.state || "Karnataka",
          cityId: cityRecord.id,
          localityId: localityRecord.id,
          fullAddress: body.fullAddress || `${trimmedLocality}, ${trimmedCity}`,
          pincode: body.pincode || "560001",

          // Initial Status: Pending Approval (Never published automatically)
          status: PropertyStatus.PENDING_VERIFICATION,
          isVerified: false,
          isFeatured: false,

          // User & Guest Association
          ownerId: ownerId,
          isGuestSubmission: isGuest,
          guestName: guestName,
          contactNumber: cleanContact,
          contactEmail: email ? email.trim() : null,

          // Structured Details
          category,
          subcategory,
          ownerType: body.ownerType || "Individual",
          siteSize: body.siteSize ? String(body.siteSize).trim() : null,
          landSize: body.landSize ? String(body.landSize).trim() : null,
          siteFacing: body.siteFacing || body.facing || null,
          acres: acresNum,
          hotelRooms: roomsNum,
          industrialAreaName: body.industrialAreaName ? String(body.industrialAreaName).trim() : null,
          layoutName: body.layoutName ? String(body.layoutName).trim() : null,
          additionalDetails: body.additionalDetails ? String(body.additionalDetails).trim() : null,
          
          // Internal reason strictly private
          privateSellingReason: body.privateSellingReason ? String(body.privateSellingReason).trim() : null,
        },
      });

      // Save property images if provided
      if (body.images && Array.isArray(body.images) && body.images.length > 0) {
        await tx.propertyImage.createMany({
          data: body.images.map((img: any, idx: number) => ({
            propertyId: prop.id,
            url: typeof img === "string" ? img : img.url,
            category: PropertyImageCategory.EXTERIOR,
            isPrimary: idx === 0,
            sortOrder: idx,
          })),
        });
      }

      return prop;
    });

    // 10. Audit Logging
    await logAuditEvent({
      userId: user ? user.id : "GUEST",
      userName: user ? user.name : (guestName || "Guest Property Submitter"),
      userRole: user ? user.role : "GUEST",
      action: `${service.toUpperCase()}_PROPERTY_AD_SUBMISSION`,
      serviceName: service,
      recordId: newProperty.id,
      status: "SUCCESS",
      details: {
        service,
        transactionType,
        category,
        subcategory,
        city: trimmedCity,
        location: trimmedLocality,
        priceOrRent: numericRentOrLeasePrice,
        fixedDeposit: numericFixedDeposit,
        isGuest,
        contactNumber: cleanContact,
      },
      req,
    });

    // 11. Automated Requirement Cross-Checking
    let matchResults: any[] = [];
    try {
      matchResults = await crossCheckPropertyWithRequirements(newProperty.id);
    } catch (matchErr) {
      console.warn(`[${service}] Requirement cross-check failed for property:`, newProperty.id, matchErr);
    }

    const { privateSellingReason: _omitted, ...safeProperty } = newProperty;

    return NextResponse.json(
      {
        success: true,
        message: `${service} property submitted successfully! It is now pending administrative review and approval before publication.`,
        propertyId: newProperty.id,
        matchedRequirementsCount: matchResults.length,
        property: {
          ...safeProperty,
          price: parseFloat(newProperty.price.toString()),
          monthlyRent: newProperty.monthlyRent ? parseFloat(newProperty.monthlyRent.toString()) : null,
          securityDeposit: newProperty.securityDeposit ? parseFloat(newProperty.securityDeposit.toString()) : null,
          city: { name: cityRecord.name },
          locality: { name: localityRecord.name },
        },
      },
      { status: 201 }
    );
  } catch (error: any) {
    console.error("Renting/Leasing property ad submission error:", error);
    return NextResponse.json(
      { error: error.message || "Failed to submit property advertisement. Please try again." },
      { status: 500 }
    );
  }
}
