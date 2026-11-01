import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

const SUBCATEGORY_TO_PROPERTY_TYPES: Record<string, string[]> = {
  // Houses
  "apartment flat": ["APARTMENT", "BUILDER_FLOOR"],
  "independent house": ["INDEPENDENT_HOUSE"],
  "bungalow": ["INDEPENDENT_HOUSE"],
  "villa": ["VILLA"],
  "studio apartment": ["STUDIO_APARTMENT"],

  // Lands
  "developer sites": ["DEVELOPER_SITE", "RESIDENTIAL_PLOT", "PLOT"],
  "plots": ["PLOT", "RESIDENTIAL_PLOT"],
  "agriculture land": ["AGRICULTURE_LAND"],
  "resort": ["RESORT"],

  // Industrial
  "industrial site": ["INDUSTRIAL_SITE", "INDUSTRIAL_PROPERTY"],
  "industrial building": ["INDUSTRIAL_BUILDING", "INDUSTRIAL_PROPERTY", "WAREHOUSE"],

  // Commercial
  "hotel": ["HOTEL"],
  "complex": ["COMMERCIAL_COMPLEX"],
  "shops": ["SHOP", "SHOWROOM"],
  "land": ["COMMERCIAL_LAND", "PLOT", "RESIDENTIAL_PLOT"],
};

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const {
      service = "Buying",
      category,
      subcategory,
      city,
      location,
      bhk,
      customBhk,
    } = body;

    const where: any = {
      status: "ACTIVE", // Only active, public listings
    };

    // Transaction type matching:
    if (service.toLowerCase() === "buying" || service.toLowerCase() === "sale") {
      where.transactionType = "SALE";
    } else if (service.toLowerCase() === "renting" || service.toLowerCase() === "rent") {
      where.transactionType = "RENT";
    } else if (service.toLowerCase() === "leasing" || service.toLowerCase() === "lease") {
      where.transactionType = "LEASE";
    }

    // Subcategory matching
    if (subcategory) {
      const cleanSub = subcategory.trim().toLowerCase();
      const mappedTypes = SUBCATEGORY_TO_PROPERTY_TYPES[cleanSub];
      if (mappedTypes && mappedTypes.length > 0) {
        where.propertyType = { in: mappedTypes };
      }
    }

    // City matching
    if (city && city.trim()) {
      where.city = {
        name: { contains: city.trim(), mode: "insensitive" },
      };
    }

    // Location / Locality matching
    if (location && location.trim()) {
      where.locality = {
        name: { contains: location.trim(), mode: "insensitive" },
      };
    }

    // BHK matching for residential houses
    const effectiveBhk = customBhk ? Number(customBhk) : bhk ? Number(bhk) : null;
    if (effectiveBhk && effectiveBhk > 0) {
      if (effectiveBhk >= 4 && !customBhk) {
        // "4 BHK and above"
        where.OR = [
          { bhk: { gte: 4 } },
          { bedrooms: { gte: 4 } },
        ];
      } else {
        where.OR = [
          { bhk: effectiveBhk },
          { bedrooms: effectiveBhk },
        ];
      }
    }

    const properties = await prisma.property.findMany({
      where,
      include: {
        city: true,
        locality: true,
        images: { take: 1, orderBy: { sortOrder: "asc" } },
        owner: { include: { agentProfile: true } },
      },
      take: 20,
      orderBy: [{ isFeatured: "desc" }, { createdAt: "desc" }],
    });

    const serializeProperty = (p: any) => ({
      ...p,
      price: p.price ? Number(p.price) : null,
      monthlyRent: p.monthlyRent ? Number(p.monthlyRent) : null,
      securityDeposit: p.securityDeposit ? Number(p.securityDeposit) : null,
      maintenanceCharges: p.maintenanceCharges ? Number(p.maintenanceCharges) : null,
      carpetArea: p.carpetArea ? Number(p.carpetArea) : null,
      builtUpArea: p.builtUpArea ? Number(p.builtUpArea) : null,
      superBuiltUpArea: p.superBuiltUpArea ? Number(p.superBuiltUpArea) : null,
      plotArea: p.plotArea ? Number(p.plotArea) : null,
      latitude: p.latitude ? Number(p.latitude) : null,
      longitude: p.longitude ? Number(p.longitude) : null,
      availableFrom: p.availableFrom ? p.availableFrom.toISOString() : null,
      createdAt: p.createdAt ? p.createdAt.toISOString() : null,
      updatedAt: p.updatedAt ? p.updatedAt.toISOString() : null,
    });

    return NextResponse.json({
      matches: properties.length > 0,
      count: properties.length,
      properties: properties.map(serializeProperty),
    });
  } catch (error) {
    console.error("Property match query error:", error);
    return NextResponse.json({ matches: false, count: 0, properties: [] });
  }
}
