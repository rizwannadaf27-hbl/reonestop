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
  TenantPreference 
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

// Map 5 House Subcategories for PG/Sharing to PropertyType enum
const SUBCATEGORY_TO_PROPERTY_TYPE: Record<string, PropertyType> = {
  "Apartment Flat": PropertyType.APARTMENT,
  "Independent House": PropertyType.INDEPENDENT_HOUSE,
  "Bungalow": PropertyType.INDEPENDENT_HOUSE,
  "Villa": PropertyType.VILLA,
  "Studio Apartment": PropertyType.STUDIO_APARTMENT,
};

const FURNISHING_MAP: Record<string, FurnishingStatus> = {
  "Fully Furnished": FurnishingStatus.FULLY_FURNISHED,
  "Semi-Furnished": FurnishingStatus.SEMI_FURNISHED,
  "Unfurnished": FurnishingStatus.UNFURNISHED,
  "FULLY_FURNISHED": FurnishingStatus.FULLY_FURNISHED,
  "SEMI_FURNISHED": FurnishingStatus.SEMI_FURNISHED,
  "UNFURNISHED": FurnishingStatus.UNFURNISHED,
};

// GET - Retrieve PG / Sharing properties or user submissions
export async function GET(req: Request) {
  try {
    const user = await getAuthenticatedUser(req);
    const { searchParams } = new URL(req.url);
    const subcategory = searchParams.get("subcategory");
    const city = searchParams.get("city");
    const mySubmissions = searchParams.get("mySubmissions") === "true";

    if (mySubmissions) {
      if (!user) {
        return NextResponse.json({ error: "Please log in to view your submissions." }, { status: 401 });
      }

      const submissions = await prisma.property.findMany({
        where: {
          ownerId: user.id,
          listedBy: "PG / Sharing",
        },
        include: {
          city: { select: { name: true } },
          locality: { select: { name: true } },
        },
        orderBy: { createdAt: "desc" },
      });

      return NextResponse.json({
        submissions: submissions.map((p) => ({
          id: p.id,
          title: p.title,
          category: p.category,
          subcategory: p.subcategory,
          price: Number(p.price),
          monthlyRent: p.monthlyRent ? Number(p.monthlyRent) : Number(p.price),
          securityDeposit: p.securityDeposit ? Number(p.securityDeposit) : null,
          pricingBasis: p.saleType || "Per Person",
          status: p.status,
          city: p.city?.name,
          location: p.locality?.name,
          createdAt: p.createdAt,
        })),
      });
    }

    const whereClause: any = {
      listedBy: "PG / Sharing",
      status: PropertyStatus.ACTIVE,
    };

    if (subcategory && subcategory !== "ALL") {
      whereClause.subcategory = subcategory;
    }

    if (city && city.trim()) {
      whereClause.city = { name: { contains: city.trim(), mode: "insensitive" } };
    }

    const properties = await prisma.property.findMany({
      where: whereClause,
      include: {
        city: { select: { name: true } },
        locality: { select: { name: true } },
        images: { take: 1, orderBy: { sortOrder: "asc" } },
      },
      orderBy: { createdAt: "desc" },
      take: 24,
    });

    return NextResponse.json({
      properties: properties.map((p) => ({
        id: p.id,
        title: p.title,
        category: p.category,
        subcategory: p.subcategory,
        price: Number(p.price),
        monthlyRent: p.monthlyRent ? Number(p.monthlyRent) : Number(p.price),
        securityDeposit: p.securityDeposit ? Number(p.securityDeposit) : null,
        pricingBasis: p.saleType || "Per Person",
        status: p.status,
        bhk: p.bhk,
        customBhk: p.customBhk,
        carpetArea: p.carpetArea,
        furnishingStatus: p.furnishingStatus,
        ownerType: p.ownerType,
        city: p.city,
        locality: p.locality,
        fullAddress: p.fullAddress,
        imageUrl: p.images[0]?.url || null,
        createdAt: p.createdAt,
      })),
    });
  } catch (error: any) {
    console.error("[PG/Sharing API] GET Error:", error);
    return NextResponse.json({ error: error.message || "Failed to fetch PG / Sharing listings." }, { status: 500 });
  }
}

// POST - Ad Posting: Submit PG / Sharing Property Available
export async function POST(req: Request) {
  try {
    const user = await getAuthenticatedUser(req);
    const body = await req.json();

    const service = "PG / Sharing";
    const category = body.category || "House";
    const subcategory = body.subcategory || "Apartment Flat";

    const validSubcategories = [
      "Apartment Flat",
      "Independent House",
      "Bungalow",
      "Villa",
      "Studio Apartment"
    ];

    if (!validSubcategories.includes(subcategory)) {
      return NextResponse.json({
        error: `Invalid subcategory for PG / Sharing. Must be one of: ${validSubcategories.join(", ")}`,
      }, { status: 400 });
    }

    const propType = SUBCATEGORY_TO_PROPERTY_TYPE[subcategory] || PropertyType.APARTMENT;

    // 1. Validate City and Location
    const trimmedCity = body.city ? String(body.city).trim() : "";
    const trimmedLocality = body.location ? String(body.location).trim() : "";

    if (!trimmedCity) {
      return NextResponse.json({ error: "City Name is required." }, { status: 400 });
    }

    if (!trimmedLocality) {
      return NextResponse.json({ error: "Location Name is required." }, { status: 400 });
    }

    // 2. Validate Contact Information
    const rawContact = body.contactNumber || (user ? user.phone : "");
    const cleanContact = (rawContact || "").replace(/\D/g, "");

    if (!cleanContact || cleanContact.length < 10) {
      return NextResponse.json({
        error: "A valid 10-digit Contact Number is required.",
      }, { status: 400 });
    }

    const email = body.email || (user ? user.email : null);

    // 3. Validate Rental Price & Pricing Basis
    const numericRentalPrice = Number(body.price || body.monthlyRent || 0);
    if (isNaN(numericRentalPrice) || numericRentalPrice <= 0) {
      return NextResponse.json({
        error: "Please enter a valid positive Rental Price (INR).",
      }, { status: 400 });
    }

    // Pricing Basis: "Per Person" or "Per Room"
    const rawBasis = String(body.pricingBasis || body.rentalPricingBasis || "Per Person").trim();
    const pricingBasis = rawBasis.toLowerCase().includes("room") ? "Per Room" : "Per Person";

    // Fixed Deposit (Optional)
    let numericFixedDeposit: number | null = null;
    if (body.fixedDeposit !== undefined && body.fixedDeposit !== null && body.fixedDeposit !== "") {
      const parsedDeposit = Number(body.fixedDeposit);
      if (!isNaN(parsedDeposit) && parsedDeposit >= 0) {
        numericFixedDeposit = parsedDeposit;
      }
    }

    // 4. BHK Validation (Only for House subcategories except Studio Apartment)
    let bhkNum: number | null = null;
    let customBhkNum: number | null = null;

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

    // 5. Resolve City and Locality records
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

    const locSlug = slugify(trimmedLocality) || "location";
    let localityRecord = await prisma.locality.findFirst({
      where: {
        name: { equals: trimmedLocality, mode: "insensitive" },
        cityId: cityRecord.id,
      },
    });

    if (!localityRecord) {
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

    // 6. Determine User vs Guest Ownership
    const isGuest = !user;
    const ownerId = user ? user.id : null;
    const guestName = isGuest ? (body.guestName || body.userName || "Guest Accommodation Host") : null;

    // 7. Generate Title and Slug
    const title = body.title && body.title.trim().length >= 5
      ? body.title.trim()
      : `PG / Sharing ${subcategory} (${pricingBasis}) in ${trimmedLocality}, ${trimmedCity}`;

    const baseSlug = slugify(title);
    const uniqueSlug = `${baseSlug}-${Date.now().toString().slice(-6)}`;

    // Area calculations
    const carpetAreaNum = body.carpetArea ? Number(body.carpetArea) : null;
    const builtUpAreaNum = body.builtUpArea ? Number(body.builtUpArea) : null;
    const superBuiltUpAreaNum = body.superBuiltUpArea ? Number(body.superBuiltUpArea) : null;

    // Tenant Preference
    let tenantPref: TenantPreference = TenantPreference.BACHELORS;
    const tenantType = body.tenantType || "Single";
    if (tenantType === "Nuclear Family" || tenantType.includes("Family")) {
      tenantPref = TenantPreference.FAMILY;
    } else if (tenantType.toLowerCase().includes("any")) {
      tenantPref = TenantPreference.ANY;
    }

    // Accommodation / Property Type (e.g. Single Room, Double Sharing, etc.)
    const accommodationType = body.accommodationType || body.propertyTypeOption || "Single Room";

    // 8. Create Property in Atomic Transaction
    const newProperty = await prisma.$transaction(async (tx) => {
      const prop = await tx.property.create({
        data: {
          title,
          slug: uniqueSlug,
          description: body.description || `PG / Sharing accommodation (${subcategory}, ${accommodationType}, ${pricingBasis}) in ${trimmedLocality}, ${trimmedCity}. Verified co-living space.`,
          transactionType: TransactionType.RENT,
          propertyType: propType,
          
          // Financials
          price: numericRentalPrice,
          monthlyRent: numericRentalPrice,
          securityDeposit: numericFixedDeposit,
          priceNegotiable: Boolean(body.priceNegotiable),

          // Areas & Furnishing
          carpetArea: carpetAreaNum || 400,
          builtUpArea: builtUpAreaNum,
          superBuiltUpArea: superBuiltUpAreaNum,
          areaUnit: AreaUnit.SQFT,
          possessionStatus: PossessionStatus.READY_TO_MOVE,
          furnishingStatus: FURNISHING_MAP[body.furnishingStatus] || FurnishingStatus.SEMI_FURNISHED,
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

          // Initial Status: Pending Approval (Admin review required)
          status: PropertyStatus.PENDING_VERIFICATION,
          isVerified: false,
          isFeatured: false,

          // User & Guest Association
          ownerId: ownerId,
          isGuestSubmission: isGuest,
          guestName: guestName,
          contactNumber: cleanContact,
          contactEmail: email ? email.trim() : null,

          // Structured PG / Sharing Details
          category: "House",
          subcategory,
          listedBy: "PG / Sharing",
          saleType: pricingBasis, // Stores "Per Person" or "Per Room"
          ownerType: accommodationType, // Stores "Single Room", "Double Sharing", etc.
          additionalDetails: body.additionalDetails ? String(body.additionalDetails).trim() : null,
        },
      });

      return prop;
    });

    // 9. Run Requirement Cross-Check Engine
    let matchCount = 0;
    try {
      const matches = await crossCheckPropertyWithRequirements(newProperty.id);
      matchCount = matches.length;
    } catch (crossCheckErr) {
      console.warn("[PG/Sharing API] Cross-check engine execution error:", crossCheckErr);
    }

    // 10. Audit Logging
    await logAuditEvent({
      userId: user ? user.id : "guest",
      userName: user ? user.name : guestName || "Guest User",
      userRole: user ? user.role : "GUEST",
      action: "PG_SHARING_PROPERTY_SUBMITTED",
      serviceName: "PG / Sharing",
      recordId: newProperty.id,
      status: "SUCCESS",
      details: {
        service: "PG / Sharing",
        category,
        subcategory,
        bhk: bhkNum || customBhkNum,
        pricingBasis,
        price: numericRentalPrice,
        fixedDeposit: numericFixedDeposit,
        city: trimmedCity,
        location: trimmedLocality,
        matchedRequirementsCount: matchCount,
      },
      req,
    });

    return NextResponse.json({
      success: true,
      propertyId: newProperty.id,
      slug: newProperty.slug,
      matchedRequirementsCount: matchCount,
      message: "PG / Sharing property ad submitted successfully! Pending administrative review before publication.",
    });
  } catch (error: any) {
    console.error("[PG/Sharing API] POST Submission Error:", error);
    return NextResponse.json({
      error: error.message || "Failed to submit PG / Sharing property advertisement.",
    }, { status: 500 });
  }
}
