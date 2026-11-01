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

// Map 15 subcategories to Prisma PropertyType enum
const SUBCATEGORY_TO_PROPERTY_TYPE: Record<string, PropertyType> = {
  // House
  "Apartment Flat": PropertyType.APARTMENT,
  "Independent House": PropertyType.INDEPENDENT_HOUSE,
  "Bungalow": PropertyType.INDEPENDENT_HOUSE,
  "Villa": PropertyType.VILLA,
  "Studio Apartment": PropertyType.STUDIO_APARTMENT,
  // Lands
  "Developer Sites": PropertyType.DEVELOPER_SITE,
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

// Map furnishing status strings to Prisma FurnishingStatus enum
const FURNISHING_MAP: Record<string, FurnishingStatus> = {
  "Fully Furnished": FurnishingStatus.FULLY_FURNISHED,
  "Semi-Furnished": FurnishingStatus.SEMI_FURNISHED,
  "Unfurnished": FurnishingStatus.UNFURNISHED,
  "FULLY_FURNISHED": FurnishingStatus.FULLY_FURNISHED,
  "SEMI_FURNISHED": FurnishingStatus.SEMI_FURNISHED,
  "UNFURNISHED": FurnishingStatus.UNFURNISHED,
};

// Map facing direction strings to Prisma FacingDirection enum
const FACING_MAP: Record<string, FacingDirection> = {
  "East": FacingDirection.EAST,
  "West": FacingDirection.WEST,
  "North": FacingDirection.NORTH,
  "South": FacingDirection.SOUTH,
  "North-East": FacingDirection.NORTHEAST,
  "North-West": FacingDirection.NORTHWEST,
  "South-East": FacingDirection.SOUTHEAST,
  "South-West": FacingDirection.SOUTHWEST,
  "EAST": FacingDirection.EAST,
  "WEST": FacingDirection.WEST,
  "NORTH": FacingDirection.NORTH,
  "SOUTH": FacingDirection.SOUTH,
  "NORTHEAST": FacingDirection.NORTHEAST,
  "NORTHWEST": FacingDirection.NORTHWEST,
  "SOUTHEAST": FacingDirection.SOUTHEAST,
  "SOUTHWEST": FacingDirection.SOUTHWEST,
};

// GET - Retrieve submitted properties for the logged-in user or Selling service metadata
export async function GET(req: Request) {
  try {
    const user = await getAuthenticatedUser(req);
    const { searchParams } = new URL(req.url);
    const category = searchParams.get("category");
    const subcategory = searchParams.get("subcategory");

    // If requesting user's own submissions
    if (searchParams.get("mySubmissions") === "true") {
      if (!user) {
        return NextResponse.json({ error: "Please log in to view your submissions." }, { status: 401 });
      }

      const submissions = await prisma.property.findMany({
        where: {
          ownerId: user.id,
          transactionType: TransactionType.SALE,
        },
        include: {
          city: true,
          locality: true,
          images: { take: 1, orderBy: { sortOrder: "asc" } },
        },
        orderBy: { createdAt: "desc" },
      });

      return NextResponse.json({
        submissions: submissions.map((p) => ({
          ...p,
          price: parseFloat(p.price.toString()),
        })),
      });
    }

    // Public list of active properties in selling service
    const where: any = {
      status: PropertyStatus.ACTIVE,
      transactionType: TransactionType.SALE,
    };

    if (category) {
      where.category = { equals: category, mode: "insensitive" };
    }
    if (subcategory) {
      where.subcategory = { equals: subcategory, mode: "insensitive" };
    }

    const properties = await prisma.property.findMany({
      where,
      include: {
        city: true,
        locality: true,
        images: { take: 1, orderBy: { sortOrder: "asc" } },
      },
      orderBy: { createdAt: "desc" },
      take: 20,
    });

    // Strip privateSellingReason from public response
    const sanitized = properties.map((p) => {
      const { privateSellingReason, ...rest } = p;
      return {
        ...rest,
        price: parseFloat(p.price.toString()),
        pricePerSqFt: p.pricePerSqFt ? parseFloat(p.pricePerSqFt.toString()) : null,
      };
    });

    return NextResponse.json({ properties: sanitized });
  } catch (error: any) {
    console.error("Selling GET error:", error);
    return NextResponse.json({ error: "Failed to fetch properties" }, { status: 500 });
  }
}

// POST - Submit Property for Sale (Supports Logged-In Users & Guests)
export async function POST(req: Request) {
  try {
    const user = await getAuthenticatedUser(req);
    const body = await req.json();

    // 1. Basic Category and Subcategory validation
    const category = body.category;
    const subcategory = body.subcategory;
    const cityName = body.cityName || body.city;
    const locationName = body.locationName || body.localityName || body.location;
    const price = body.price !== undefined ? body.price : body.propertyPrice;
    const ownerType = body.ownerType;
    const contactNumber = body.contactNumber || body.phone;
    const email = body.email || body.contactEmail;

    const VALID_CATEGORIES = ["House", "Lands", "Industrial", "Commercial"];
    if (!category || !VALID_CATEGORIES.includes(category)) {
      return NextResponse.json(
        { error: "Valid category is required (House, Lands, Industrial, Commercial)." },
        { status: 400 }
      );
    }

    if (!subcategory || !SUBCATEGORY_TO_PROPERTY_TYPE[subcategory]) {
      return NextResponse.json(
        { error: `Invalid subcategory "${subcategory}" for category "${category}".` },
        { status: 400 }
      );
    }

    // 2. City and Location validation
    if (!cityName || typeof cityName !== "string" || cityName.trim().length === 0) {
      return NextResponse.json({ error: "City Name is required." }, { status: 400 });
    }

    if (!locationName || typeof locationName !== "string" || locationName.trim().length === 0) {
      return NextResponse.json({ error: "Location Name is required." }, { status: 400 });
    }

    // 3. Price validation
    const numericPrice = Number(price);
    if (!numericPrice || isNaN(numericPrice) || numericPrice <= 0) {
      return NextResponse.json({ error: "Property Price must be a valid positive amount." }, { status: 400 });
    }

    // 4. Contact Details validation
    const cleanContact = contactNumber ? String(contactNumber).trim() : "";
    if (!cleanContact || cleanContact.length < 10) {
      return NextResponse.json(
        { error: "A valid contact number with at least 10 digits is required." },
        { status: 400 }
      );
    }

    if (email && typeof email === "string" && email.trim().length > 0) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email.trim())) {
        return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
      }
    }

    // 5. Owner Type validation
    if (!ownerType || typeof ownerType !== "string" || ownerType.trim().length === 0) {
      return NextResponse.json({ error: "Owner Type selection is required." }, { status: 400 });
    }

    // 6. Category-Specific Validations
    let finalBhk: number | null = null;
    let finalCustomBhk: number | null = null;
    let carpetAreaNum: number | null = null;
    let builtUpAreaNum: number | null = null;
    let superBuiltUpAreaNum: number | null = null;
    let furnishingVal: FurnishingStatus = FurnishingStatus.UNFURNISHED;
    let facingVal: FacingDirection | null = null;
    let acresNum: number | null = null;
    let roomsNum: number | null = null;
    let privateReason: string | null = null;

    if (category === "House") {
      if (subcategory !== "Studio Apartment") {
        // Must validate BHK
        if (body.isCustomBhk || body.bhk === "custom" || Number(body.bhk) > 3) {
          const customVal = Number(body.customBhk || body.bhk);
          if (!Number.isInteger(customVal) || customVal < 4 || customVal > 9) {
            return NextResponse.json(
              { error: "Custom BHK must be a whole number between 4 and 9 only." },
              { status: 400 }
            );
          }
          finalBhk = customVal;
          finalCustomBhk = customVal;
        } else {
          const standardBhk = Number(body.bhk);
          if (![1, 2, 3].includes(standardBhk)) {
            return NextResponse.json(
              { error: "Please select a valid BHK (1, 2, 3 BHK, or custom 4-9)." },
              { status: 400 }
            );
          }
          finalBhk = standardBhk;
        }
      } else {
        // Studio Apartment has no BHK
        finalBhk = null;
        finalCustomBhk = null;
      }

      // Areas
      carpetAreaNum = Number(body.carpetArea);
      if (!carpetAreaNum || isNaN(carpetAreaNum) || carpetAreaNum <= 0) {
        return NextResponse.json({ error: "Carpet Area must be a positive numeric value." }, { status: 400 });
      }
      if (body.builtUpArea) {
        builtUpAreaNum = Number(body.builtUpArea) || null;
      }
      if (body.superBuiltUpArea) {
        superBuiltUpAreaNum = Number(body.superBuiltUpArea) || null;
      }

      // Furnishing status
      if (body.furnishingStatus && FURNISHING_MAP[body.furnishingStatus]) {
        furnishingVal = FURNISHING_MAP[body.furnishingStatus];
      }
    }

    if (category === "Lands") {
      if (subcategory === "Developer Sites" || subcategory === "Plots") {
        if (!body.siteSize || typeof body.siteSize !== "string" || body.siteSize.trim().length === 0) {
          return NextResponse.json({ error: "Site Size is required." }, { status: 400 });
        }
        if (body.siteFacing && FACING_MAP[body.siteFacing]) {
          facingVal = FACING_MAP[body.siteFacing];
        }
      } else if (subcategory === "Agriculture Land" || subcategory === "Resort") {
        acresNum = Number(body.acres);
        if (!acresNum || isNaN(acresNum) || acresNum <= 0) {
          return NextResponse.json({ error: "Number of Acres must be a positive number." }, { status: 400 });
        }
      }
    }

    if (category === "Industrial") {
      if (subcategory === "Industrial Site") {
        if (!body.siteSize || typeof body.siteSize !== "string" || body.siteSize.trim().length === 0) {
          return NextResponse.json({ error: "Site Size is required." }, { status: 400 });
        }
        if (body.siteFacing && FACING_MAP[body.siteFacing]) {
          facingVal = FACING_MAP[body.siteFacing];
        }
      } else if (subcategory === "Industrial Building") {
        // "Why They Are Selling the Building" - Private confidential field!
        if (body.whySellingBuilding) {
          privateReason = String(body.whySellingBuilding).trim();
        } else if (body.whySelling) {
          privateReason = String(body.whySelling).trim();
        } else if (body.privateSellingReason) {
          privateReason = String(body.privateSellingReason).trim();
        }
      }
    }

    if (category === "Commercial") {
      if (subcategory === "Land") {
        if (!body.landSize || typeof body.landSize !== "string" || body.landSize.trim().length === 0) {
          return NextResponse.json({ error: "Land Size is required." }, { status: 400 });
        }
        if (body.landFacing && FACING_MAP[body.landFacing]) {
          facingVal = FACING_MAP[body.landFacing];
        }
      } else if (subcategory === "Shops") {
        // "Why They Are Selling the Shops" - Private confidential field!
        if (body.whySellingShops) {
          privateReason = String(body.whySellingShops).trim();
        } else if (body.whySelling) {
          privateReason = String(body.whySelling).trim();
        } else if (body.privateSellingReason) {
          privateReason = String(body.privateSellingReason).trim();
        }
      } else if (subcategory === "Hotel") {
        roomsNum = Number(body.rooms || body.hotelRooms);
        if (!roomsNum || !Number.isInteger(roomsNum) || roomsNum <= 0) {
          return NextResponse.json({ error: "Number of Rooms Available must be a positive whole number." }, { status: 400 });
        }
      } else if (subcategory === "Complex") {
        // "What and Why They Are Selling" - Private confidential field!
        if (body.whatAndWhySellingComplex) {
          privateReason = String(body.whatAndWhySellingComplex).trim();
        } else if (body.whySelling) {
          privateReason = String(body.whySelling).trim();
        } else if (body.privateSellingReason) {
          privateReason = String(body.privateSellingReason).trim();
        }
      }
    }

    // 7. Resolve or Auto-Create City and Locality
    const trimmedCity = cityName.trim();
    const trimmedLocality = locationName.trim();

    let cityRecord = await prisma.city.findFirst({
      where: { name: { equals: trimmedCity, mode: "insensitive" } },
    });

    if (!cityRecord) {
      const citySlug = `${slugify(trimmedCity)}-${Math.random().toString(36).substring(2, 6)}`;
      cityRecord = await prisma.city.create({
        data: {
          name: trimmedCity,
          slug: citySlug,
        },
      });
    }

    let localityRecord = await prisma.locality.findFirst({
      where: {
        cityId: cityRecord.id,
        name: { equals: trimmedLocality, mode: "insensitive" },
      },
    });

    if (!localityRecord) {
      const locSlug = `${slugify(trimmedLocality)}-${Math.random().toString(36).substring(2, 6)}`;
      localityRecord = await prisma.locality.create({
        data: {
          name: trimmedLocality,
          slug: locSlug,
          cityId: cityRecord.id,
        },
      });
    }

    // 8. Generate Unique Title and Slug
    const propertyTypeEnum = SUBCATEGORY_TO_PROPERTY_TYPE[subcategory];
    const bhkLabel = finalBhk ? `${finalBhk} BHK ` : "";
    const generatedTitle = body.title && body.title.trim().length >= 5
      ? body.title.trim()
      : `${bhkLabel}${subcategory} for Sale in ${trimmedLocality}, ${trimmedCity}`;

    const cleanTitle = slugify(generatedTitle);
    const cleanCity = slugify(cityRecord.name);
    const uniqueHash = Math.random().toString(36).substring(2, 7);
    const slug = `${cleanTitle}-${cleanCity}-${uniqueHash}`;

    // 9. Submitter and Guest Handling
    const isGuest = !user;
    const ownerId = user ? user.id : null;
    const guestName = isGuest ? (body.guestName || body.name || "Guest Submitter") : null;

    // 9.5 Pricing & Per Sq. Ft calculation (No upper limit on property price)
    let numericPricePerSqFt: number | null = null;
    if (body.pricePerSqFt !== undefined && body.pricePerSqFt !== null && String(body.pricePerSqFt).trim() !== "") {
      const parsedSqFt = Number(body.pricePerSqFt);
      if (!isNaN(parsedSqFt) && parsedSqFt > 0) {
        numericPricePerSqFt = parsedSqFt;
      }
    }

    if (!numericPricePerSqFt) {
      const effectiveArea = superBuiltUpAreaNum || builtUpAreaNum || carpetAreaNum;
      if (effectiveArea && effectiveArea > 0 && numericPrice > 0) {
        numericPricePerSqFt = Math.round((numericPrice / effectiveArea) * 100) / 100;
      }
    }

    // 10. Persist to Database atomically
    const newProperty = await prisma.$transaction(async (tx) => {
      const prop = await tx.property.create({
        data: {
          title: generatedTitle,
          slug,
          description: body.description && body.description.trim().length >= 10
            ? body.description.trim()
            : `${generatedTitle}. Contact: ${cleanContact}. Owner Type: ${ownerType}. Verified through RE-Services Selling workflow.`,
          transactionType: TransactionType.SALE,
          propertyType: propertyTypeEnum,
          price: numericPrice,
          pricePerSqFt: numericPricePerSqFt,
          currency: body.currency || "INR",
          bhk: finalBhk,
          customBhk: finalCustomBhk,
          carpetArea: carpetAreaNum || 0,
          builtUpArea: builtUpAreaNum,
          superBuiltUpArea: superBuiltUpAreaNum,
          furnishingStatus: furnishingVal,
          facing: facingVal,
          areaUnit: AreaUnit.SQFT,
          possessionStatus: PossessionStatus.READY_TO_MOVE,
          ownershipType: OwnershipType.FREEHOLD,
          tenantPreference: TenantPreference.ANY,
          state: body.state || "Karnataka",
          cityId: cityRecord.id,
          localityId: localityRecord.id,
          fullAddress: body.fullAddress || `${trimmedLocality}, ${trimmedCity}`,
          pincode: body.pincode || "560001",
          
          // Initial Status: Pending Approval / Verification (Never published automatically)
          status: PropertyStatus.PENDING_VERIFICATION,
          isVerified: false,
          isFeatured: false,

          // User & Guest Association
          ownerId: ownerId,
          isGuestSubmission: isGuest,
          guestName: guestName,
          contactNumber: cleanContact,
          contactEmail: email ? email.trim() : null,

          // Structured Category & Subcategory Details
          category,
          subcategory,
          ownerType,
          siteSize: body.siteSize ? String(body.siteSize).trim() : null,
          landSize: body.landSize ? String(body.landSize).trim() : null,
          siteFacing: body.siteFacing || body.landFacing || null,
          acres: acresNum,
          developerName: body.developerName ? String(body.developerName).trim() : null,
          layoutName: body.layoutName ? String(body.layoutName).trim() : null,
          industrialAreaName: body.industrialAreaName ? String(body.industrialAreaName).trim() : null,
          hotelRooms: roomsNum,
          additionalDetails: body.additionalDetails ? String(body.additionalDetails).trim() : null,

          // Critical Privacy Requirement: Store privately, never expose to public
          privateSellingReason: privateReason,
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

    // 11. Immutable Audit Logging
    await logAuditEvent({
      userId: user ? user.id : "GUEST",
      userName: user ? user.name : (guestName || "Guest Submitter"),
      userRole: user ? user.role : "GUEST",
      action: "PROPERTY_SELLING_SUBMISSION",
      serviceName: "Selling",
      recordId: newProperty.id,
      status: "SUCCESS",
      details: {
        category,
        subcategory,
        city: trimmedCity,
        location: trimmedLocality,
        price: numericPrice,
        ownerType,
        isGuest,
        contactNumber: cleanContact,
        hasPrivateSellingReason: !!privateReason,
      },
      req,
    });

    // 12. Automated Buyer Requirement Cross-Checking
    // Cross-checks property against active Buyer Requirements.
    // Matches on City & Location OR any 2 parameters. Triggers admin alert & records in Requirement Met table.
    let matchResults: any[] = [];
    try {
      matchResults = await crossCheckPropertyWithRequirements(newProperty.id);
    } catch (matchErr) {
      console.warn("Buyer requirement cross-check failed for property:", newProperty.id, matchErr);
    }

    // 13. Return safe response (do not expose private fields)
    const { privateSellingReason: _omitted, ...safeProperty } = newProperty;

    return NextResponse.json(
      {
        success: true,
        message: "Property submitted successfully! It is now pending administrative review and approval before publication.",
        propertyId: newProperty.id,
        matchedRequirementsCount: matchResults.length,
        property: {
          ...safeProperty,
          price: parseFloat(newProperty.price.toString()),
          city: { name: cityRecord.name },
          locality: { name: localityRecord.name },
        },
      },
      { status: 201 }
    );
  } catch (error: any) {
    console.error("Property selling submission error:", error);
    return NextResponse.json(
      { error: error.message || "Failed to submit property for sale. Please try again." },
      { status: 500 }
    );
  }
}
