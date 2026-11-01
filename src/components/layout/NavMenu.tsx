"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { 
  ChevronDown, ChevronRight, Sparkles, ArrowRight, Building2, Building,
  UserCheck, Home, Briefcase, MapPin, Wrench, ShieldCheck, 
  FileText, Scale, CheckCircle2, Search, Clock, AlertTriangle,
  BadgeCheck, Key, Users
} from "lucide-react";
import { usePathname } from "next/navigation";

export const SHARED_CATEGORIES = [
  {
    name: "Houses",
    categoryParam: "homes",
    types: [
      { name: "Residential Flat", subcategory: "Apartment Flat", typeParam: "APARTMENT", hasBhk: true },
      { name: "Independent Residential Flat", subcategory: "Independent House", typeParam: "INDEPENDENT_HOUSE", hasBhk: true },
      { name: "Bungalow", subcategory: "Bungalow", typeParam: "INDEPENDENT_HOUSE", hasBhk: true },
      { name: "Villas", subcategory: "Villa", typeParam: "VILLA", hasBhk: true },
      { name: "Studio Apartment", subcategory: "Studio Apartment", typeParam: "STUDIO_APARTMENT", hasBhk: false },
    ]
  },
  {
    name: "Lands",
    categoryParam: "land",
    types: [
      { name: "Developer Sites", subcategory: "Developer Sites", typeParam: "DEVELOPER_SITE", hasBhk: false },
      { name: "Plots", subcategory: "Plots", typeParam: "PLOT", hasBhk: false },
      { name: "Agriculture Land", subcategory: "Agriculture Land", typeParam: "AGRICULTURE_LAND", hasBhk: false },
      { name: "Resort", subcategory: "Resort", typeParam: "RESORT", hasBhk: false },
    ]
  },
  {
    name: "Industrial",
    categoryParam: "industry",
    types: [
      { name: "Industrial Site", subcategory: "Industrial Site", typeParam: "INDUSTRIAL_SITE", hasBhk: false },
      { name: "Industrial Building", subcategory: "Industrial Building", typeParam: "INDUSTRIAL_BUILDING", hasBhk: false },
    ]
  },
  {
    name: "Commercial",
    categoryParam: "commercial",
    types: [
      { name: "Hotel", subcategory: "Hotel", typeParam: "HOTEL", hasBhk: false },
      { name: "Complex", subcategory: "Complex", typeParam: "COMMERCIAL_COMPLEX", hasBhk: false },
      { name: "Shops", subcategory: "Shops", typeParam: "SHOP", hasBhk: false },
      { name: "Land", subcategory: "Land", typeParam: "COMMERCIAL_LAND", hasBhk: false },
    ]
  }
];

export const SELLING_CATEGORIES = [
  {
    name: "House",
    categoryParam: "house",
    types: [
      { name: "Apartment Flat", subcategory: "Apartment Flat", hasBhk: true },
      { name: "Independent House", subcategory: "Independent House", hasBhk: true },
      { name: "Bungalow", subcategory: "Bungalow", hasBhk: true },
      { name: "Villa", subcategory: "Villa", hasBhk: true },
      { name: "Studio Apartment", subcategory: "Studio Apartment", hasBhk: false },
    ]
  },
  {
    name: "Lands",
    categoryParam: "lands",
    types: [
      { name: "Developer Sites", subcategory: "Developer Sites", hasBhk: false },
      { name: "Plots", subcategory: "Plots", hasBhk: false },
      { name: "Agriculture Land", subcategory: "Agriculture Land", hasBhk: false },
      { name: "Resort", subcategory: "Resort", hasBhk: false },
    ]
  },
  {
    name: "Industrial",
    categoryParam: "industrial",
    types: [
      { name: "Industrial Site", subcategory: "Industrial Site", hasBhk: false },
      { name: "Industrial Building", subcategory: "Industrial Building", hasBhk: false },
    ]
  },
  {
    name: "Commercial",
    categoryParam: "commercial",
    types: [
      { name: "Hotel", subcategory: "Hotel", hasBhk: false },
      { name: "Complex", subcategory: "Complex", hasBhk: false },
      { name: "Shops", subcategory: "Shops", hasBhk: false },
      { name: "Land", subcategory: "Land", hasBhk: false },
    ]
  }
];

export const RENTING_LEASING_NAV_CATEGORIES = [
  {
    name: "House",
    categoryParam: "house",
    types: [
      { name: "Apartment Flat", subcategory: "Apartment Flat", hasBhk: true },
      { name: "Independent House", subcategory: "Independent House", hasBhk: true },
      { name: "Bungalow", subcategory: "Bungalow", hasBhk: true },
      { name: "Villa", subcategory: "Villa", hasBhk: true },
      { name: "Studio Apartment", subcategory: "Studio Apartment", hasBhk: false },
    ]
  },
  {
    name: "Lands",
    categoryParam: "lands",
    types: [
      { name: "Plots", subcategory: "Plots", hasBhk: false },
      { name: "Agriculture Land", subcategory: "Agriculture Land", hasBhk: false },
      { name: "Resort", subcategory: "Resort", hasBhk: false },
    ]
  },
  {
    name: "Industrial",
    categoryParam: "industrial",
    types: [
      { name: "Industrial Site", subcategory: "Industrial Site", hasBhk: false },
      { name: "Industrial Building", subcategory: "Industrial Building", hasBhk: false },
    ]
  },
  {
    name: "Commercial",
    categoryParam: "commercial",
    types: [
      { name: "Hotel", subcategory: "Hotel", hasBhk: false },
      { name: "Complex", subcategory: "Complex", hasBhk: false },
      { name: "Shops", subcategory: "Shops", hasBhk: false },
      { name: "Land", subcategory: "Land", hasBhk: false },
    ]
  }
];

export const PG_SHARING_NAV_CATEGORIES = [
  {
    name: "House",
    categoryParam: "house",
    types: [
      { name: "Apartment Flat", subcategory: "Apartment Flat", hasBhk: true },
      { name: "Independent House", subcategory: "Independent House", hasBhk: true },
      { name: "Bungalow", subcategory: "Bungalow", hasBhk: true },
      { name: "Villa", subcategory: "Villa", hasBhk: true },
      { name: "Studio Apartment", subcategory: "Studio Apartment", hasBhk: false },
    ]
  }
];

export interface ReServiceItem {
  id?: string;
  slug: string;
  name: string;
  description?: string | null;
  displayOrder?: number;
  icon?: string | null;
  isActive?: boolean;
  showOnHome?: boolean;
}

const DEFAULT_SERVICES: ReServiceItem[] = [
  { slug: "buying", name: "Buying", displayOrder: 1, description: "Find, verify, and purchase residential, commercial, industrial, or land properties." },
  { slug: "selling", name: "Selling", displayOrder: 2, description: "List and sell your property with verified buyers and legal assistance." },
  { slug: "renting", name: "Renting", displayOrder: 3, description: "Explore verified rental homes, apartments, and commercial workspaces." },
  { slug: "leasing", name: "Leasing", displayOrder: 4, description: "Long-term corporate leases for office, retail, and industrial facilities." },
  { slug: "pg_sharing", name: "PG / Sharing", displayOrder: 5, description: "Co-living spaces, paying guest rooms, and shared accommodations for students and professionals." },
  { slug: "maintenance", name: "Maintenance", displayOrder: 6, description: "Complete home repair, painting, deep cleaning, electrical, and plumbing solutions." },
  { slug: "inspection", name: "Inspection", displayOrder: 7, description: "Thorough physical, structural, and legal compliance property audits." },
  { slug: "document_drafting", name: "Document Drafting", displayOrder: 8, description: "Professional drafting of sale deeds, rental agreements, and MoU agreements." },
  { slug: "documentation", name: "Documentation", displayOrder: 9, description: "End-to-end registration, stamp duty facilitation, and khata transfers." },
  { slug: "legal_reference", name: "Legal Reference", displayOrder: 10, description: "Consultation with certified real estate advocates and title verification." },
];

const SERVICE_ICONS: Record<string, React.ElementType> = {
  buying: Home,
  selling: BadgeCheck,
  renting: Key,
  leasing: Building,
  pg_sharing: Users,
  "pg-sharing": Users,
  pg: Users,
  maintenance: Wrench,
  inspection: ShieldCheck,
  document_drafting: FileText,
  "document-drafting": FileText,
  documentation: CheckCircle2,
  legal_reference: Scale,
  "legal-reference": Scale,
};

const CategoryList = ({ categories }: { categories: any[] }) => {
  return (
    <div className="space-y-5">
      {categories.map((cat, idx) => (
        <div key={idx} className="space-y-2">
          <h4 className="font-bold text-slate-800 flex items-center gap-1.5 border-b border-[#E5C992]/60 pb-1 text-xs">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C5A880]"></span>
            <span>{cat.name}</span>
          </h4>
          <ul className="space-y-2 pl-2">
            {cat.types.map((type: any, tIdx: number) => {
              const subVal = type.subcategory || type.name;
              const workflowHref = `/services/buying?category=${encodeURIComponent(cat.name.toLowerCase())}&subcategory=${encodeURIComponent(subVal)}`;
              return (
                <li key={tIdx} className="text-slate-600 text-xs">
                  <div>
                    <Link href={workflowHref} className="hover:text-accent transition font-medium">
                      {type.name}
                    </Link>
                  </div>
                  {type.hasBhk && (
                    <div className="flex flex-wrap gap-1 mt-1">
                      {[1, 2, 3, 4].map((bhk) => (
                        <Link 
                          key={bhk} 
                          href={`/services/buying?category=houses&subcategory=${encodeURIComponent(subVal)}&bhk=${bhk}`} 
                          className="text-[10px] bg-slate-50 hover:bg-accent/10 border border-slate-200 hover:border-accent/40 px-2 py-0.5 rounded text-slate-500 hover:text-accent transition font-medium"
                        >
                          {bhk}BHK{bhk === 4 ? '+' : ''}
                        </Link>
                      ))}
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </div>
  );
};

const SellingCategoryList = ({ categories }: { categories: any[] }) => {
  return (
    <div className="space-y-5">
      {categories.map((cat, idx) => (
        <div key={idx} className="space-y-2">
          <h4 className="font-bold text-slate-800 flex items-center gap-1.5 border-b border-[#E5C992]/60 pb-1 text-xs">
            <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]"></span>
            <span>{cat.name}</span>
          </h4>
          <ul className="space-y-2 pl-2">
            {cat.types.map((type: any, tIdx: number) => {
              const subVal = type.subcategory || type.name;
              const workflowHref = `/services/selling?category=${encodeURIComponent(cat.categoryParam)}&subcategory=${encodeURIComponent(subVal)}`;
              return (
                <li key={tIdx} className="text-slate-600 text-xs">
                  <div>
                    <Link href={workflowHref} className="hover:text-accent transition font-medium">
                      {type.name}
                    </Link>
                  </div>
                  {type.hasBhk && (
                    <div className="flex flex-wrap gap-1 mt-1">
                      {[1, 2, 3].map((bhk) => (
                        <Link 
                          key={bhk} 
                          href={`/services/selling?category=house&subcategory=${encodeURIComponent(subVal)}&bhk=${bhk}`} 
                          className="text-[10px] bg-slate-50 hover:bg-accent/10 border border-slate-200 hover:border-accent/40 px-2 py-0.5 rounded text-slate-500 hover:text-accent transition font-medium"
                        >
                          {bhk} BHK
                        </Link>
                      ))}
                      <Link 
                        href={`/services/selling?category=house&subcategory=${encodeURIComponent(subVal)}&bhk=custom`} 
                        className="text-[10px] bg-slate-50 hover:bg-accent/10 border border-slate-200 hover:border-accent/40 px-2 py-0.5 rounded text-slate-500 hover:text-accent transition font-medium"
                      >
                        Custom BHK
                      </Link>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </div>
  );
};

const RentingLeasingCategoryList = ({ categories, serviceSlug }: { categories: any[]; serviceSlug: "renting" | "leasing" }) => {
  return (
    <div className="space-y-5">
      {categories.map((cat, idx) => (
        <div key={idx} className="space-y-2">
          <h4 className="font-bold text-slate-800 flex items-center gap-1.5 border-b border-[#E5C992]/60 pb-1 text-xs">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C5A880]"></span>
            <span>{cat.name}</span>
          </h4>
          <ul className="space-y-2 pl-2">
            {cat.types.map((type: any, tIdx: number) => {
              const subVal = type.subcategory || type.name;
              const workflowHref = `/services/${serviceSlug}?mode=ad-posting&category=${encodeURIComponent(cat.categoryParam)}&subcategory=${encodeURIComponent(subVal)}`;
              return (
                <li key={tIdx} className="text-slate-600 text-xs">
                  <div>
                    <Link href={workflowHref} className="hover:text-accent transition font-medium">
                      {type.name}
                    </Link>
                  </div>
                  {type.hasBhk && (
                    <div className="flex flex-wrap gap-1 mt-1">
                      {[1, 2, 3].map((bhk) => (
                        <Link 
                          key={bhk} 
                          href={`/services/${serviceSlug}?mode=ad-posting&category=house&subcategory=${encodeURIComponent(subVal)}&bhk=${bhk}`} 
                          className="text-[10px] bg-slate-50 hover:bg-accent/10 border border-slate-200 hover:border-accent/40 px-2 py-0.5 rounded text-slate-500 hover:text-accent transition font-medium"
                        >
                          {bhk} BHK
                        </Link>
                      ))}
                      <Link 
                        href={`/services/${serviceSlug}?mode=ad-posting&category=house&subcategory=${encodeURIComponent(subVal)}&bhk=custom`} 
                        className="text-[10px] bg-slate-50 hover:bg-accent/10 border border-slate-200 hover:border-accent/40 px-2 py-0.5 rounded text-slate-500 hover:text-accent transition font-medium"
                      >
                        Custom BHK
                      </Link>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </div>
  );
};

const PGSharingCategoryList = ({ categories }: { categories: any[] }) => {
  return (
    <div className="space-y-5">
      {categories.map((cat, idx) => (
        <div key={idx} className="space-y-2">
          <h4 className="font-bold text-slate-800 flex items-center gap-1.5 border-b border-[#E5C992]/60 pb-1 text-xs">
            <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]"></span>
            <span>{cat.name} Subcategories</span>
          </h4>
          <ul className="space-y-2 pl-2">
            {cat.types.map((type: any, tIdx: number) => {
              const subVal = type.subcategory || type.name;
              const workflowHref = `/services/pg-sharing?subcategory=${encodeURIComponent(subVal)}`;
              return (
                <li key={tIdx} className="text-slate-600 text-xs">
                  <div>
                    <Link href={workflowHref} className="hover:text-accent transition font-medium">
                      {type.name}
                    </Link>
                  </div>
                  {type.hasBhk && (
                    <div className="flex flex-wrap gap-1 mt-1">
                      {[1, 2, 3].map((bhk) => (
                        <Link 
                          key={bhk} 
                          href={`/services/pg-sharing?subcategory=${encodeURIComponent(subVal)}&bhk=${bhk}`} 
                          className="text-[10px] bg-slate-50 hover:bg-accent/10 border border-slate-200 hover:border-accent/40 px-2 py-0.5 rounded text-slate-500 hover:text-accent transition font-medium"
                        >
                          {bhk} BHK
                        </Link>
                      ))}
                      <Link 
                        href={`/services/pg-sharing?subcategory=${encodeURIComponent(subVal)}&bhk=custom`} 
                        className="text-[10px] bg-slate-50 hover:bg-accent/10 border border-slate-200 hover:border-accent/40 px-2 py-0.5 rounded text-slate-500 hover:text-accent transition font-medium"
                      >
                        Custom BHK
                      </Link>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </div>
  );
};

export default function NavMenu({ isRestrictedMode: propRestrictedMode }: { isRestrictedMode?: boolean } = {}) {
  const [services, setServices] = useState<ReServiceItem[]>(DEFAULT_SERVICES);
  const [comingSoonStatuses, setComingSoonStatuses] = useState<Record<string, { effective: boolean; isOverriddenByHome: boolean }>>({});
  const [homeOverrideActive, setHomeOverrideActive] = useState<boolean>(propRestrictedMode || false);
  const pathname = usePathname();

  useEffect(() => {
    if (propRestrictedMode !== undefined) {
      setHomeOverrideActive(propRestrictedMode);
    }
  }, [propRestrictedMode]);

  useEffect(() => {
    async function fetchServices() {
      try {
        const res = await fetch("/api/services");
        if (res.ok) {
          const data = await res.json();
          if (data.services && data.services.length > 0) {
            setServices(data.services);
          }
        }
      } catch (err) {
        console.error("Failed to fetch RE-Services for navbar:", err);
      }
    }

    async function fetchComingSoon() {
      try {
        const res = await fetch("/api/coming-soon/status", { cache: "no-store" });
        if (res.ok) {
          const data = await res.json();
          setHomeOverrideActive(Boolean(data.homeOverrideActive));
          if (data.statuses) {
            setComingSoonStatuses(data.statuses);
          }
        }
      } catch (err) {
        console.error("Failed to fetch Coming Soon statuses:", err);
      }
    }

    fetchServices();
    fetchComingSoon();

    const onFocus = () => fetchComingSoon();
    window.addEventListener("focus", onFocus);
    return () => window.removeEventListener("focus", onFocus);
  }, []);

  const getComingSoonStatusForSlug = (slug: string) => {
    let key = slug.toLowerCase().replace(/_/g, "-");
    if (key === "pg") key = "pg-sharing";
    return comingSoonStatuses[key];
  };

  const getServiceHref = (slug: string) => {
    if (slug === "buying") return "/services/buying";
    if (slug === "selling") return "/services/selling";
    if (slug === "renting") return "/services/renting";
    if (slug === "leasing") return "/services/leasing";
    if (slug === "pg_sharing" || slug === "pg-sharing" || slug === "pg") return "/services/pg-sharing";
    return `/services/${slug}`;
  };

  const isHomeComingSoon = homeOverrideActive || comingSoonStatuses["home"]?.effective === true;
  const areAllServicesComingSoon = services.length > 0 && services.every((s) => {
    const k = s.slug.toLowerCase().replace(/_/g, "-");
    return comingSoonStatuses[k]?.effective === true;
  });
  const isRestrictedMode = isHomeComingSoon || areAllServicesComingSoon;

  const isAboutAvailable = comingSoonStatuses["about-us"] ? comingSoonStatuses["about-us"].effective === false : true;
  const isContactAvailable = comingSoonStatuses["contact"] ? comingSoonStatuses["contact"].effective === false : true;

  // When "Contact" and "About us" Coming Soon is OFF during Coming Soon mode,
  // make sure only About Us, Contact, and Home Page tabs are seen.
  if (isRestrictedMode) {
    return (
      <nav className="hidden lg:flex items-center gap-8 text-[15px] font-semibold text-primary/80">
        <Link 
          href="/" 
          className={`hover:text-primary transition ${pathname === "/" ? "text-accent font-bold" : ""}`}
        >
          Home Page
        </Link>

        {isAboutAvailable && (
          <Link 
            href="/about" 
            className={`hover:text-primary transition ${pathname === "/about" ? "text-accent font-bold" : ""}`}
          >
            About Us
          </Link>
        )}

        {isContactAvailable && (
          <Link 
            href="/contact" 
            className={`hover:text-primary transition ${pathname === "/contact" ? "text-accent font-bold" : ""}`}
          >
            Contact
          </Link>
        )}
      </nav>
    );
  }

  return (
    <nav className="hidden lg:flex items-center gap-8 text-[15px] font-semibold text-primary/80">
      <Link href="/" className={`hover:text-primary transition ${pathname === "/" ? "text-accent font-bold" : ""}`}>
        Home
      </Link>
      
      {/* Services Dropdown */}
      <div className="relative group h-20 flex items-center">
        <Link 
          href="/services/buying"
          className={`hover:text-primary transition cursor-pointer flex items-center gap-1.5 py-2 ${
            pathname.startsWith("/services") ? "text-accent font-bold" : ""
          }`}
        >
          <span>Services</span>
          <ChevronDown className="w-4 h-4 group-hover:rotate-180 transition-transform duration-300" />
        </Link>
        
        {/* Dropdown Container */}
        <div className="absolute top-[75px] -left-3 bg-white border border-[#E5C992]/60 shadow-2xl rounded-2xl w-72 hidden group-hover:flex flex-col z-[100] text-sm overflow-hidden py-2 animate-in fade-in duration-200">
          <div className="px-4 py-2 border-b border-[#E5C992]/30 mb-1 flex items-center justify-between bg-slate-50/60">
            <span className="text-[10px] font-mono uppercase tracking-widest text-slate-500 font-bold flex items-center gap-1.5">
              <Sparkles className="w-3 h-3 text-accent" />
              RE-Services Portal
            </span>
          </div>

          <div className="flex flex-col py-0.5">
            {services.map((service) => {
              const csInfo = getComingSoonStatusForSlug(service.slug);
              const isServiceComingSoon = csInfo?.effective === true;
              const IconComp = SERVICE_ICONS[service.slug.toLowerCase().replace(/-/g, "_")] || Building2;
              const href = getServiceHref(service.slug);
              const isCurrent = pathname === href;

              return (
                <Link
                  key={service.slug}
                  href={href}
                  className={`px-3.5 py-2.5 mx-1.5 rounded-xl flex items-center justify-between transition-colors group/item ${
                    isCurrent
                      ? "bg-accent/15 text-accent font-bold"
                      : "hover:bg-[#FAF8F5] text-primary hover:text-accent"
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <div className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                      isCurrent
                        ? "bg-accent text-primary"
                        : "bg-slate-100 text-slate-600 group-hover/item:bg-accent/15 group-hover/item:text-accent"
                    }`}>
                      <IconComp className="w-3.5 h-3.5" />
                    </div>
                    <span className="text-xs font-semibold">
                      {service.name === "PG/Sharing" || service.slug === "pg_sharing" ? "PG / Sharing" : service.name}
                    </span>
                  </div>

                  {isServiceComingSoon ? (
                    <span className="text-[9px] font-mono font-extrabold bg-amber-500 text-slate-950 px-1.5 py-0.5 rounded-full uppercase tracking-wider shrink-0 shadow-2xs">
                      Soon
                    </span>
                  ) : (
                    <ChevronRight className="w-3.5 h-3.5 text-slate-300 opacity-0 group-hover/item:opacity-100 group-hover/item:text-accent transition-all duration-200 group-hover/item:translate-x-0.5" />
                  )}
                </Link>
              );
            })}
          </div>
        </div>
      </div>

      <Link href="/about" className={`hover:text-primary transition flex items-center gap-1.5 ${pathname === "/about" ? "text-accent font-bold" : ""}`}>
        <span>About Us</span>
        {comingSoonStatuses["about-us"]?.effective === true && (
          <span className="text-[9px] font-mono font-extrabold bg-amber-500 text-slate-950 px-1.5 py-0.2 rounded-full uppercase tracking-wider shadow-2xs">
            Soon
          </span>
        )}
      </Link>
      <Link href="/contact" className={`hover:text-primary transition flex items-center gap-1.5 ${pathname === "/contact" ? "text-accent font-bold" : ""}`}>
        <span>Contact</span>
        {comingSoonStatuses["contact"]?.effective === true && (
          <span className="text-[9px] font-mono font-extrabold bg-amber-500 text-slate-950 px-1.5 py-0.2 rounded-full uppercase tracking-wider shadow-2xs">
            Soon
          </span>
        )}
      </Link>
      <Link href="/inquire" className={`hover:text-primary transition ${pathname === "/inquire" ? "text-accent font-bold" : ""}`}>
        Inquire
      </Link>
    </nav>
  );
}
