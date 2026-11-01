"use client";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import InnerDynamicLayout from "@/components/ads/InnerDynamicLayout";
import { 
  Send, Building, ShieldCheck, Search, HeadphonesIcon, 
  ClipboardList, MapPin, Sparkles, CheckCircle2, AlertCircle, X,
  Users, Trophy, Award, Key, Home, BadgeCheck, Wrench, ClipboardCheck,
  FileEdit, FileText, Scale
} from "lucide-react";
import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { InquireSettings, DEFAULT_INQUIRE_SETTINGS } from "@/lib/siteSettings";

const ICON_MAP: Record<string, any> = {
  ClipboardList,
  ShieldCheck,
  HeadphonesIcon,
  Building,
  Search,
  Sparkles,
  Users,
  Trophy,
  Award,
  Key,
  Home,
  BadgeCheck,
  Wrench,
  ClipboardCheck,
  FileEdit,
  FileText,
  Scale
};

export const SERVICE_PROPERTY_TYPES_MAP: Record<string, string[]> = {
  buying: [
    "Residential Flat (1BHK, 2BHK, 3BHK, 4BHK+)",
    "Independent Residential Flat",
    "Bungalow / Luxury Villa",
    "Studio Apartment",
    "Lands / Plots / Developer Sites",
    "Commercial Space (Shops / Offices / Hotel)",
    "Industrial Site / Factory Building",
  ],
  selling: [
    "Residential Apartment / Flat",
    "Independent House / Villa",
    "Commercial Property / Shop / Office",
    "Industrial Land / Factory",
    "Agricultural Land / Plot",
    "Bungalow / Luxury Penthouse",
  ],
  renting: [
    "Residential Flat / Apartment",
    "Independent House / Villa",
    "Studio Apartment",
    "Commercial Office / Retail Shop",
    "Warehouse / Industrial Shed",
  ],
  leasing: [
    "Commercial Office Space",
    "Retail Showroom / Shop",
    "Warehouse / Logistics Facility",
    "Commercial Land / Plot",
    "Corporate Tech Park Complex",
  ],
  pg_sharing: [
    "Single Private Room",
    "Double Sharing Room",
    "Triple / Multi Sharing Room",
    "Managed Co-living Flat",
    "Student / Executive PG",
  ],
  maintenance: [
    "Routine Home / Flat Maintenance",
    "Deep Cleaning & Sanitization",
    "Electrical & Plumbing Repairs",
    "Painting & Waterproofing",
    "Comprehensive Annual Maintenance (AMC)",
  ],
  inspection: [
    "Pre-Purchase Structural Audit",
    "Pre-Rental Condition Inspection",
    "Electrical & Plumbing Safety Audit",
    "Dampness & Moisture Detection",
    "Handover Snag Listing & Report",
  ],
  document_drafting: [
    "Sale Agreement / Deed Drafting",
    "Lease & Rental Agreement",
    "General / Special Power of Attorney (POA)",
    "Gift / Settlement Deed",
    "MOU / Joint Venture Agreement",
  ],
  documentation: [
    "Property Title Search & Scrutiny",
    "Khata Registration / Transfer",
    "Encumbrance Certificate (EC) Search",
    "Property Tax Name Change Assistance",
    "Legal Heir & Succession Certificate",
  ],
  legal_reference: [
    "Property Dispute & Litigation Advisory",
    "RERA Compliance & Dispute Resolution",
    "Title Verification & Legal Opinion",
    "Boundary & Land Mutation Advisory",
    "Inherited Property Succession Advisory",
  ],
};

const POPULAR_LOCALITIES_MAP: Record<string, string[]> = {
  mumbai: ["Bandra", "Andheri", "Powai", "Juhu", "Worli", "Lower Parel", "Thane"],
  bengaluru: ["Koramangala", "Whitefield", "Indiranagar", "HSR Layout", "Sarjapur Road", "Hebbal", "Bellandur"],
  bangalore: ["Koramangala", "Whitefield", "Indiranagar", "HSR Layout", "Sarjapur Road", "Hebbal", "Bellandur"],
  delhi: ["Connaught Place", "Saket", "Dwarka", "Vasant Kunj", "South Extension", "Rohini"],
  "delhi ncr": ["Connaught Place", "Saket", "Dwarka", "Gurugram Cyber City", "Noida Sec 62"],
  gurugram: ["Cyber City", "Golf Course Road", "DLF Phase 5", "Sohna Road", "Sector 56"],
  gurgaon: ["Cyber City", "Golf Course Road", "DLF Phase 5", "Sohna Road", "Sector 56"],
  hyderabad: ["Gachibowli", "HITECH City", "Jubilee Hills", "Banjara Hills", "Kondapur", "Madhapur"],
  kochi: ["Marine Drive", "Kakkanad", "Edappally", "Vyttila", "Fort Kochi"],
  cochin: ["Marine Drive", "Kakkanad", "Edappally", "Vyttila", "Fort Kochi"],
  pune: ["Koregaon Park", "Baner", "Viman Nagar", "Hinjewadi", "Wakad", "Aundh"],
  chennai: ["OMR", "Velachery", "Anna Nagar", "Adyar", "T. Nagar"],
  noida: ["Sector 62", "Sector 18", "Noida Expressway", "Sector 137"],
  kolkata: ["Salt Lake", "Park Street", "Rajarhat", "New Town"],
  ahmedabad: ["SG Highway", "Satellite", "Prahlad Nagar", "Bodakdev"]
};

interface ReServiceOption {
  id: string;
  slug: string;
  name: string;
  isActive: boolean;
}

interface InquireFormContentProps {
  isRestrictedMode?: boolean;
  initialAds?: any[];
  initialTestMode?: boolean;
  initialSettings?: InquireSettings;
}

function InquireFormInner({ 
  isRestrictedMode, 
  initialAds, 
  initialTestMode, 
  initialSettings 
}: InquireFormContentProps) {
  const searchParams = useSearchParams();

  // Settings State
  const [settings, setSettings] = useState<InquireSettings>(initialSettings || DEFAULT_INQUIRE_SETTINGS);

  // Active Services filtered by Coming Soon OFF
  const [availableServices, setAvailableServices] = useState<ReServiceOption[]>([
    { id: "s-1", slug: "buying", name: "Buying", isActive: true },
    { id: "s-2", slug: "selling", name: "Selling", isActive: true },
    { id: "s-3", slug: "renting", name: "Renting", isActive: true },
    { id: "s-4", slug: "leasing", name: "Leasing", isActive: true },
    { id: "s-5", slug: "pg_sharing", name: "PG / Sharing", isActive: true },
  ]);

  const [purpose, setPurpose] = useState("Buying");
  const [purposeSlug, setPurposeSlug] = useState("buying");
  const [propertyType, setPropertyType] = useState("Residential Flat (1BHK, 2BHK, 3BHK, 4BHK+)");
  const [city, setCity] = useState("");
  const [localities, setLocalities] = useState<[string, string, string]>(["", "", ""]);

  // Fetch settings & dynamic active services excluding Coming Soon
  useEffect(() => {
    async function initData() {
      try {
        // Fetch fresh settings if not supplied
        if (!initialSettings) {
          const sRes = await fetch("/api/site-settings/inquire");
          if (sRes.ok) {
            const sData = await sRes.json();
            if (sData.settings) setSettings(sData.settings);
          }
        }

        // Fetch services and coming-soon matrix concurrently
        const [servicesRes, csRes] = await Promise.all([
          fetch("/api/services?all=true"),
          fetch("/api/coming-soon/status", { cache: "no-store" }),
        ]);

        if (servicesRes.ok && csRes.ok) {
          const sData = await servicesRes.json();
          const csData = await csRes.json();
          const csStatuses = csData.statuses || {};

          const allServices: any[] = sData.services || [];
          
          // Filter: MUST be isActive === true AND Coming Soon effective status MUST NOT be true
          const eligible = allServices.filter((svc) => {
            if (!svc.isActive) return false;
            const csKey = svc.slug.replace(/_/g, "-");
            const isComingSoon = 
              csStatuses[csKey]?.effective === true || 
              csStatuses[svc.slug]?.effective === true;
            return !isComingSoon;
          }).map(svc => ({
            id: svc.id,
            slug: svc.slug,
            name: svc.name === "PG/Sharing" ? "PG / Sharing" : svc.name,
            isActive: svc.isActive,
          }));

          if (eligible.length > 0) {
            setAvailableServices(eligible);
            
            // Check if current purpose is still in eligible list
            const currentEligible = eligible.find(
              e => e.name.toLowerCase() === purpose.toLowerCase() || e.slug === purposeSlug
            );
            if (!currentEligible) {
              const first = eligible[0];
              setPurpose(first.name);
              setPurposeSlug(first.slug);
              const pTypes = SERVICE_PROPERTY_TYPES_MAP[first.slug] || 
                             SERVICE_PROPERTY_TYPES_MAP[first.slug.replace(/-/g, "_")] || 
                             ["General Requirement"];
              setPropertyType(pTypes[0]);
            }
          }
        }
      } catch (err) {
        console.error("Error initializing Inquire services/settings:", err);
      }
    }
    initData();
  }, [initialSettings]);

  // Handle URL searchParams mapping
  useEffect(() => {
    const purposeVal = searchParams.get("purpose") || searchParams.get("purposeParam") || searchParams.get("tx") || searchParams.get("transactionType") || "";
    if (purposeVal) {
      const match = availableServices.find(
        s => s.name.toLowerCase() === purposeVal.toLowerCase() || s.slug.toLowerCase() === purposeVal.toLowerCase()
      );
      if (match) {
        setPurpose(match.name);
        setPurposeSlug(match.slug);
        const pTypes = SERVICE_PROPERTY_TYPES_MAP[match.slug] || 
                       SERVICE_PROPERTY_TYPES_MAP[match.slug.replace(/-/g, "_")] || 
                       ["General Requirement"];
        setPropertyType(pTypes[0]);
      }
    }
  }, [searchParams, availableServices]);

  // Handle Purpose selection change: updates Purpose AND resets Property Type
  const handlePurposeChange = (newPurposeName: string) => {
    setPurpose(newPurposeName);
    const matchedService = availableServices.find(s => s.name === newPurposeName);
    const slug = matchedService ? matchedService.slug : newPurposeName.toLowerCase().replace(/[^a-z0-9]/g, "_");
    setPurposeSlug(slug);

    const normalizedSlug = slug.replace(/-/g, "_");
    const options = SERVICE_PROPERTY_TYPES_MAP[normalizedSlug] || [
      "Residential Flat",
      "Commercial Space",
      "Industrial Building",
      "Land / Plot",
      "General Requirement",
    ];

    // Reset Property Type to first option of newly chosen Purpose
    setPropertyType(options[0]);
  };

  const currentPropertyTypeOptions = 
    SERVICE_PROPERTY_TYPES_MAP[purposeSlug.replace(/-/g, "_")] || [
      "Residential Flat",
      "Commercial Space",
      "Industrial Building",
      "Land / Plot",
      "General Requirement",
    ];

  // Auth state for Owner Card
  const [user, setUser] = useState<any>(null);
  const [authLoading, setAuthLoading] = useState(true);

  useEffect(() => {
    async function checkSession() {
      try {
        const res = await fetch("/api/auth/me");
        if (res.ok) {
          const data = await res.json();
          setUser(data.user);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setAuthLoading(false);
      }
    }
    checkSession();
  }, []);

  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [budgetRange, setBudgetRange] = useState("Under ₹50 Lacs");
  const [customBudget, setCustomBudget] = useState("");
  const [showCustomLocalityInput, setShowCustomLocalityInput] = useState(false);
  const [customLocalityInput, setCustomLocalityInput] = useState("");

  const handleLocalityChange = (index: number, value: string) => {
    const next = [...localities] as [string, string, string];
    next[index] = value;
    setLocalities(next);
  };

  const handleChipClick = (localityName: string) => {
    if (localities.includes(localityName)) {
      const next = localities.map(l => l === localityName ? "" : l) as [string, string, string];
      setLocalities(next);
      return;
    }
    const emptyIndex = localities.findIndex(l => !l.trim());
    if (emptyIndex !== -1) {
      handleLocalityChange(emptyIndex, localityName);
    } else {
      handleLocalityChange(2, localityName);
    }
  };

  const handleAddCustomLocalitySubmit = (e?: React.SyntheticEvent) => {
    if (e) e.preventDefault();
    const val = customLocalityInput.trim();
    if (!val) return;

    if (localities.includes(val)) {
      setCustomLocalityInput("");
      setShowCustomLocalityInput(false);
      return;
    }

    const emptyIndex = localities.findIndex(l => !l.trim());
    if (emptyIndex !== -1) {
      handleLocalityChange(emptyIndex, val);
    } else {
      handleLocalityChange(2, val);
    }

    setCustomLocalityInput("");
    setShowCustomLocalityInput(false);
  };

  const getMatchingLocalities = (cityName: string) => {
    const clean = cityName.toLowerCase().trim();
    if (!clean) return [];
    for (const [key, locs] of Object.entries(POPULAR_LOCALITIES_MAP)) {
      if (clean.includes(key) || key.includes(clean)) {
        return locs;
      }
    }
    return [];
  };

  const matchingLocalities = getMatchingLocalities(city);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMessage("");

    const form = e.currentTarget;
    const formData = new FormData(form);
    const finalBudget = budgetRange === "Other" ? (customBudget.trim() || "Custom Budget") : budgetRange;
    const activeLocalities = localities.filter(l => l.trim().length > 0).join(", ");

    const data = {
      type: "Inquiry",
      name: formData.get("name"),
      phone: formData.get("phone"),
      email: formData.get("email"),
      purpose: purpose,
      propertyType: propertyType,
      city: city.trim(),
      localities: activeLocalities,
      budget: finalBudget,
      message: formData.get("message"),
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) throw new Error("Failed to submit inquiry");
      
      setStatus("success");
      form.reset();
      setCity("");
      setLocalities(["", "", ""]);
      setBudgetRange("Under ₹50 Lacs");
      setCustomBudget("");
    } catch (err: any) {
      console.error(err);
      setStatus("error");
      setErrorMessage(err.message || "Something went wrong.");
    }
  };

  function renderHighlightedHeading(heading: string, highlight: string) {
    if (!highlight || !heading.includes(highlight)) {
      return heading;
    }
    const parts = heading.split(highlight);
    return (
      <>
        {parts[0]}
        <span className="text-accent italic">{highlight}</span>
        {parts.slice(1).join(highlight)}
      </>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50/50">
      <Navbar isRestrictedMode={isRestrictedMode} />
      
      <main className="flex-grow pt-24 pb-24">
        <InnerDynamicLayout page="inner" maxWidth="max-w-7xl" initialAds={initialAds} initialTestMode={initialTestMode}>
          {/* Header Area */}
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20 text-accent text-sm font-bold mb-6 uppercase tracking-widest">
              <Search className="w-4 h-4" />
              {settings.hero.badge || "Property Inquiry"}
            </div>
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-primary mb-6 leading-tight">
              {renderHighlightedHeading(settings.hero.heading, settings.hero.headingHighlight)}
            </h1>
            <p className="text-lg text-slate-500 leading-relaxed font-light">
              {settings.hero.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Column - Form */}
            <div className="lg:col-span-8 bg-white rounded-[2rem] border border-line shadow-[0_20px_50px_rgb(0,0,0,0.04)] overflow-hidden">
              <div className="h-2 bg-gradient-to-r from-accent via-primary to-accent"></div>
              
              <form className="p-8 md:p-12" onSubmit={handleSubmit}>
                {status === "success" && (
                  <div className="mb-8 p-4 bg-green-50 border border-green-200 text-green-700 rounded-xl flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0" />
                    <span>Your inquiry has been successfully sent to our property team! We will reach out shortly.</span>
                  </div>
                )}
                {status === "error" && (
                  <div className="mb-8 p-4 bg-red-50 border border-red-200 text-red-700 rounded-xl flex items-center gap-3">
                    <AlertCircle className="w-5 h-5 text-red-600 shrink-0" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                {/* Section 1: Personal Details */}
                <div className="mb-12">
                  <div className="flex items-center gap-4 mb-8">
                    <div className="w-10 h-10 rounded-full bg-primary text-accent flex items-center justify-center font-bold text-lg">1</div>
                    <h3 className="text-2xl font-bold text-primary font-serif">Personal Details</h3>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2 relative group">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Full Name</label>
                      <input required name="name" type="text" className="w-full px-5 py-4 rounded-xl border border-line/60 focus:border-accent outline-none transition-all bg-slate-50/50 hover:bg-slate-50" placeholder="John Doe" />
                    </div>
                    <div className="space-y-2 relative group">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Phone Number</label>
                      <input required name="phone" type="tel" maxLength={10} onInput={(e) => { e.currentTarget.value = e.currentTarget.value.replace(/[^0-9]/g, '').slice(0, 10); }} className="w-full px-5 py-4 rounded-xl border border-line/60 focus:border-accent outline-none transition-all bg-slate-50/50 hover:bg-slate-50" placeholder="9876543210" />
                    </div>
                    <div className="space-y-2 md:col-span-2 relative group">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Email Address</label>
                      <input required name="email" type="email" className="w-full px-5 py-4 rounded-xl border border-line/60 focus:border-accent outline-none transition-all bg-slate-50/50 hover:bg-slate-50" placeholder="john@example.com" />
                    </div>
                  </div>
                </div>

                <div className="w-full h-px bg-line/60 mb-12"></div>

                {/* Section 2: Property Requirements */}
                <div className="mb-12">
                  <div className="flex items-center gap-4 mb-2">
                    <div className="w-10 h-10 rounded-full bg-primary text-accent flex items-center justify-center font-bold text-lg">2</div>
                    <div>
                      <h3 className="text-2xl font-bold text-primary font-serif">
                        {settings.propertyRequirements.heading || "Property Requirements"}
                      </h3>
                      {settings.propertyRequirements.instructions && (
                        <p className="text-xs text-slate-500 mt-0.5">
                          {settings.propertyRequirements.instructions}
                        </p>
                      )}
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                    {/* Dynamic Purpose Selector - Excludes Coming Soon services */}
                    <div className="space-y-2 relative group">
                      <div className="flex items-center justify-between ml-1">
                        <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Purpose</label>
                        <span className="text-[10px] text-emerald-600 font-mono font-semibold">Active Services Only</span>
                      </div>
                      <select 
                        name="purpose" 
                        value={purpose} 
                        onChange={(e) => handlePurposeChange(e.target.value)} 
                        className="w-full px-5 py-4 rounded-xl border border-line/60 focus:border-accent outline-none transition-all bg-slate-50/50 text-slate-800 font-semibold cursor-pointer"
                      >
                        {availableServices.map((svc) => (
                          <option key={svc.id} value={svc.name}>
                            {svc.name}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Dynamic Property Type Selector - Filtered based on chosen Purpose */}
                    <div className="space-y-2 relative group">
                      <div className="flex items-center justify-between ml-1">
                        <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Property Type / Category</label>
                        <span className="text-[10px] text-slate-400 font-mono">Filtered by {purpose}</span>
                      </div>
                      <select 
                        name="propertyType" 
                        value={propertyType} 
                        onChange={(e) => setPropertyType(e.target.value)} 
                        className="w-full px-5 py-4 rounded-xl border border-line/60 focus:border-accent outline-none transition-all bg-slate-50/50 text-slate-800 font-semibold cursor-pointer"
                      >
                        {currentPropertyTypeOptions.map((opt, idx) => (
                          <option key={idx} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Preferred City */}
                    <div className="space-y-2 relative group md:col-span-2">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Preferred City</label>
                      <input 
                        required 
                        name="city" 
                        type="text" 
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        className="w-full px-5 py-4 rounded-xl border border-line/60 focus:border-accent outline-none transition-all bg-slate-50/50 hover:bg-slate-50 text-slate-800 font-medium" 
                        placeholder="e.g. Mumbai, Bengaluru, Delhi NCR, Kochi..." 
                      />
                    </div>

                    {/* Dynamic Top 3 Preferred Localities */}
                    {city.trim().length > 0 && (
                      <div className="md:col-span-2 space-y-4 bg-slate-50/90 p-5 rounded-2xl border border-line/80 animate-fadeIn">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                          <label className="text-xs font-bold text-primary uppercase tracking-wider flex items-center gap-1.5">
                            <MapPin className="w-4 h-4 text-accent" />
                            Top 3 Preferred Localities / Areas in {city}
                          </label>
                          <span className="text-[11px] text-slate-500 font-medium">Click suggestions or type custom areas</span>
                        </div>

                        {/* Popular Locality Chips */}
                        {(matchingLocalities.length > 0 || localities.some(l => l.trim().length > 0)) && (
                          <div className="space-y-1.5 pt-1">
                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider font-mono">Popular in {city}:</p>
                            <div className="flex flex-wrap gap-2 items-center">
                              {matchingLocalities.map((loc) => {
                                const isSelected = localities.includes(loc);
                                return (
                                  <button
                                    key={loc}
                                    type="button"
                                    onClick={() => handleChipClick(loc)}
                                    className={`text-xs px-3 py-1.5 rounded-full font-medium transition cursor-pointer border ${
                                      isSelected
                                        ? "bg-primary text-white border-primary shadow-xs"
                                        : "bg-white text-slate-700 border-line hover:border-accent hover:text-accent"
                                    }`}
                                  >
                                    {isSelected ? "✓ " : "+ "}{loc}
                                  </button>
                                );
                              })}

                              {/* Custom Locality Input Modal / Inline Chip */}
                              {showCustomLocalityInput ? (
                                <div className="inline-flex items-center gap-1.5 bg-white border border-accent rounded-full px-2 py-0.5 shadow-xs">
                                  <input
                                    type="text"
                                    autoFocus
                                    value={customLocalityInput}
                                    onChange={(e) => setCustomLocalityInput(e.target.value)}
                                    onKeyDown={(e) => {
                                      if (e.key === "Enter") handleAddCustomLocalitySubmit(e);
                                      if (e.key === "Escape") setShowCustomLocalityInput(false);
                                    }}
                                    placeholder="Type area & Enter..."
                                    className="text-xs px-2 py-1 outline-none text-slate-800 bg-transparent w-36"
                                  />
                                  <button
                                    type="button"
                                    onClick={handleAddCustomLocalitySubmit}
                                    className="text-[11px] bg-accent text-primary px-2 py-0.5 rounded-full font-bold hover:bg-accent/80"
                                  >
                                    Add
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => setShowCustomLocalityInput(false)}
                                    className="text-slate-400 hover:text-slate-600 p-0.5"
                                  >
                                    <X className="w-3.5 h-3.5" />
                                  </button>
                                </div>
                              ) : (
                                <button
                                  type="button"
                                  onClick={() => setShowCustomLocalityInput(true)}
                                  className="text-xs px-3 py-1.5 rounded-full font-medium border border-dashed border-slate-300 text-slate-500 hover:text-primary hover:border-primary transition"
                                >
                                  + Other Locality
                                </button>
                              )}
                            </div>
                          </div>
                        )}

                        {/* 3 Locality Input Fields */}
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                          {[0, 1, 2].map((idx) => (
                            <div key={idx} className="relative">
                              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[10px] font-bold text-slate-400 font-mono">
                                #{idx + 1}
                              </span>
                              <input
                                type="text"
                                value={localities[idx]}
                                onChange={(e) => handleLocalityChange(idx, e.target.value)}
                                placeholder={idx === 0 ? "Locality 1 (e.g. Bandra)" : idx === 1 ? "Locality 2 (Optional)" : "Locality 3 (Optional)"}
                                className="w-full pl-9 pr-3 py-3 rounded-xl border border-line/80 focus:border-accent outline-none bg-white text-xs text-slate-800 transition shadow-xs"
                              />
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Budget Range */}
                    <div className="space-y-2 relative group md:col-span-2">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Budget Range</label>
                      <select 
                        name="budget" 
                        value={budgetRange}
                        onChange={(e) => setBudgetRange(e.target.value)}
                        className="w-full px-5 py-4 rounded-xl border border-line/60 focus:border-accent outline-none transition-all bg-slate-50/50 text-slate-700 cursor-pointer"
                      >
                        <option value="Under ₹50 Lacs">Under ₹50 Lacs</option>
                        <option value="₹50 Lacs - ₹1 Cr">₹50 Lacs - ₹1 Cr</option>
                        <option value="₹1 Cr - ₹5 Cr">₹1 Cr - ₹5 Cr</option>
                        <option value="Above ₹5 Cr">Above ₹5 Cr</option>
                        <option value="Other">Other (Custom Budget)...</option>
                      </select>

                      {budgetRange === "Other" && (
                        <div className="mt-2.5 animate-fadeIn">
                          <input 
                            type="text"
                            required
                            value={customBudget}
                            onChange={(e) => setCustomBudget(e.target.value)}
                            placeholder="Type your budget (e.g. ₹25,000/mo or ₹85 Lacs)"
                            className="w-full px-5 py-3.5 rounded-xl border border-line/60 focus:border-accent outline-none transition-all bg-white text-slate-800 text-sm placeholder:text-slate-400 shadow-xs"
                          />
                        </div>
                      )}
                    </div>

                    <div className="space-y-2 md:col-span-2 relative group">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Additional Requirements</label>
                      <textarea name="message" rows={4} className="w-full px-5 py-4 rounded-xl border border-line/60 focus:border-accent outline-none transition-all bg-slate-50/50 hover:bg-slate-50 resize-none" placeholder="Describe any specific needs, amenities, or timelines..."></textarea>
                    </div>
                  </div>
                </div>

                <button disabled={status === "loading"} type="submit" className="w-full bg-accent text-primary font-bold py-5 rounded-xl hover:bg-accent/90 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-2 group text-lg disabled:opacity-70 cursor-pointer">
                  <Send className="w-5 h-5 group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" /> 
                  <span>{status === "loading" ? "Submitting..." : "Submit Inquiry"}</span>
                </button>
              </form>
            </div>

            {/* Right Column - Why Inquire? & Owner Card */}
            <div className="lg:col-span-4 space-y-6 lg:sticky lg:top-32">
              <div className="bg-primary p-8 rounded-3xl text-white shadow-xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-accent/20 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2"></div>
                <h3 className="font-serif text-2xl font-bold mb-2">
                  {settings.whyInquire.heading || "Why Inquire?"}
                </h3>
                <p className="text-slate-300 mb-8 leading-relaxed text-sm">
                  {settings.whyInquire.description}
                </p>
                
                <div className="space-y-6">
                  {settings.whyInquire.features.map((feat, idx) => {
                    const IconComp = ICON_MAP[feat.icon] || ClipboardList;
                    return (
                      <div key={feat.id || idx} className="flex gap-4">
                        <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                          <IconComp className="w-6 h-6 text-accent" />
                        </div>
                        <div>
                          <h4 className="font-bold text-base mb-1">{feat.title}</h4>
                          <p className="text-xs text-slate-400 leading-relaxed">{feat.desc}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Owner Card */}
              <div className="bg-white p-8 rounded-3xl border border-line flex flex-col items-center text-center shadow-sm">
                <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mb-4">
                  <Building className="w-8 h-8 text-accent" />
                </div>
                <h4 className="font-bold text-primary text-xl mb-2">
                  {settings.whyInquire.ownerCard.title || "Are you a property owner?"}
                </h4>
                <p className="text-slate-500 mb-6 text-sm">
                  {settings.whyInquire.ownerCard.description}
                </p>
                {authLoading ? (
                  <div className="w-full text-center py-3 px-6 rounded-xl border-2 border-slate-200 text-slate-400 font-bold">
                    Loading...
                  </div>
                ) : user ? (
                  <Link href="/properties/add" className="w-full block text-center py-3 px-6 rounded-xl border-2 border-primary text-primary font-bold hover:bg-primary hover:text-white transition-colors">
                    {settings.whyInquire.ownerCard.ctaText || "List Property Free"}
                  </Link>
                ) : (
                  <Link href="/auth/login" className="w-full block text-center py-3 px-6 rounded-xl border-2 border-primary text-primary font-bold hover:bg-primary hover:text-white transition-colors">
                    Login to List Property
                  </Link>
                )}
              </div>
            </div>
          </div>
        </InnerDynamicLayout>
      </main>
      
      <Footer />
    </div>
  );
}

export default function InquireFormContent(props: InquireFormContentProps) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-slate-50 flex items-center justify-center text-xs text-slate-500 font-mono">Loading inquiry form...</div>}>
      <InquireFormInner {...props} />
    </Suspense>
  );
}
