import { prisma } from "./prisma";
import { NotificationType, MatchActionStatus, TransactionType } from "@prisma/client";
import { logAuditEvent } from "./audit";

function cleanStr(val?: string | null): string {
  if (!val) return "";
  return val.trim().toLowerCase().replace(/[^a-z0-9]/g, "");
}

function containsFuzzy(a?: string | null, b?: string | null): boolean {
  if (!a || !b) return false;
  const cleanA = cleanStr(a);
  const cleanB = cleanStr(b);
  if (!cleanA || !cleanB) return false;
  return cleanA === cleanB || cleanA.includes(cleanB) || cleanB.includes(cleanA);
}

export interface MatchResultItem {
  requirementId: string;
  requirementCode: string;
  propertyId: string;
  propertyTitle: string;
  matchedFields: string[];
  matchReason: string;
  isNewMatch: boolean;
}

/**
 * Sends an email notification to all administrators with requirement and property links.
 */
async function sendAdminRequirementMetEmail(params: {
  service: string;
  requirementCode: string;
  requirementId: string;
  seekerName: string;
  seekerContact: string;
  propertyId: string;
  propertyTitle: string;
  ownerContact: string;
  matchedFields: string[];
  matchReason: string;
  baseUrl?: string;
}) {
  const {
    service,
    requirementCode,
    requirementId,
    seekerName,
    seekerContact,
    propertyId,
    propertyTitle,
    ownerContact,
    matchedFields,
    matchReason,
    baseUrl = process.env.NEXTAUTH_URL || "http://localhost:3001",
  } = params;

  const requirementDetailsLink = `${baseUrl}/admin/requirements?reqId=${requirementId}`;
  const sellerPropertyLink = `${baseUrl}/admin/properties?editId=${propertyId}`;

  // 1. Fetch all system admins
  const admins = await prisma.user.findMany({
    where: { role: "ADMIN" },
    select: { id: true, email: true, name: true },
  });

  const adminEmails = admins.map((a) => a.email).filter(Boolean);

  // 2. Format email notification output
  console.log("\n==================== [ADMIN NOTIFICATION: REQUIREMENT MET EMAIL] ====================");
  console.log(`SERVICE: ${service.toUpperCase()}`);
  console.log(`RECIPIENTS: ${adminEmails.join(", ") || "admin@re-onestop.com"}`);
  console.log(`SUBJECT: 🎯 ${service} Requirement Met: Property "${propertyTitle}" matches Requirement [${requirementCode}]`);
  console.log(`MATCHED PARAMETERS: ${matchedFields.join(", ")}`);
  console.log(`REASON: ${matchReason}`);
  console.log(`REQUIREMENT LINK: ${requirementDetailsLink}`);
  console.log(`PROPERTY LINK:    ${sellerPropertyLink}`);
  console.log(`SEEKER DETAILS: Name: ${seekerName} | Phone: ${seekerContact}`);
  console.log(`OWNER DETAILS:  Phone: ${ownerContact}`);
  console.log("======================================================================================\n");

  // 3. Create persistent in-app notifications for each admin
  for (const admin of admins) {
    try {
      await prisma.notification.create({
        data: {
          userId: admin.id,
          type: NotificationType.ENQUIRY,
          message: `🎯 ${service} Requirement Met! Property "${propertyTitle}" matched Requirement ${requirementCode} on: ${matchedFields.join(", ")}.`,
        },
      });
    } catch (notifErr) {
      console.warn(`[MatchingEngine] Failed to create in-app notification for admin ${admin.id}:`, notifErr);
    }
  }

  return {
    adminEmails,
    requirementDetailsLink,
    sellerPropertyLink,
  };
}

/**
 * Cross-checks a Property against Requirements across services (Buying, Renting, Leasing, PG / Sharing).
 * 
 * Strict Service & Ad-Type Rules:
 * - Property transactionType SALE matches only service "Buying".
 * - Property transactionType LEASE matches only service "Leasing".
 * - Property transactionType RENT:
 *     - If listedBy is "PG / Sharing", matches only "PG / Sharing" requirements.
 *     - If regular Rental property, matches "Renting" requirements AND "PG / Sharing" requirements.
 *     (Rule: For PG / Sharing requirements, match with ONLY Rental and PG / Sharing Ads only).
 * 
 * Condition:
 * 1. Matches on "City Name" AND "Location", OR
 * 2. Matches on ANY TWO parameters (City, Location, Category, Subcategory, BHK, Site Size, Facing, Financial Budget, Furnishing, Tenant Type).
 */
export async function crossCheckPropertyWithRequirements(propertyId: string): Promise<MatchResultItem[]> {
  try {
    // 1. Fetch Property with related City and Locality
    const prop = await prisma.property.findUnique({
      where: { id: propertyId },
      include: {
        city: true,
        locality: true,
        owner: { select: { id: true, name: true, phone: true, email: true } },
      },
    });

    if (!prop) {
      console.warn(`[MatchingEngine] Property not found: ${propertyId}`);
      return [];
    }

    // Determine target requirement services based on transaction type and tags
    let targetServices: string[] = ["Buying"];
    const isPg = prop.listedBy === "PG / Sharing" || prop.listedBy === "PG_SHARING" || prop.category === "PG / Sharing";
    if (isPg) {
      targetServices = ["PG / Sharing"];
    } else if (prop.transactionType === TransactionType.RENT) {
      // Rental property ads match both Renting requirements and PG / Sharing requirements
      targetServices = ["Renting", "PG / Sharing"];
    } else if (prop.transactionType === TransactionType.LEASE) {
      targetServices = ["Leasing"];
    }

    // 2. Fetch all active Requirements matching target services
    const requirements = await prisma.propertyRequirement.findMany({
      where: {
        service: { in: targetServices, mode: "insensitive" },
        status: { not: "CLOSED" },
      },
    });

    if (!requirements || requirements.length === 0) {
      return [];
    }

    const matchesFound: MatchResultItem[] = [];

    // 3. Evaluate each requirement against the property
    for (const req of requirements) {
      const isPgReq = req.service.toLowerCase().includes("pg") || req.service.toLowerCase().includes("sharing");
      const matchedFieldList: string[] = ["Service"];
      const matchDescriptions: string[] = [];

      if (isPgReq) {
        if (isPg) {
          matchDescriptions.push("Service (PG / Sharing)");
        } else {
          matchedFieldList.push("Rental Ad");
          matchDescriptions.push("Service (Rental Ad for PG/Sharing)");
        }
      } else {
        matchDescriptions.push(`Service (${req.service})`);
      }

      // Parameter 1: City Name
      const cityMatched = containsFuzzy(prop.city?.name, req.city);
      if (cityMatched) {
        matchedFieldList.push("City");
        matchDescriptions.push(`City (${prop.city?.name || req.city})`);
      }

      // Parameter 2: Location
      const locationMatched =
        containsFuzzy(prop.locality?.name, req.location) ||
        containsFuzzy(prop.fullAddress, req.location);
      if (locationMatched) {
        matchedFieldList.push("Location");
        matchDescriptions.push(`Location (${prop.locality?.name || req.location})`);
      }

      // Parameter 3: Category (House, Lands, Industrial, Commercial)
      const propCategory = prop.category || 
        (prop.propertyType === "APARTMENT" || prop.propertyType === "INDEPENDENT_HOUSE" || prop.propertyType === "VILLA" ? "House" : null);
      const categoryMatched =
        Boolean(propCategory && req.category) &&
        containsFuzzy(propCategory, req.category);
      if (categoryMatched) {
        matchedFieldList.push("Category");
        matchDescriptions.push(`Category (${propCategory})`);
      }

      // Parameter 4: Subcategory (e.g. Apartment Flat, Plots, Industrial Building, Hotel)
      const propSubcategory = prop.subcategory || 
        (prop.propertyType === "APARTMENT" ? "Apartment Flat" : 
         prop.propertyType === "INDEPENDENT_HOUSE" ? "Independent House" : 
         prop.propertyType === "VILLA" ? "Villa" : null);
      const subcategoryMatched =
        Boolean(propSubcategory && req.subcategory) &&
        containsFuzzy(propSubcategory, req.subcategory);
      if (subcategoryMatched) {
        matchedFieldList.push("Subcategory");
        matchDescriptions.push(`Subcategory (${propSubcategory})`);
      }

      // Parameter 5: BHK / Bedrooms
      let bhkMatched = false;
      const isStudio = (prop.subcategory && prop.subcategory.toLowerCase().includes("studio")) ||
                       (req.subcategory && req.subcategory.toLowerCase().includes("studio"));
      if (isStudio) {
        // Studio Apartment does not require BHK match
        bhkMatched = true;
      } else if (prop.bhk && req.bhk && prop.bhk === req.bhk) {
        bhkMatched = true;
      } else if (prop.customBhk && req.customBhk && prop.customBhk === req.customBhk) {
        bhkMatched = true;
      }
      if (!isStudio && bhkMatched) {
        matchedFieldList.push("BHK");
        matchDescriptions.push(`${prop.bhk || prop.customBhk} BHK`);
      }

      // Parameter 5b: PG / Sharing Pricing Basis Check (Per Person vs Per Room)
      const reqSpecs = req.specifications as any;
      if (isPgReq) {
        const propBasis = cleanStr(prop.saleType);
        const reqBasis = cleanStr(reqSpecs?.pricingBasis);
        // Only enforce per-person vs per-room isolation if property is also an explicit PG ad with pricing basis
        if (propBasis && reqBasis) {
          const propIsPerson = propBasis.includes("person");
          const reqIsPerson = reqBasis.includes("person");
          const propIsRoom = propBasis.includes("room");
          const reqIsRoom = reqBasis.includes("room");
          if ((propIsPerson && reqIsRoom) || (propIsRoom && reqIsPerson)) {
            // Strict Rule: Do not treat a per-person price as equivalent to a per-room price
            continue;
          }
          if ((propIsPerson && reqIsPerson) || (propIsRoom && reqIsRoom)) {
            matchedFieldList.push("Pricing Basis");
            matchDescriptions.push(prop.saleType || "Per Person");
          }
        }
      }

      // Parameter 6: Site Size / Land Size
      const sizeMatched =
        Boolean((prop.siteSize || prop.landSize) && req.siteSize) &&
        containsFuzzy(prop.siteSize || prop.landSize, req.siteSize);
      if (sizeMatched) {
        matchedFieldList.push("Size");
        matchDescriptions.push(`Size (${prop.siteSize || prop.landSize})`);
      }

      // Parameter 7: Facing
      const facingMatched =
        Boolean(prop.facing && req.siteFacing) &&
        containsFuzzy(prop.facing, req.siteFacing);
      if (facingMatched) {
        matchedFieldList.push("Facing");
        matchDescriptions.push(`Facing (${prop.facing})`);
      }

      // Parameter 8: Acres (Agriculture Land / Resort)
      if (prop.acres && req.acres && Math.abs(prop.acres - req.acres) <= 1.0) {
        matchedFieldList.push("Acres");
        matchDescriptions.push(`Acres (~${prop.acres})`);
      }

      // Parameter 9: Rooms (Hotel)
      if (prop.hotelRooms && req.rooms && Math.abs(prop.hotelRooms - req.rooms) <= 5) {
        matchedFieldList.push("Rooms");
        matchDescriptions.push(`Rooms (~${prop.hotelRooms})`);
      }

      // Parameter 10: Financial Compatibility
      if (reqSpecs && typeof reqSpecs === "object") {
        if (isPgReq) {
          const expectedBudget = Number(reqSpecs.budget || reqSpecs.monthlyBudget || reqSpecs.expectedRent);
          const propertyRent = Number(prop.monthlyRent || prop.price);
          if (expectedBudget > 0 && propertyRent > 0) {
            if (propertyRent <= expectedBudget || Math.abs(propertyRent - expectedBudget) / expectedBudget <= 0.25) {
              matchedFieldList.push("Rental Budget");
              matchDescriptions.push("Budget Match");
            }
          }
          if (reqSpecs.furnishingStatus && prop.furnishingStatus) {
            if (containsFuzzy(prop.furnishingStatus, reqSpecs.furnishingStatus)) {
              matchedFieldList.push("Furnishing");
              matchDescriptions.push(`Furnishing (${prop.furnishingStatus})`);
            }
          }
          if (reqSpecs.tenantType) {
            matchedFieldList.push("Tenant Type");
            matchDescriptions.push(`Tenant (${reqSpecs.tenantType})`);
          }
        } else if (req.service.toLowerCase() === "renting") {
          // Compare monthly rental price with seeker's expected monthly budget
          const expectedRent = Number(reqSpecs.monthlyBudget || reqSpecs.budget || reqSpecs.expectedRent);
          const propertyRent = Number(prop.monthlyRent || prop.price);
          if (expectedRent > 0 && propertyRent > 0) {
            if (Math.abs(propertyRent - expectedRent) / expectedRent <= 0.25) {
              matchedFieldList.push("Rental Budget");
              matchDescriptions.push("Monthly Rent Match");
            }
          }
        } else if (req.service.toLowerCase() === "leasing") {
          // Compare lease amount with seeker's expected lease budget
          const expectedLease = Number(reqSpecs.leaseAmount || reqSpecs.leaseBudget || reqSpecs.budget);
          const propertyLease = Number(prop.price || prop.monthlyRent);
          if (expectedLease > 0 && propertyLease > 0) {
            if (Math.abs(propertyLease - expectedLease) / expectedLease <= 0.25) {
              matchedFieldList.push("Lease Budget");
              matchDescriptions.push("Lease Amount Match");
            }
          }
        } else {
          // Buying / Selling: compare total property price
          const budget = Number(reqSpecs.budget || reqSpecs.maxBudget);
          const propPrice = Number(prop.price);
          if (budget > 0 && propPrice > 0) {
            if (Math.abs(propPrice - budget) / budget <= 0.25) {
              matchedFieldList.push("Budget");
              matchDescriptions.push("Price Match");
            }
          }
        }
      }

      // EVALUATION CRITERIA:
      // Must match either:
      // (a) "City Name" AND "Location" both match, OR
      // (b) ANY TWO or more parameters match (excluding Service/Rental Ad pills).
      const isCityAndLocationMatch = cityMatched && locationMatched;
      const parameterCountWithoutService = matchedFieldList.filter((f) => f !== "Service" && f !== "Rental Ad").length;
      const isQualifyingMatch = isCityAndLocationMatch || parameterCountWithoutService >= 2;

      if (isQualifyingMatch) {
        const matchReason = matchDescriptions.join(" • ");

        // Check if match record already exists
        const existingMatch = await prisma.requirementMatch.findUnique({
          where: {
            requirementId_propertyId: {
              requirementId: req.id,
              propertyId: prop.id,
            },
          },
        });

        let isNew = false;

        if (existingMatch) {
          // Update matched fields if changed
          await prisma.requirementMatch.update({
            where: { id: existingMatch.id },
            data: {
              matchedFields: matchedFieldList,
              matchReason,
            },
          });
        } else {
          isNew = true;
          // Create new RequirementMatch record
          await prisma.requirementMatch.create({
            data: {
              requirementId: req.id,
              propertyId: prop.id,
              matchedFields: matchedFieldList,
              matchReason,
              actionStatus: MatchActionStatus.WAITING_FOR_RESPONSE,
            },
          });

          // Update requirement status to MATCHED if it was NEW
          if (req.status === "NEW") {
            await prisma.propertyRequirement.update({
              where: { id: req.id },
              data: { status: "MATCHED" },
            });
          }

          // Trigger email to admin with requirement details link and seller/owner property link
          const emailResult = await sendAdminRequirementMetEmail({
            service: req.service,
            requirementCode: req.requirementCode,
            requirementId: req.id,
            seekerName: req.userName || "Seeker",
            seekerContact: req.contactNumber,
            propertyId: prop.id,
            propertyTitle: prop.title,
            ownerContact: prop.contactNumber || prop.owner?.phone || "N/A",
            matchedFields: matchedFieldList,
            matchReason,
          });

          // Record administrative audit event
          await logAuditEvent({
            userId: prop.ownerId || "SYSTEM",
            userName: prop.owner?.name || prop.guestName || "Property Submitter",
            userRole: "SELLER",
            action: `${req.service.toUpperCase().replace(/[^A-Z0-9]/g, "_")}_REQUIREMENT_MET_ALERT`,
            serviceName: `${req.service} Matcher`,
            recordId: `${req.requirementCode} <-> ${prop.id}`,
            status: "SUCCESS",
            details: {
              service: req.service,
              requirementCode: req.requirementCode,
              seekerName: req.userName || "Seeker",
              seekerContact: req.contactNumber,
              propertyId: prop.id,
              propertyTitle: prop.title,
              ownerContact: prop.contactNumber || prop.owner?.phone,
              matchedParameters: matchedFieldList,
              matchReason,
              requirementDetailsLink: emailResult.requirementDetailsLink,
              sellerPropertyLink: emailResult.sellerPropertyLink,
              adminAlertSent: true,
            },
          });
        }

        matchesFound.push({
          requirementId: req.id,
          requirementCode: req.requirementCode,
          propertyId: prop.id,
          propertyTitle: prop.title,
          matchedFields: matchedFieldList,
          matchReason,
          isNewMatch: isNew,
        });
      }
    }

    return matchesFound;
  } catch (error) {
    console.error("[MatchingEngine] Error cross checking property with requirements:", error);
    return [];
  }
}

/**
 * Cross-checks a newly created or updated Requirement against existing properties across services.
 * 
 * Rules:
 * - Buying requirement matches SALE properties only.
 * - Leasing requirement matches LEASE properties only.
 * - Renting requirement matches regular RENT properties only.
 * - PG / Sharing requirement matches ONLY Rental and PG / Sharing Ads only (transactionType = RENT).
 */
export async function crossCheckRequirementWithProperties(requirementId: string): Promise<MatchResultItem[]> {
  try {
    const req = await prisma.propertyRequirement.findUnique({
      where: { id: requirementId },
    });

    if (!req) return [];

    // Map requirement service to transactionType and strict isolation
    const serviceLower = req.service.toLowerCase();
    const isPg = serviceLower.includes("pg") || serviceLower.includes("sharing");
    let targetTxType: TransactionType = TransactionType.SALE;
    if (isPg) {
      targetTxType = TransactionType.RENT;
    } else if (serviceLower === "renting") {
      targetTxType = TransactionType.RENT;
    } else if (serviceLower === "leasing") {
      targetTxType = TransactionType.LEASE;
    }

    const whereProp: any = {
      transactionType: targetTxType,
      status: { notIn: ["REJECTED", "ARCHIVED"] },
    };

    if (isPg) {
      // RULE: For PG/Sharing requirement, match with ONLY rental and PG/Sharing AD only.
      // Both Rental Ads and PG/Sharing Ads have transactionType = RENT.
      // SALE (Buying) and LEASE (Leasing) are excluded automatically.
      // We do NOT restrict listedBy, allowing both PG/Sharing and regular Rental properties.
    } else if (serviceLower === "renting") {
      whereProp.listedBy = { not: "PG / Sharing" };
    }

    // Fetch active/pending properties matching the transaction type
    const properties = await prisma.property.findMany({
      where: whereProp,
      include: {
        city: true,
        locality: true,
        owner: { select: { id: true, name: true, phone: true, email: true } },
      },
    });

    const matchesFound: MatchResultItem[] = [];

    for (const prop of properties) {
      const propIsPg = prop.listedBy === "PG / Sharing" || prop.listedBy === "PG_SHARING" || prop.category === "PG / Sharing";
      const matchedFieldList: string[] = ["Service"];
      const matchDescriptions: string[] = [];

      if (isPg) {
        if (propIsPg) {
          matchDescriptions.push("Service (PG / Sharing Ad)");
        } else {
          matchedFieldList.push("Rental Ad");
          matchDescriptions.push("Service (Rental Ad for PG/Sharing)");
        }
      } else {
        matchDescriptions.push(`Service (${req.service})`);
      }

      const cityMatched = containsFuzzy(prop.city?.name, req.city);
      if (cityMatched) {
        matchedFieldList.push("City");
        matchDescriptions.push(`City (${prop.city?.name || req.city})`);
      }

      const locationMatched =
        containsFuzzy(prop.locality?.name, req.location) ||
        containsFuzzy(prop.fullAddress, req.location);
      if (locationMatched) {
        matchedFieldList.push("Location");
        matchDescriptions.push(`Location (${prop.locality?.name || req.location})`);
      }

      const propCategory = prop.category || 
        (prop.propertyType === "APARTMENT" || prop.propertyType === "INDEPENDENT_HOUSE" || prop.propertyType === "VILLA" ? "House" : null);
      const categoryMatched =
        Boolean(propCategory && req.category) &&
        containsFuzzy(propCategory, req.category);
      if (categoryMatched) {
        matchedFieldList.push("Category");
        matchDescriptions.push(`Category (${propCategory})`);
      }

      const propSubcategory = prop.subcategory || 
        (prop.propertyType === "APARTMENT" ? "Apartment Flat" : 
         prop.propertyType === "INDEPENDENT_HOUSE" ? "Independent House" : 
         prop.propertyType === "VILLA" ? "Villa" : null);
      const subcategoryMatched =
        Boolean(propSubcategory && req.subcategory) &&
        containsFuzzy(propSubcategory, req.subcategory);
      if (subcategoryMatched) {
        matchedFieldList.push("Subcategory");
        matchDescriptions.push(`Subcategory (${propSubcategory})`);
      }

      let bhkMatched = false;
      const isStudio = (prop.subcategory && prop.subcategory.toLowerCase().includes("studio")) ||
                       (req.subcategory && req.subcategory.toLowerCase().includes("studio"));
      if (isStudio) {
        // Studio Apartment does not require BHK match
        bhkMatched = true;
      } else if (prop.bhk && req.bhk && prop.bhk === req.bhk) {
        bhkMatched = true;
      } else if (prop.customBhk && req.customBhk && prop.customBhk === req.customBhk) {
        bhkMatched = true;
      }
      if (!isStudio && bhkMatched) {
        matchedFieldList.push("BHK");
        matchDescriptions.push(`${prop.bhk || prop.customBhk} BHK`);
      }

      // PG / Sharing Pricing Basis Check (Per Person vs Per Room)
      const reqSpecs = req.specifications as any;
      if (isPg) {
        const propBasis = cleanStr(prop.saleType);
        const reqBasis = cleanStr(reqSpecs?.pricingBasis);
        // Only enforce per-person vs per-room isolation if property is also an explicit PG ad with pricing basis
        if (propBasis && reqBasis) {
          const propIsPerson = propBasis.includes("person");
          const reqIsPerson = reqBasis.includes("person");
          const propIsRoom = propBasis.includes("room");
          const reqIsRoom = reqBasis.includes("room");
          if ((propIsPerson && reqIsRoom) || (propIsRoom && reqIsPerson)) {
            // Strict Rule: Do not treat a per-person price as equivalent to a per-room price
            continue;
          }
          if ((propIsPerson && reqIsPerson) || (propIsRoom && reqIsRoom)) {
            matchedFieldList.push("Pricing Basis");
            matchDescriptions.push(prop.saleType || "Per Person");
          }
        }
      }

      const sizeMatched =
        Boolean((prop.siteSize || prop.landSize) && req.siteSize) &&
        containsFuzzy(prop.siteSize || prop.landSize, req.siteSize);
      if (sizeMatched) {
        matchedFieldList.push("Size");
        matchDescriptions.push(`Size (${prop.siteSize || prop.landSize})`);
      }

      const facingMatched =
        Boolean(prop.facing && req.siteFacing) &&
        containsFuzzy(prop.facing, req.siteFacing);
      if (facingMatched) {
        matchedFieldList.push("Facing");
        matchDescriptions.push(`Facing (${prop.facing})`);
      }

      if (prop.acres && req.acres && Math.abs(prop.acres - req.acres) <= 1.0) {
        matchedFieldList.push("Acres");
        matchDescriptions.push(`Acres (~${prop.acres})`);
      }

      if (prop.hotelRooms && req.rooms && Math.abs(prop.hotelRooms - req.rooms) <= 5) {
        matchedFieldList.push("Rooms");
        matchDescriptions.push(`Rooms (~${prop.hotelRooms})`);
      }

      // Financial compatibility
      if (reqSpecs && typeof reqSpecs === "object") {
        if (isPg) {
          const expectedBudget = Number(reqSpecs.budget || reqSpecs.monthlyBudget || reqSpecs.expectedRent);
          const propertyRent = Number(prop.monthlyRent || prop.price);
          if (expectedBudget > 0 && propertyRent > 0) {
            if (propertyRent <= expectedBudget || Math.abs(propertyRent - expectedBudget) / expectedBudget <= 0.25) {
              matchedFieldList.push("Rental Budget");
              matchDescriptions.push("Budget Match");
            }
          }
          if (reqSpecs.furnishingStatus && prop.furnishingStatus) {
            if (containsFuzzy(prop.furnishingStatus, reqSpecs.furnishingStatus)) {
              matchedFieldList.push("Furnishing");
              matchDescriptions.push(`Furnishing (${prop.furnishingStatus})`);
            }
          }
          if (reqSpecs.tenantType) {
            matchedFieldList.push("Tenant Type");
            matchDescriptions.push(`Tenant (${reqSpecs.tenantType})`);
          }
        } else if (serviceLower === "renting") {
          const expectedRent = Number(reqSpecs.monthlyBudget || reqSpecs.budget || reqSpecs.expectedRent);
          const propertyRent = Number(prop.monthlyRent || prop.price);
          if (expectedRent > 0 && propertyRent > 0) {
            if (Math.abs(propertyRent - expectedRent) / expectedRent <= 0.25) {
              matchedFieldList.push("Rental Budget");
              matchDescriptions.push("Monthly Rent Match");
            }
          }
        } else if (serviceLower === "leasing") {
          const expectedLease = Number(reqSpecs.leaseAmount || reqSpecs.leaseBudget || reqSpecs.budget);
          const propertyLease = Number(prop.price || prop.monthlyRent);
          if (expectedLease > 0 && propertyLease > 0) {
            if (Math.abs(propertyLease - expectedLease) / expectedLease <= 0.25) {
              matchedFieldList.push("Lease Budget");
              matchDescriptions.push("Lease Amount Match");
            }
          }
        } else {
          const budget = Number(reqSpecs.budget || reqSpecs.maxBudget);
          const propPrice = Number(prop.price);
          if (budget > 0 && propPrice > 0) {
            if (Math.abs(propPrice - budget) / budget <= 0.25) {
              matchedFieldList.push("Budget");
              matchDescriptions.push("Price Match");
            }
          }
        }
      }

      const isCityAndLocationMatch = cityMatched && locationMatched;
      const parameterCountWithoutService = matchedFieldList.filter((f) => f !== "Service" && f !== "Rental Ad").length;
      const isQualifyingMatch = isCityAndLocationMatch || parameterCountWithoutService >= 2;

      if (isQualifyingMatch) {
        const matchReason = matchDescriptions.join(" • ");

        const existingMatch = await prisma.requirementMatch.findUnique({
          where: {
            requirementId_propertyId: {
              requirementId: req.id,
              propertyId: prop.id,
            },
          },
        });

        let isNew = false;
        if (!existingMatch) {
          isNew = true;
          await prisma.requirementMatch.create({
            data: {
              requirementId: req.id,
              propertyId: prop.id,
              matchedFields: matchedFieldList,
              matchReason,
              actionStatus: MatchActionStatus.WAITING_FOR_RESPONSE,
            },
          });

          if (req.status === "NEW") {
            await prisma.propertyRequirement.update({
              where: { id: req.id },
              data: { status: "MATCHED" },
            });
          }

          const emailResult = await sendAdminRequirementMetEmail({
            service: req.service,
            requirementCode: req.requirementCode,
            requirementId: req.id,
            seekerName: req.userName || "Seeker",
            seekerContact: req.contactNumber,
            propertyId: prop.id,
            propertyTitle: prop.title,
            ownerContact: prop.contactNumber || prop.owner?.phone || "N/A",
            matchedFields: matchedFieldList,
            matchReason,
          });

          await logAuditEvent({
            userId: prop.ownerId || "admin-system",
            userName: prop.owner?.name || prop.guestName || "Property Submitter",
            userRole: "SELLER",
            action: `${req.service.toUpperCase().replace(/[^A-Z0-9]/g, "_")}_REQUIREMENT_MET_ALERT`,
            serviceName: `${req.service} Matcher`,
            recordId: `${req.requirementCode} <-> ${prop.id}`,
            status: "SUCCESS",
            details: {
              service: req.service,
              requirementCode: req.requirementCode,
              seekerName: req.userName || "Seeker",
              seekerContact: req.contactNumber,
              propertyId: prop.id,
              propertyTitle: prop.title,
              ownerContact: prop.contactNumber || prop.owner?.phone,
              matchedParameters: matchedFieldList,
              matchReason,
              requirementDetailsLink: emailResult.requirementDetailsLink,
              sellerPropertyLink: emailResult.sellerPropertyLink,
              adminAlertSent: true,
            },
          });
        }

        matchesFound.push({
          requirementId: req.id,
          requirementCode: req.requirementCode,
          propertyId: prop.id,
          propertyTitle: prop.title,
          matchedFields: matchedFieldList,
          matchReason,
          isNewMatch: isNew,
        });
      }
    }

    return matchesFound;
  } catch (error) {
    console.error("[MatchingEngine] Error checking requirement against properties:", error);
    return [];
  }
}
