import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getAuthenticatedUser } from "@/lib/auth";
import { logAuditEvent } from "@/lib/audit";
import { crossCheckRequirementWithProperties } from "@/lib/requirementMatching";
import { getPlatformDataMode, getRequirementDataModeWhere } from "@/lib/dataMode";

function generateRequirementCode(): string {
  const year = new Date().getFullYear();
  const randomNum = Math.floor(1000 + Math.random() * 9000);
  return `REQ-${year}-${randomNum}`;
}

function maskContact(phone: string): string {
  if (!phone) return "";
  const clean = phone.replace(/\D/g, "");
  if (clean.length >= 10) {
    return clean.substring(0, 5) + "*****";
  }
  return clean.substring(0, 3) + "***";
}

function maskEmail(email?: string | null): string | null {
  if (!email || !email.includes("@")) return null;
  const [local, domain] = email.split("@");
  return `${local.charAt(0)}***@${domain}`;
}

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const service = searchParams.get("service");
    const category = searchParams.get("category");
    const subcategory = searchParams.get("subcategory");
    const city = searchParams.get("city");
    const bhk = searchParams.get("bhk");
    const limit = parseInt(searchParams.get("limit") || "30", 10);

    const andClauses: any[] = [];
    if (service && service !== "ALL") {
      andClauses.push({ service: { equals: service, mode: "insensitive" } });
    }
    if (category && category !== "ALL") {
      andClauses.push({ category: { equals: category, mode: "insensitive" } });
    }
    if (subcategory && subcategory !== "ALL") {
      const subLower = subcategory.toLowerCase();
      if (subLower === "apartment flat" || subLower === "residential flat") {
        andClauses.push({
          OR: [
            { subcategory: { equals: "Apartment Flat", mode: "insensitive" } },
            { subcategory: { equals: "Residential Flat", mode: "insensitive" } },
          ],
        });
      } else if (subLower === "villa" || subLower === "villas") {
        andClauses.push({
          OR: [
            { subcategory: { equals: "Villa", mode: "insensitive" } },
            { subcategory: { equals: "Villas", mode: "insensitive" } },
          ],
        });
      } else if (subLower === "independent house" || subLower === "independent residential flat") {
        andClauses.push({
          OR: [
            { subcategory: { equals: "Independent House", mode: "insensitive" } },
            { subcategory: { equals: "Independent Residential Flat", mode: "insensitive" } },
          ],
        });
      } else {
        andClauses.push({ subcategory: { equals: subcategory, mode: "insensitive" } });
      }
    }
    if (city && city.trim()) {
      andClauses.push({ city: { contains: city.trim(), mode: "insensitive" } });
    }
    if (bhk) {
      const bhkNum = parseInt(bhk, 10);
      if (!isNaN(bhkNum)) {
        andClauses.push({
          OR: [
            { bhk: bhkNum },
            { customBhk: bhkNum }
          ],
        });
      }
    }

    const dataMode = await getPlatformDataMode();
    andClauses.push(getRequirementDataModeWhere(dataMode.mode));

    const where = andClauses.length > 0 ? { AND: andClauses } : {};

    const rawRequirements = await prisma.propertyRequirement.findMany({
      where,
      orderBy: { createdAt: "desc" },
      take: limit,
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
        preferredDeveloper: true,
        acres: true,
        industrialArea: true,
        purpose: true,
        rooms: true,
        additionalDetails: true,
        status: true,
        createdAt: true,
        contactNumber: true,
        email: true,
        userName: true,
        userId: true,
        isGuest: true,
      },
    });

    const user = await getAuthenticatedUser(req);
    const isAdmin = user && user.role === "ADMIN";

    const requirements = rawRequirements.map((r) => ({
      ...r,
      contactNumber: (isAdmin || (user && user.id === r.userId)) ? r.contactNumber : maskContact(r.contactNumber),
      email: (isAdmin || (user && user.id === r.userId)) ? r.email : maskEmail(r.email),
      userName: r.userName || "Verified Buyer",
    }));

    return NextResponse.json({ requirements });
  } catch (error: any) {
    console.error("Public requirements fetch error:", error);
    return NextResponse.json({ error: "Failed to fetch requirements" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const user = await getAuthenticatedUser(req);
    const body = await req.json();

    const {
      service = "Buying",
      category,
      subcategory,
      city,
      location,
      bhk,
      customBhk,
      siteSize,
      siteFacing,
      preferredDeveloper,
      acres,
      industrialArea,
      purpose,
      rooms,
      additionalDetails,
      specifications,
      tenantType,
      tenantUsageType,
      pricingBasis,
      accommodationType,
      furnishingStatus,
      monthlyBudget,
      leaseBudget,
      leaseAmount,
      fixedDeposit,
      budget,
      contactNumber,
      email,
      userName,
      message,
    } = body;

    // Validate required fields
    if (!city || !city.trim()) {
      return NextResponse.json({ error: "City Name is required." }, { status: 400 });
    }

    if (!location || !location.trim()) {
      return NextResponse.json({ error: "Location is required." }, { status: 400 });
    }

    const cleanContact = (contactNumber || "").replace(/\D/g, "");
    if (!cleanContact || cleanContact.length < 10) {
      return NextResponse.json({ error: "A valid 10-digit Contact Number is required." }, { status: 400 });
    }

    // Validate custom BHK if provided
    let validatedCustomBhk: number | null = null;
    if (customBhk !== undefined && customBhk !== null && customBhk !== "") {
      const parsed = Number(customBhk);
      if (!Number.isInteger(parsed) || parsed <= 3 || parsed >= 10) {
        return NextResponse.json({
          error: "Custom BHK must be a whole number between 4 and 9.",
        }, { status: 400 });
      }
      validatedCustomBhk = parsed;
    }

    // Generate unique requirementCode
    let requirementCode = generateRequirementCode();
    // Ensure uniqueness
    let existing = await prisma.propertyRequirement.findUnique({ where: { requirementCode } });
    let attempts = 0;
    while (existing && attempts < 5) {
      requirementCode = generateRequirementCode();
      existing = await prisma.propertyRequirement.findUnique({ where: { requirementCode } });
      attempts++;
    }

    const finalName = (userName?.trim()) || user?.name || "Guest Seeker";
    const finalEmail = (email?.trim()) || user?.email || null;
    const isGuest = !user;

    const requirement = await prisma.propertyRequirement.create({
      data: {
        requirementCode,
        service: service || "Buying",
        category: category || "Houses",
        subcategory: subcategory || "Apartment Flat",
        city: city.trim(),
        location: location.trim(),
        bhk: bhk ? Number(bhk) : null,
        customBhk: validatedCustomBhk,
        siteSize: siteSize?.trim() || null,
        siteFacing: siteFacing?.trim() || null,
        preferredDeveloper: preferredDeveloper?.trim() || null,
        acres: acres ? parseFloat(String(acres)) : null,
        industrialArea: industrialArea?.trim() || null,
        purpose: purpose?.trim() || null,
        rooms: rooms ? parseInt(String(rooms), 10) : null,
        additionalDetails: (additionalDetails || message)?.trim() || null,
        specifications: specifications || {
          service,
          category,
          subcategory,
          city,
          location,
          bhk,
          customBhk: validatedCustomBhk,
          siteSize,
          siteFacing,
          preferredDeveloper,
          acres,
          industrialArea,
          purpose,
          rooms,
          tenantType: tenantType || tenantUsageType,
          pricingBasis: pricingBasis || "Per Person",
          accommodationType: accommodationType || "Single Room",
          furnishingStatus: furnishingStatus || null,
          monthlyBudget: monthlyBudget || budget,
          leaseBudget: leaseBudget || leaseAmount || budget,
          budget: budget || monthlyBudget || leaseBudget,
          fixedDeposit,
          message,
        },
        contactNumber: cleanContact,
        email: finalEmail,
        userName: finalName,
        isGuest,
        userId: user ? user.id : null,
        status: "NEW",
      },
    });

    // Log audit event
    await logAuditEvent({
      userId: user ? user.id : "GUEST_SUBMITTER",
      userName: finalName,
      userRole: user ? user.role : "GUEST",
      action: "PROPERTY_REQUIREMENT_SUBMITTED",
      serviceName: service,
      recordId: requirement.requirementCode,
      status: "SUCCESS",
      details: {
        code: requirement.requirementCode,
        category: requirement.category,
        subcategory: requirement.subcategory,
        city: requirement.city,
        location: requirement.location,
        isGuest,
      },
      req,
    });

    // Cross-check newly submitted requirement against existing properties
    try {
      await crossCheckRequirementWithProperties(requirement.id);
    } catch (crossCheckErr) {
      console.warn("Cross-check after requirement submission failed:", crossCheckErr);
    }

    return NextResponse.json({
      success: true,
      message: "Property requirement submitted successfully.",
      requirementCode: requirement.requirementCode,
      requirement,
      id: requirement.id,
    });
  } catch (error: any) {
    console.error("Requirement submission error:", error);
    return NextResponse.json({ error: error.message || "Failed to submit requirement." }, { status: 500 });
  }
}
