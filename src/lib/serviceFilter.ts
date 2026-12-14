export interface ServiceOption {
  id: string;
  slug: string;
  name: string;
  description?: string | null;
  isActive?: boolean;
  showOnHome?: boolean;
}

export type PropertyCategoryKey = "houses" | "lands" | "industrial" | "commercial";

export interface PropertyCategoryOption {
  key: PropertyCategoryKey;
  label: string;
  dbCategory: string;
  subtitle: string;
  subcategories: Array<{
    label: string;
    propertyType: string;
  }>;
}

export const PROPERTY_CATEGORIES: PropertyCategoryOption[] = [
  {
    key: "houses",
    label: "Houses",
    dbCategory: "House",
    subtitle: "Flats, Villas, Bungalows",
    subcategories: [
      { label: "Apartment Flat", propertyType: "APARTMENT" },
      { label: "Independent House", propertyType: "INDEPENDENT_HOUSE" },
      { label: "Bungalow", propertyType: "BUILDER_FLOOR" },
      { label: "Villa", propertyType: "VILLA" },
      { label: "Studio Apartment", propertyType: "STUDIO_APARTMENT" },
    ],
  },
  {
    key: "lands",
    label: "Lands",
    dbCategory: "Lands",
    subtitle: "Plots, Agro & Resort Sites",
    subcategories: [
      { label: "Developer Sites", propertyType: "DEVELOPER_SITE" },
      { label: "Plots", propertyType: "PLOT" },
      { label: "Agriculture Land", propertyType: "AGRICULTURE_LAND" },
      { label: "Resort", propertyType: "RESORT" },
    ],
  },
  {
    key: "industrial",
    label: "Industrial",
    dbCategory: "Industrial",
    subtitle: "Industrial Plots & Sheds",
    subcategories: [
      { label: "Industrial Site", propertyType: "INDUSTRIAL_SITE" },
      { label: "Industrial Building", propertyType: "INDUSTRIAL_BUILDING" },
    ],
  },
  {
    key: "commercial",
    label: "Commercial",
    dbCategory: "Commercial",
    subtitle: "Hotels, Shops & Complexes",
    subcategories: [
      { label: "Hotel", propertyType: "HOTEL" },
      { label: "Complex", propertyType: "COMMERCIAL_COMPLEX" },
      { label: "Shops", propertyType: "SHOP" },
      { label: "Land", propertyType: "COMMERCIAL_LAND" },
    ],
  },
];

export const DEFAULT_RE_SERVICES: ServiceOption[] = [
  { id: "buying", slug: "buying", name: "Buying", isActive: true, showOnHome: true },
  { id: "selling", slug: "selling", name: "Selling", isActive: true, showOnHome: true },
  { id: "renting", slug: "renting", name: "Renting", isActive: true, showOnHome: true },
  { id: "leasing", slug: "leasing", name: "Leasing", isActive: true, showOnHome: true },
  { id: "pg_sharing", slug: "pg_sharing", name: "PG/Sharing", isActive: true, showOnHome: true },
  { id: "maintenance", slug: "maintenance", name: "Maintenance", isActive: true, showOnHome: true },
  { id: "inspection", slug: "inspection", name: "Inspection", isActive: true, showOnHome: true },
  { id: "document_drafting", slug: "document_drafting", name: "Document Drafting", isActive: true, showOnHome: true },
  { id: "documentation", slug: "documentation", name: "Documentation", isActive: true, showOnHome: true },
  { id: "legal_reference", slug: "legal_reference", name: "Legal Reference", isActive: true, showOnHome: true },
];

export function normalizeServiceSlug(slug: string): string {
  const s = (slug || "").toLowerCase().trim().replace(/-/g, "_");
  if (s === "pg" || s === "pg/sharing" || s === "pg_sharing") return "pg_sharing";
  return s;
}

export interface FilterableProperty {
  title?: string | null;
  transactionType?: string | null;
  propertyType?: string | null;
  category?: string | null;
  subcategory?: string | null;
}

export function matchesServiceFilter(prop: FilterableProperty, serviceSlug: string): boolean {
  if (!serviceSlug || serviceSlug === "all") return true;
  const norm = normalizeServiceSlug(serviceSlug);
  const tx = (prop.transactionType || "").toUpperCase();
  const pt = (prop.propertyType || "").toUpperCase();
  const cat = (prop.category || "").toLowerCase();
  const sub = (prop.subcategory || "").toLowerCase();
  const title = (prop.title || "").toLowerCase();
  const combined = `${cat} ${sub} ${title}`;

  switch (norm) {
    case "buying":
    case "selling":
      return tx === "SALE";
    case "renting":
      return tx === "RENT";
    case "leasing":
      return tx === "LEASE";
    case "pg_sharing":
      return (
        ["PG", "CO_LIVING", "SHARED_ROOM"].includes(pt) ||
        combined.includes("pg") ||
        combined.includes("sharing") ||
        combined.includes("co-living") ||
        combined.includes("coliving")
      );
    case "maintenance":
      return combined.includes("maintenance") || combined.includes("repair");
    case "inspection":
      return combined.includes("inspection") || combined.includes("audit");
    case "document_drafting":
      return combined.includes("drafting") || combined.includes("agreement");
    case "documentation":
      return combined.includes("documentation") || combined.includes("registration") || combined.includes("khata");
    case "legal_reference":
      return combined.includes("legal") || combined.includes("title");
    default:
      return combined.includes(norm.replace(/_/g, " "));
  }
}

export function matchesCategoryFilter(prop: FilterableProperty, categoryKey: string): boolean {
  if (!categoryKey || categoryKey === "all") return true;
  const cat = (prop.category || "").toLowerCase();
  const pt = (prop.propertyType || "").toUpperCase();

  switch (categoryKey) {
    case "houses":
      return (
        cat === "house" ||
        cat === "houses" ||
        ["APARTMENT", "INDEPENDENT_HOUSE", "VILLA", "STUDIO_APARTMENT", "PENTHOUSE", "BUILDER_FLOOR", "FARM_HOUSE", "PG", "CO_LIVING", "SHARED_ROOM"].includes(pt)
      );
    case "lands":
      return (
        cat === "lands" ||
        cat === "land" ||
        ["PLOT", "RESIDENTIAL_PLOT", "AGRICULTURE_LAND", "DEVELOPER_SITE", "RESORT"].includes(pt)
      );
    case "industrial":
      return (
        cat === "industrial" ||
        ["INDUSTRIAL_PROPERTY", "INDUSTRIAL_SITE", "INDUSTRIAL_BUILDING", "WAREHOUSE"].includes(pt)
      );
    case "commercial":
      return (
        cat === "commercial" ||
        ["OFFICE_SPACE", "COWORKING_SPACE", "SHOP", "SHOWROOM", "COMMERCIAL_LAND", "HOTEL", "COMMERCIAL_COMPLEX"].includes(pt)
      );
    default:
      return true;
  }
}

export function matchesInquiryServiceFilter(
  textBlob: string,
  transactionType: string | null | undefined,
  propertyType: string | null | undefined,
  serviceSlug: string
): boolean {
  if (!serviceSlug || serviceSlug === "all") return true;
  const norm = normalizeServiceSlug(serviceSlug);
  const blob = (textBlob || "").toLowerCase();
  const tx = (transactionType || "").toUpperCase();
  const pt = (propertyType || "").toUpperCase();

  switch (norm) {
    case "buying":
      return blob.includes("buying") || blob.includes("buy") || blob.includes("purchase") || tx === "SALE";
    case "selling":
      return blob.includes("selling") || blob.includes("sell") || tx === "SALE";
    case "renting":
      return blob.includes("renting") || blob.includes("rent") || tx === "RENT";
    case "leasing":
      return blob.includes("leasing") || blob.includes("lease") || tx === "LEASE";
    case "pg_sharing":
      return (
        blob.includes("pg") ||
        blob.includes("sharing") ||
        blob.includes("co-living") ||
        ["PG", "CO_LIVING", "SHARED_ROOM"].includes(pt)
      );
    case "maintenance":
      return blob.includes("maintenance");
    case "inspection":
      return blob.includes("inspection");
    case "document_drafting":
      return blob.includes("document drafting") || blob.includes("drafting");
    case "documentation":
      return blob.includes("documentation");
    case "legal_reference":
      return blob.includes("legal reference") || blob.includes("legal");
    default:
      return blob.includes(norm.replace(/_/g, " "));
  }
}

export function getTransactionTypeForService(serviceSlug: string): "SALE" | "RENT" | "LEASE" {
  const norm = normalizeServiceSlug(serviceSlug);
  if (norm === "leasing") return "LEASE";
  if (norm === "renting" || norm === "pg_sharing") return "RENT";
  return "SALE";
}
