import { prisma } from "@/lib/prisma";
import { logAuditEvent } from "@/lib/audit";

export type PageType = "Home Page" | "RE-Service" | "Static Page" | "Public Section";

export interface ComingSoonConfig {
  id: string;
  pageKey: string;
  pageName: string;
  pageType: PageType;
  isComingSoon: boolean; // Saved status (ON/OFF)
  remarks?: string | null;
  updatedAt: string;
  updatedBy: string;
  updatedByName?: string;
  route: string;
}

export interface EvaluatedComingSoonItem extends ComingSoonConfig {
  effectiveStatus: boolean; // Computed effective status (true = Coming Soon, false = Available)
  isOverriddenByHome: boolean; // True if Home Page global Coming Soon forced this page ON
}

const SETTING_KEY_ALL = "coming_soon_configs_matrix";

export const DEFAULT_COMING_SOON_PAGES: ComingSoonConfig[] = [
  {
    id: "cs-home",
    pageKey: "home",
    pageName: "Home Page",
    pageType: "Home Page",
    isComingSoon: false,
    remarks: "Main landing page and global override controller.",
    updatedAt: new Date().toISOString(),
    updatedBy: "SYSTEM",
    updatedByName: "System Initializer",
    route: "/",
  },
  {
    id: "cs-buying",
    pageKey: "buying",
    pageName: "Buying",
    pageType: "RE-Service",
    isComingSoon: false,
    remarks: "Residential, commercial, and land buyer requirements and search.",
    updatedAt: new Date().toISOString(),
    updatedBy: "SYSTEM",
    updatedByName: "System Initializer",
    route: "/services/buying",
  },
  {
    id: "cs-selling",
    pageKey: "selling",
    pageName: "Selling",
    pageType: "RE-Service",
    isComingSoon: false,
    remarks: "Property advertisement listings and seller submission workflow.",
    updatedAt: new Date().toISOString(),
    updatedBy: "SYSTEM",
    updatedByName: "System Initializer",
    route: "/services/selling",
  },
  {
    id: "cs-renting",
    pageKey: "renting",
    pageName: "Renting",
    pageType: "RE-Service",
    isComingSoon: false,
    remarks: "Rental advertisements and rental requirement matching desk.",
    updatedAt: new Date().toISOString(),
    updatedBy: "SYSTEM",
    updatedByName: "System Initializer",
    route: "/services/renting",
  },
  {
    id: "cs-leasing",
    pageKey: "leasing",
    pageName: "Leasing",
    pageType: "RE-Service",
    isComingSoon: false,
    remarks: "Commercial, industrial, and long-term lease properties desk.",
    updatedAt: new Date().toISOString(),
    updatedBy: "SYSTEM",
    updatedByName: "System Initializer",
    route: "/services/leasing",
  },
  {
    id: "cs-pg-sharing",
    pageKey: "pg-sharing",
    pageName: "PG / Sharing",
    pageType: "RE-Service",
    isComingSoon: false,
    remarks: "Co-living rooms, paying guest accommodations, and seeker desk.",
    updatedAt: new Date().toISOString(),
    updatedBy: "SYSTEM",
    updatedByName: "System Initializer",
    route: "/services/pg-sharing",
  },
  {
    id: "cs-maintenance",
    pageKey: "maintenance",
    pageName: "Maintenance",
    pageType: "RE-Service",
    isComingSoon: false,
    remarks: "Property maintenance, renovation, repair, and cleaning services.",
    updatedAt: new Date().toISOString(),
    updatedBy: "SYSTEM",
    updatedByName: "System Initializer",
    route: "/services/maintenance",
  },
  {
    id: "cs-inspection",
    pageKey: "inspection",
    pageName: "Inspection",
    pageType: "RE-Service",
    isComingSoon: false,
    remarks: "Structural, electrical, plumbing, and safety audit inspections.",
    updatedAt: new Date().toISOString(),
    updatedBy: "SYSTEM",
    updatedByName: "System Initializer",
    route: "/services/inspection",
  },
  {
    id: "cs-document-drafting",
    pageKey: "document-drafting",
    pageName: "Document Drafting",
    pageType: "RE-Service",
    isComingSoon: false,
    remarks: "Drafting sale agreements, lease deeds, MoU, and affidavits.",
    updatedAt: new Date().toISOString(),
    updatedBy: "SYSTEM",
    updatedByName: "System Initializer",
    route: "/services/document-drafting",
  },
  {
    id: "cs-documentation",
    pageKey: "documentation",
    pageName: "Documentation",
    pageType: "RE-Service",
    isComingSoon: false,
    remarks: "Registration assistance, stamp duty, khata, and revenue papers.",
    updatedAt: new Date().toISOString(),
    updatedBy: "SYSTEM",
    updatedByName: "System Initializer",
    route: "/services/documentation",
  },
  {
    id: "cs-legal-reference",
    pageKey: "legal-reference",
    pageName: "Legal Reference",
    pageType: "RE-Service",
    isComingSoon: false,
    remarks: "Legal verification, title search reports, and dispute counsel.",
    updatedAt: new Date().toISOString(),
    updatedBy: "SYSTEM",
    updatedByName: "System Initializer",
    route: "/services/legal-reference",
  },
  {
    id: "cs-contact",
    pageKey: "contact",
    pageName: "Contact",
    pageType: "Static Page",
    isComingSoon: false,
    remarks: "Support, lead form, office address, and contact numbers.",
    updatedAt: new Date().toISOString(),
    updatedBy: "SYSTEM",
    updatedByName: "System Initializer",
    route: "/contact",
  },
  {
    id: "cs-about-us",
    pageKey: "about-us",
    pageName: "About Us",
    pageType: "Static Page",
    isComingSoon: false,
    remarks: "Company story, leadership, corporate ethos, and vision.",
    updatedAt: new Date().toISOString(),
    updatedBy: "SYSTEM",
    updatedByName: "System Initializer",
    route: "/about",
  },
  {
    id: "cs-properties",
    pageKey: "properties",
    pageName: "Properties Marketplace",
    pageType: "Public Section",
    isComingSoon: false,
    remarks: "Public property catalog, search filters, and detail cards.",
    updatedAt: new Date().toISOString(),
    updatedBy: "SYSTEM",
    updatedByName: "System Initializer",
    route: "/properties",
  },
];

/**
 * Normalizes different alias representations of a page or service key
 */
export function normalizePageKey(key: string): string {
  const clean = String(key || "").trim().toLowerCase();
  if (clean === "about" || clean === "about-us" || clean === "about_us") return "about-us";
  if (clean === "contact" || clean === "contact-us" || clean === "contact_us") return "contact";
  if (clean === "pg" || clean === "pg_sharing" || clean === "pg-sharing" || clean === "pg/sharing") return "pg-sharing";
  if (clean === "document_drafting" || clean === "document-drafting") return "document-drafting";
  if (clean === "legal_reference" || clean === "legal-reference") return "legal-reference";
  if (clean === "home" || clean === "" || clean === "/") return "home";
  return clean;
}

/**
 * Initializes the Postgres table if not already present
 */
let isTableInitialized = false;
async function ensureDatabaseTable() {
  if (isTableInitialized) return;
  try {
    await prisma.$executeRawUnsafe(`
      CREATE TABLE IF NOT EXISTS "coming_soon_settings" (
        "id" TEXT PRIMARY KEY,
        "page_key" TEXT UNIQUE NOT NULL,
        "page_name" TEXT NOT NULL,
        "page_type" TEXT NOT NULL,
        "is_coming_soon" BOOLEAN NOT NULL DEFAULT FALSE,
        "remarks" TEXT,
        "route" TEXT NOT NULL,
        "updated_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
        "updated_by" TEXT,
        "updated_by_name" TEXT
      );
    `);
    isTableInitialized = true;
  } catch (err) {
    // If table creation fails, SystemSetting will serve as reliable fallback
    console.warn("[ComingSoon] Table init notice:", err);
  }
}

/**
 * Loads all saved Coming Soon page configurations from the database.
 * Merges with DEFAULT_COMING_SOON_PAGES to ensure complete coverage.
 */
export async function getSavedComingSoonConfigs(): Promise<ComingSoonConfig[]> {
  try {
    await ensureDatabaseTable();

    // 1. First attempt to load from dedicated table
    try {
      const rows: any[] = await prisma.$queryRawUnsafe(`
        SELECT 
          "id", "page_key" as "pageKey", "page_name" as "pageName", 
          "page_type" as "pageType", "is_coming_soon" as "isComingSoon", 
          "remarks", "route", "updated_at" as "updatedAt", 
          "updated_by" as "updatedBy", "updated_by_name" as "updatedByName"
        FROM "coming_soon_settings"
      `);

      if (rows && rows.length > 0) {
        const rowMap = new Map<string, ComingSoonConfig>();
        for (const r of rows) {
          rowMap.set(r.pageKey, {
            id: r.id,
            pageKey: r.pageKey,
            pageName: r.pageName,
            pageType: r.pageType as PageType,
            isComingSoon: Boolean(r.isComingSoon),
            remarks: r.remarks,
            route: r.route || `/${r.pageKey}`,
            updatedAt: r.updatedAt ? new Date(r.updatedAt).toISOString() : new Date().toISOString(),
            updatedBy: r.updatedBy || "ADMIN",
            updatedByName: r.updatedByName || "Administrator",
          });
        }

        // Return defaults populated with saved records
        return DEFAULT_COMING_SOON_PAGES.map((def) => {
          const saved = rowMap.get(def.pageKey);
          return saved || def;
        });
      }
    } catch (rawErr) {
      // Fall through to SystemSetting store
    }

    // 2. Fallback: Load from SystemSetting
    const stored = await prisma.systemSetting.findUnique({
      where: { key: SETTING_KEY_ALL },
    });

    if (stored?.value) {
      try {
        const parsed: ComingSoonConfig[] = JSON.parse(stored.value);
        const parsedMap = new Map<string, ComingSoonConfig>();
        for (const item of parsed) {
          parsedMap.set(item.pageKey, item);
        }

        return DEFAULT_COMING_SOON_PAGES.map((def) => {
          const found = parsedMap.get(def.pageKey);
          return found ? { ...def, ...found } : def;
        });
      } catch (parseErr) {
        console.warn("[ComingSoon] Failed to parse JSON matrix:", parseErr);
      }
    }

    // 3. Fallback to defaults and seed initial state
    await saveComingSoonConfigsToStorage(DEFAULT_COMING_SOON_PAGES);
    return DEFAULT_COMING_SOON_PAGES;
  } catch (err) {
    console.error("[ComingSoon] Error loading configs:", err);
    return DEFAULT_COMING_SOON_PAGES;
  }
}

/**
 * Persists the entire configs array to both the database table and SystemSetting store
 */
async function saveComingSoonConfigsToStorage(configs: ComingSoonConfig[]) {
  try {
    // 1. Save to SystemSetting JSON cache
    await prisma.systemSetting.upsert({
      where: { key: SETTING_KEY_ALL },
      update: { value: JSON.stringify(configs) },
      create: { key: SETTING_KEY_ALL, value: JSON.stringify(configs) },
    });

    // 2. Persist to Postgres table
    await ensureDatabaseTable();
    for (const c of configs) {
      try {
        await prisma.$executeRawUnsafe(
          `
          INSERT INTO "coming_soon_settings" 
            ("id", "page_key", "page_name", "page_type", "is_coming_soon", "remarks", "route", "updated_at", "updated_by", "updated_by_name")
          VALUES 
            ($1, $2, $3, $4, $5, $6, $7, NOW(), $8, $9)
          ON CONFLICT ("page_key") DO UPDATE SET
            "is_coming_soon" = EXCLUDED."is_coming_soon",
            "remarks" = EXCLUDED."remarks",
            "page_name" = EXCLUDED."page_name",
            "page_type" = EXCLUDED."page_type",
            "route" = EXCLUDED."route",
            "updated_at" = NOW(),
            "updated_by" = EXCLUDED."updated_by",
            "updated_by_name" = EXCLUDED."updated_by_name"
        `,
          c.id,
          c.pageKey,
          c.pageName,
          c.pageType,
          c.isComingSoon,
          c.remarks || null,
          c.route,
          c.updatedBy || "ADMIN",
          c.updatedByName || "Administrator"
        );
      } catch (rowErr) {
        // Continue saving other rows
      }
    }
  } catch (err) {
    console.error("[ComingSoon] Error saving configs to storage:", err);
  }
}

/**
 * Pure Rule Evaluation Engine (Section 7 of Master Prompt)
 * 
 * Rules:
 * Rule A (Home Page): Follows its own saved toggle.
 * Rule B (Contact & About Us Exceptions):
 *   - ONLY Contact and About Us can override the global Home Page Coming Soon setting.
 *   - When Home Page is ON:
 *       - Contact is Available IF Contact toggle is OFF.
 *       - Contact is Coming Soon IF Contact toggle is ON.
 *       - About Us is Available IF About Us toggle is OFF.
 *       - About Us is Coming Soon IF About Us toggle is ON.
 *   - When Home Page is OFF:
 *       - Contact and About Us follow their own individual toggle.
 *   - Therefore, Contact effective status === savedStatus['contact'],
 *     and About Us effective status === savedStatus['about-us'].
 * Rule C (RE-Services & Other Covered Pages):
 *   - When Home Page is ON, all covered pages display Coming Soon (Global Override).
 * Rule D (Individual Service Setting):
 *   - When Home Page is OFF, each service follows its own individual saved toggle.
 */
export function evaluateComingSoonMatrix(configs: ComingSoonConfig[]): EvaluatedComingSoonItem[] {
  const savedMap: Record<string, boolean> = {};
  for (const c of configs) {
    savedMap[c.pageKey] = Boolean(c.isComingSoon);
  }

  const isHomeOn = savedMap["home"] === true;

  return configs.map((c) => {
    let effective = false;
    let isOverridden = false;

    if (c.pageKey === "home") {
      effective = isHomeOn;
    } else if (c.pageKey === "contact" || c.pageKey === "about-us") {
      // Special Overrides: Contact and About Us are exempt from Home Page override
      effective = Boolean(c.isComingSoon);
    } else {
      // RE-Services and other covered pages
      if (isHomeOn) {
        effective = true;
        // Overridden by Home Page if its own saved toggle was OFF
        if (!c.isComingSoon) {
          isOverridden = true;
        }
      } else {
        effective = Boolean(c.isComingSoon);
      }
    }

    return {
      ...c,
      effectiveStatus: effective,
      isOverriddenByHome: isOverridden,
    };
  });
}

/**
 * Returns all evaluated Coming Soon records (Saved Status + Effective Status)
 */
export async function getAllEvaluatedComingSoon(): Promise<EvaluatedComingSoonItem[]> {
  const saved = await getSavedComingSoonConfigs();
  return evaluateComingSoonMatrix(saved);
}

/**
 * Evaluates the effective Coming Soon status for a specific page key.
 * Used by individual page components to decide whether to render Coming Soon.
 */
export async function getEffectiveComingSoonStatus(pageKey: string): Promise<{
  effectiveStatus: boolean;
  savedStatus: boolean;
  pageName: string;
  pageType: PageType;
  isHomeOverride: boolean;
  remarks?: string | null;
}> {
  const normalizedKey = normalizePageKey(pageKey);
  const evaluated = await getAllEvaluatedComingSoon();
  const found = evaluated.find((e) => e.pageKey === normalizedKey);
  const homeItem = evaluated.find((e) => e.pageKey === "home");

  if (!found) {
    // Unknown page: If Home Page is ON, all public pages are covered by default
    const isHomeOn = homeItem?.isComingSoon === true;
    return {
      effectiveStatus: isHomeOn,
      savedStatus: false,
      pageName: pageKey,
      pageType: "Public Section",
      isHomeOverride: isHomeOn,
    };
  }

  return {
    effectiveStatus: found.effectiveStatus,
    savedStatus: found.isComingSoon,
    pageName: found.pageName,
    pageType: found.pageType,
    isHomeOverride: found.isOverriddenByHome,
    remarks: found.remarks,
  };
}

/**
 * Updates the Coming Soon toggle and optional remarks for a page.
 * Enforces audit logging and recalculates effective status.
 */
export async function updateComingSoonPageStatus(params: {
  pageKey: string;
  isComingSoon: boolean;
  remarks?: string | null;
  user: { id: string; name: string; role: string; email?: string };
  req?: Request;
}): Promise<{
  success: boolean;
  updatedItem: EvaluatedComingSoonItem;
  allEvaluated: EvaluatedComingSoonItem[];
}> {
  const { pageKey, isComingSoon, remarks, user, req } = params;
  const normalizedKey = normalizePageKey(pageKey);

  const configs = await getSavedComingSoonConfigs();
  const targetIndex = configs.findIndex((c) => c.pageKey === normalizedKey);

  if (targetIndex === -1) {
    throw new Error(`Page identifier "${pageKey}" not found in Coming Soon management.`);
  }

  const prev = configs[targetIndex];
  const prevStatus = prev.isComingSoon;

  const updatedConfig: ComingSoonConfig = {
    ...prev,
    isComingSoon,
    remarks: remarks !== undefined ? remarks : prev.remarks,
    updatedAt: new Date().toISOString(),
    updatedBy: user.id || "ADMIN",
    updatedByName: user.name || user.email || "Administrator",
  };

  configs[targetIndex] = updatedConfig;
  await saveComingSoonConfigsToStorage(configs);

  // Record audit log
  await logAuditEvent({
    userId: user.id,
    userName: user.name || user.email || "Administrator",
    userRole: user.role,
    action: "COMING_SOON_TOGGLE",
    serviceName: `Coming Soon: ${prev.pageName}`,
    recordId: prev.id,
    status: "SUCCESS",
    details: {
      pageKey: prev.pageKey,
      pageName: prev.pageName,
      pageType: prev.pageType,
      previousStatus: prevStatus ? "ON" : "OFF",
      newStatus: isComingSoon ? "ON" : "OFF",
      remarks: remarks !== undefined ? remarks : prev.remarks,
      timestamp: new Date().toISOString(),
    },
    req,
  });

  const allEvaluated = evaluateComingSoonMatrix(configs);
  const updatedItem = allEvaluated.find((e) => e.pageKey === normalizedKey)!;

  return {
    success: true,
    updatedItem,
    allEvaluated,
  };
}
