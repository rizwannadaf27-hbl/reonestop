"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import InnerDynamicLayout from "@/components/ads/InnerDynamicLayout";
import { 
  Home, MapPin, Building2, Factory, Search, CheckCircle2, 
  AlertCircle, Sparkles, Phone, Mail, ArrowRight, X, 
  ShieldCheck, Compass, Info, RefreshCw, Send,
  Building, ChevronRight, Check, UserCheck, Clock, Eye, 
  DollarSign, Layers, FileText, CheckSquare, ListPlus
} from "lucide-react";

export type MainCategory = "House" | "Lands" | "Industrial" | "Commercial";

export const CATEGORIES_CONFIG: Record<MainCategory, {
  name: MainCategory;
  subcategories: string[];
}> = {
  House: {
    name: "House",
    subcategories: [
      "Apartment Flat",
      "Independent House",
      "Bungalow",
      "Villa",
      "Studio Apartment",
    ],
  },
  Lands: {
    name: "Lands",
    subcategories: [
      "Plots",
      "Agriculture Land",
      "Resort",
    ],
  },
  Industrial: {
    name: "Industrial",
    subcategories: [
      "Industrial Site",
      "Industrial Building",
    ],
  },
  Commercial: {
    name: "Commercial",
    subcategories: [
      "Hotel",
      "Complex",
      "Shops",
      "Land",
    ],
  },
};

const TENANT_TYPES_HOUSE = [
  "Single",
  "Nuclear Family",
  "Joint Family",
];

const TENANT_USAGE_TYPES_LANDS = [
  "Farming / Plantation",
  "Eco-Tourism / Camping",
  "Resort / Hospitality",
  "Storage / Warehouse Yard",
  "Commercial Exhibition",
  "Other Permitted Use",
];

const TENANT_USAGE_TYPES_COMMERCIAL = [
  "Retail Outlet / Boutique",
  "Corporate Office",
  "Banking / Financial Service",
  "Restaurant / Café / Cloud Kitchen",
  "Healthcare / Clinic",
  "Hotel / Hospitality Operations",
  "Commercial Complex Anchor Store",
];

const TENANT_USAGE_TYPES_INDUSTRIAL = [
  "Light Manufacturing",
  "Logistics & Warehousing",
  "Assembly / Packaging",
  "R&D / Fabrication",
  "Heavy Engineering",
  "Cold Storage Facility",
];

const FACING_OPTIONS = [
  "East",
  "West",
  "North",
  "South",
  "North-East",
  "North-West",
  "South-East",
  "South-West",
];

const FURNISHING_OPTIONS = [
  "Fully Furnished",
  "Semi-Furnished",
  "Unfurnished",
];

interface WorkflowViewProps {
  service: "Renting" | "Leasing";
  initialAds?: any[];
  initialTestMode?: boolean;
}

export default function RentingLeasingWorkflowView({ service, initialAds, initialTestMode }: WorkflowViewProps) {
  const isLeasing = service === "Leasing";
  const searchParams = useSearchParams();

  // Workflow Choice: "ad_posting" vs "looking_for"
  const [submissionWorkflow, setSubmissionWorkflow] = useState<"ad_posting" | "looking_for">("ad_posting");

  // Step 1: Category Selection
  const [selectedCategory, setSelectedCategory] = useState<MainCategory>("House");
  const [subcategory, setSubcategory] = useState<string>("Apartment Flat");

  // Step 2: Location
  const [city, setCity] = useState("");
  const [location, setLocation] = useState("");

  // Step 3: BHK Selection (For House subcategories except Studio Apartment)
  const [bhk, setBhk] = useState("2");
  const [isCustomBhk, setIsCustomBhk] = useState(false);
  const [customBhk, setCustomBhk] = useState("");

  // Popup Modal State
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submissionSuccess, setSubmissionSuccess] = useState<{
    type: "ad" | "requirement";
    idOrCode: string;
    message: string;
    matchedCount?: number;
  } | null>(null);

  // Form Fields - Areas & Specs
  const [superBuiltUpArea, setSuperBuiltUpArea] = useState("");
  const [builtUpArea, setBuiltUpArea] = useState("");
  const [carpetArea, setCarpetArea] = useState("");
  const [areaUnit, setAreaUnit] = useState("SQFT");
  const [furnishingStatus, setFurnishingStatus] = useState("Semi-Furnished");
  const [tenantType, setTenantType] = useState("Nuclear Family");
  const [tenantUsageType, setTenantUsageType] = useState("");

  // Form Fields - Financials
  // Renting: Monthly Rental Price or Budget + Fixed Deposit
  // Leasing: Lease Amount or Lease Budget (Strictly NO fixed deposit!)
  const [priceOrBudget, setPriceOrBudget] = useState("");
  const [fixedDeposit, setFixedDeposit] = useState("");

  // Category-Specific Fields
  const [siteSize, setSiteSize] = useState("");
  const [landSize, setLandSize] = useState("");
  const [siteFacing, setSiteFacing] = useState("");
  const [acres, setAcres] = useState("");
  const [layoutName, setLayoutName] = useState("");
  const [industrialAreaName, setIndustrialAreaName] = useState("");
  const [hotelRooms, setHotelRooms] = useState("");
  const [additionalDetails, setAdditionalDetails] = useState("");
  const [ownerType, setOwnerType] = useState("Individual");

  // Contact Information
  const [contactNumber, setContactNumber] = useState("");
  const [email, setEmail] = useState("");
  const [userName, setUserName] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Showcase Listings & Requirements State
  const [showcaseTab, setShowcaseTab] = useState<"available" | "requirements" | "both" | "mine">("available");
  const [showcaseProperties, setShowcaseProperties] = useState<any[]>([]);
  const [showcaseRequirements, setShowcaseRequirements] = useState<any[]>([]);
  const [userSubmissions, setUserSubmissions] = useState<any[]>([]);
  const [loadingData, setLoadingData] = useState(false);

  // Load User profile if logged in
  useEffect(() => {
    async function checkAuth() {
      try {
        const res = await fetch("/api/auth/me");
        if (res.ok) {
          const data = await res.json();
          if (data.user) {
            setIsLoggedIn(true);
            if (data.user.name) setUserName(data.user.name);
            if (data.user.email) setEmail(data.user.email);
            if (data.user.phone) setContactNumber(data.user.phone);
          }
        }
      } catch (err) {
        // Guest user
      }
    }
    checkAuth();
  }, []);

  // Parse URL search parameters on mount
  useEffect(() => {
    const catParam = searchParams.get("category");
    if (catParam) {
      const match = Object.keys(CATEGORIES_CONFIG).find(
        (c) => c.toLowerCase() === catParam.toLowerCase()
      ) as MainCategory | undefined;
      if (match) {
        setSelectedCategory(match);
      }
    }

    const subParam = searchParams.get("subcategory");
    if (subParam) {
      setSubcategory(subParam);
    }

    const modeParam = searchParams.get("mode");
    if (modeParam === "requirement" || modeParam === "looking_for") {
      setSubmissionWorkflow("looking_for");
    } else if (modeParam === "ad" || modeParam === "ad_posting") {
      setSubmissionWorkflow("ad_posting");
    }

    const bhkParam = searchParams.get("bhk");
    if (bhkParam) {
      if (bhkParam === "custom") {
        setIsCustomBhk(true);
      } else {
        const num = parseInt(bhkParam, 10);
        if (num >= 1 && num <= 3) {
          setBhk(String(num));
          setIsCustomBhk(false);
        } else if (num >= 4 && num <= 9) {
          setIsCustomBhk(true);
          setCustomBhk(String(num));
        }
      }
    }

    if (searchParams.get("action") === "submit") {
      setIsPopupOpen(true);
    }
  }, [searchParams]);

  // Sync subcategory options when category changes
  useEffect(() => {
    const list = CATEGORIES_CONFIG[selectedCategory]?.subcategories || [];
    if (!list.includes(subcategory)) {
      setSubcategory(list[0]);
    }
    // Set default tenant usage type
    if (selectedCategory === "Lands") setTenantUsageType(TENANT_USAGE_TYPES_LANDS[0]);
    else if (selectedCategory === "Industrial") setTenantUsageType(TENANT_USAGE_TYPES_INDUSTRIAL[0]);
    else if (selectedCategory === "Commercial") setTenantUsageType(TENANT_USAGE_TYPES_COMMERCIAL[0]);
  }, [selectedCategory]);

  // Load Showcase Data
  const loadShowcaseData = async () => {
    setLoadingData(true);
    try {
      if (showcaseTab === "available" || showcaseTab === "both") {
        const params = new URLSearchParams({
          service,
          category: selectedCategory,
          subcategory,
        });
        const res = await fetch(`/api/renting-leasing?${params.toString()}`);
        if (res.ok) {
          const data = await res.json();
          setShowcaseProperties(data.properties || []);
        }
      }
      if (showcaseTab === "requirements" || showcaseTab === "both") {
        const params = new URLSearchParams({
          service,
          category: selectedCategory,
          subcategory,
        });
        const res = await fetch(`/api/requirements?${params.toString()}`);
        if (res.ok) {
          const data = await res.json();
          setShowcaseRequirements(data.requirements || []);
        }
      }
      if (showcaseTab === "mine" && isLoggedIn) {
        const res = await fetch(`/api/renting-leasing?service=${service}&mySubmissions=true`);
        if (res.ok) {
          const data = await res.json();
          setUserSubmissions(data.submissions || []);
        }
      }
    } catch (err) {
      console.error("Failed to load showcase data:", err);
    } finally {
      setLoadingData(false);
    }
  };

  useEffect(() => {
    loadShowcaseData();
  }, [selectedCategory, subcategory, showcaseTab]);

  const handleCategoryChange = (cat: MainCategory) => {
    setSelectedCategory(cat);
    setFormErrors({});
  };

  // Open popup after preliminary validation
  const handleOpenPopup = (workflow?: "ad_posting" | "looking_for") => {
    if (workflow) {
      setSubmissionWorkflow(workflow);
    }
    const errors: Record<string, string> = {};

    if (!city.trim()) {
      errors.city = "City Name is required";
    }
    if (!location.trim()) {
      errors.location = "Location Name is required";
    }

    if (selectedCategory === "House" && subcategory !== "Studio Apartment") {
      if (isCustomBhk) {
        const val = Number(customBhk);
        if (!customBhk || !Number.isInteger(val) || val < 4 || val > 9) {
          errors.customBhk = "Custom BHK must be a whole number between 4 and 9 only";
        }
      }
    }

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    setFormErrors({});
    setIsPopupOpen(true);
  };

  // Submit Form Handler
  const handleSubmitForm = async (e: React.FormEvent) => {
    e.preventDefault();
    const errors: Record<string, string> = {};

    if (!contactNumber.trim()) {
      errors.contactNumber = "Contact Number is required";
    } else {
      const clean = contactNumber.replace(/\D/g, "");
      if (clean.length < 10) {
        errors.contactNumber = "Please enter a valid 10-digit phone number";
      }
    }

    if (!priceOrBudget || Number(priceOrBudget) <= 0) {
      if (isLeasing) {
        errors.priceOrBudget = submissionWorkflow === "ad_posting" 
          ? "Please enter a valid Lease Amount" 
          : "Please enter your Expected Lease Budget";
      } else {
        errors.priceOrBudget = submissionWorkflow === "ad_posting" 
          ? "Please enter a valid Monthly Rental Price" 
          : "Please enter your Expected Monthly Rental Budget";
      }
    }

    if (selectedCategory === "Lands" && (subcategory === "Agriculture Land" || subcategory === "Resort")) {
      if (!acres || Number(acres) <= 0) {
        errors.acres = "Please enter valid number of acres";
      }
    }

    if (selectedCategory === "Commercial" && subcategory === "Hotel") {
      if (!hotelRooms || Number(hotelRooms) <= 0) {
        errors.hotelRooms = "Number of rooms must be a positive integer";
      }
    }

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    setSubmitting(true);
    setFormErrors({});

    try {
      if (submissionWorkflow === "ad_posting") {
        // AD POSTING → POST /api/renting-leasing
        const payload: any = {
          service,
          category: selectedCategory,
          subcategory,
          city: city.trim(),
          location: location.trim(),
          contactNumber: contactNumber.trim(),
          email: email.trim() || null,
          userName: userName.trim() || null,
          ownerType,
          carpetArea: carpetArea ? Number(carpetArea) : undefined,
          builtUpArea: builtUpArea ? Number(builtUpArea) : undefined,
          superBuiltUpArea: superBuiltUpArea ? Number(superBuiltUpArea) : undefined,
          furnishingStatus,
          tenantType: selectedCategory === "House" ? tenantType : undefined,
          tenantUsageType: selectedCategory !== "House" ? tenantUsageType : undefined,
          additionalDetails: additionalDetails.trim() || null,
        };

        if (isLeasing) {
          payload.leaseAmount = Number(priceOrBudget);
          payload.price = Number(priceOrBudget);
          // Strictly NO fixed deposit for Leasing
        } else {
          payload.monthlyRent = Number(priceOrBudget);
          payload.price = Number(priceOrBudget);
          if (fixedDeposit && Number(fixedDeposit) >= 0) {
            payload.fixedDeposit = Number(fixedDeposit);
          }
        }

        if (selectedCategory === "House" && subcategory !== "Studio Apartment") {
          if (isCustomBhk) payload.customBhk = Number(customBhk);
          else payload.bhk = Number(bhk);
        }

        if (selectedCategory === "Lands") {
          if (subcategory === "Plots") {
            payload.siteSize = siteSize;
            payload.siteFacing = siteFacing;
            payload.layoutName = layoutName;
          } else {
            payload.acres = Number(acres);
          }
        } else if (selectedCategory === "Industrial") {
          if (subcategory === "Industrial Site") {
            payload.siteSize = siteSize;
            payload.siteFacing = siteFacing;
          }
          payload.industrialAreaName = industrialAreaName;
        } else if (selectedCategory === "Commercial") {
          if (subcategory === "Hotel") payload.hotelRooms = Number(hotelRooms);
          else if (subcategory === "Land") {
            payload.landSize = landSize;
            payload.siteFacing = siteFacing;
          }
        }

        const res = await fetch("/api/renting-leasing", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });

        const data = await res.json();
        if (res.ok) {
          setIsPopupOpen(false);
          setSubmissionSuccess({
            type: "ad",
            idOrCode: data.propertyId,
            message: data.message || `${service} property ad submitted! Pending administrative review before publication.`,
            matchedCount: data.matchedRequirementsCount || 0,
          });
          loadShowcaseData();
        } else {
          setFormErrors({ submit: data.error || "Failed to submit property advertisement." });
        }
      } else {
        // LOOKING FOR REQUIREMENT → POST /api/requirements
        const payload: any = {
          service,
          category: selectedCategory,
          subcategory,
          city: city.trim(),
          location: location.trim(),
          contactNumber: contactNumber.trim(),
          email: email.trim() || null,
          userName: userName.trim() || (isLoggedIn ? undefined : "Guest Seeker"),
          additionalDetails: additionalDetails.trim() || null,
          tenantType: selectedCategory === "House" ? tenantType : undefined,
          tenantUsageType: selectedCategory !== "House" ? tenantUsageType : undefined,
        };

        if (isLeasing) {
          payload.leaseAmount = Number(priceOrBudget);
          payload.leaseBudget = Number(priceOrBudget);
          payload.budget = Number(priceOrBudget);
          // Strictly NO fixed deposit for Leasing
        } else {
          payload.monthlyBudget = Number(priceOrBudget);
          payload.budget = Number(priceOrBudget);
          if (fixedDeposit && Number(fixedDeposit) >= 0) {
            payload.fixedDeposit = Number(fixedDeposit);
          }
        }

        if (selectedCategory === "House" && subcategory !== "Studio Apartment") {
          if (isCustomBhk) payload.customBhk = Number(customBhk);
          else payload.bhk = Number(bhk);
        }

        if (selectedCategory === "Lands") {
          if (subcategory === "Plots") {
            payload.siteSize = siteSize;
            payload.siteFacing = siteFacing;
          } else {
            payload.acres = Number(acres);
          }
        } else if (selectedCategory === "Industrial") {
          if (subcategory === "Industrial Site") {
            payload.siteSize = siteSize;
            payload.siteFacing = siteFacing;
          }
          payload.industrialArea = industrialAreaName;
        } else if (selectedCategory === "Commercial") {
          if (subcategory === "Hotel") payload.rooms = Number(hotelRooms);
          else if (subcategory === "Land") {
            payload.siteSize = landSize;
            payload.siteFacing = siteFacing;
          }
        }

        const res = await fetch("/api/requirements", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });

        const data = await res.json();
        if (res.ok) {
          setIsPopupOpen(false);
          setSubmissionSuccess({
            type: "requirement",
            idOrCode: data.requirementCode || data.requirement?.requirementCode,
            message: `Your ${service} requirement has been registered! Our matching engine will automatically connect you with verified properties.`,
          });
          loadShowcaseData();
        } else {
          setFormErrors({ submit: data.error || "Failed to submit requirement." });
        }
      }
    } catch (err: any) {
      setFormErrors({ submit: err.message || "An unexpected error occurred during submission." });
    } finally {
      setSubmitting(false);
    }
  };

  const formatPrice = (val: number) => {
    if (!val) return "Price on Request";
    if (val >= 10000000) return `₹${(val / 10000000).toFixed(2)} Cr`;
    if (val >= 100000) return `₹${(val / 100000).toFixed(2)} Lac`;
    return `₹${val.toLocaleString("en-IN")}`;
  };

  return (
    <div className="min-h-screen bg-secondary flex flex-col font-sans">
      <Navbar />

      {/* Hero Header */}
      <div className="bg-gradient-to-r from-slate-950 via-[#0B132B] to-[#0A1128] text-white border-b border-slate-800 py-12 px-5 md:px-8">
        <div className="max-w-6xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/30 text-[#D4AF37] text-xs font-mono font-bold tracking-widest uppercase">
            <Sparkles className="w-3.5 h-3.5" /> RE-Services &bull; {service.toUpperCase()}
          </div>
          
          <h1 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-white">
            {service} Solutions Desk
          </h1>
          
          <p className="text-slate-300 text-sm sm:text-base max-w-3xl leading-relaxed font-normal">
            {isLeasing 
              ? "Long-term commercial, industrial, and residential leasing. Complete contract drafting, legal verification, and corporate lessee onboarding."
              : "Verified rental homes, apartments, land, and workspaces. Zero brokerage assistance, verified tenants, and automated agreement execution."}
          </p>

          {/* Workflow Toggle Bar */}
          <div className="pt-2 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setSubmissionWorkflow("ad_posting")}
              className={`px-5 py-2.5 rounded-full text-xs font-bold transition flex items-center gap-2 shadow-xs cursor-pointer ${
                submissionWorkflow === "ad_posting"
                  ? "bg-[#D4AF37] text-slate-950 shadow-md font-extrabold"
                  : "bg-slate-900 text-slate-300 hover:text-white border border-slate-700"
              }`}
            >
              <ListPlus className="w-4 h-4" />
              <span>Ad Posting &bull; Property Available</span>
            </button>

            <button
              type="button"
              onClick={() => setSubmissionWorkflow("looking_for")}
              className={`px-5 py-2.5 rounded-full text-xs font-bold transition flex items-center gap-2 shadow-xs cursor-pointer ${
                submissionWorkflow === "looking_for"
                  ? "bg-[#D4AF37] text-slate-950 shadow-md font-extrabold"
                  : "bg-slate-900 text-slate-300 hover:text-white border border-slate-700"
              }`}
            >
              <Search className="w-4 h-4" />
              <span>Looking For &bull; Property Requirement</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Workflow Builder */}
      <main className="flex-1 w-full">
        <InnerDynamicLayout page="inner" maxWidth="max-w-[1440px]" initialAds={initialAds} initialTestMode={initialTestMode}>
        
        {/* Step 1: Main Category Selection */}
        <div className="bg-white border border-line rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
          <div className="flex items-center justify-between border-b border-line pb-4">
            <div>
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#D4AF37]">
                Step 1 of 3
              </span>
              <h2 className="font-serif text-xl sm:text-2xl font-bold text-primary">
                Select Main Category &amp; Subcategory
              </h2>
            </div>
            <span className="text-xs font-mono text-slate-400 bg-secondary px-3 py-1 rounded-full border border-line">
              Mode: <strong className="text-primary">{submissionWorkflow === "ad_posting" ? "Ad Posting" : "Looking For"}</strong>
            </span>
          </div>

          {/* 4 Main Categories in Exact Order: House, Lands, Industrial, Commercial */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {(["House", "Lands", "Industrial", "Commercial"] as MainCategory[]).map((cat) => {
              const isSelected = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => handleCategoryChange(cat)}
                  className={`p-4 rounded-2xl border text-left transition flex flex-col justify-between h-24 cursor-pointer ${
                    isSelected
                      ? "bg-slate-900 text-white border-slate-800 shadow-md ring-2 ring-[#D4AF37]/50"
                      : "bg-paper text-slate-700 border-line hover:border-slate-300 hover:bg-slate-50"
                  }`}
                >
                  <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#D4AF37]">
                    Category
                  </span>
                  <div className="font-serif font-bold text-base sm:text-lg flex items-center justify-between">
                    <span>{cat}</span>
                    {isSelected && <Check className="w-4 h-4 text-[#D4AF37]" />}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Subcategories Selector */}
          <div className="space-y-3 pt-2">
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
              {selectedCategory} Subcategories
            </label>
            <div className="flex flex-wrap gap-2.5">
              {CATEGORIES_CONFIG[selectedCategory].subcategories.map((sub) => {
                const isSubSelected = subcategory === sub;
                return (
                  <button
                    key={sub}
                    type="button"
                    onClick={() => setSubcategory(sub)}
                    className={`px-4 py-2 rounded-xl text-xs font-bold transition border cursor-pointer ${
                      isSubSelected
                        ? "bg-[#D4AF37] text-slate-950 border-[#D4AF37] shadow-xs"
                        : "bg-paper text-slate-600 border-line hover:bg-slate-100 hover:text-primary"
                    }`}
                  >
                    {sub}
                  </button>
                );
              })}
            </div>
          </div>

          {/* BHK Selection (Only for House subcategories except Studio Apartment) */}
          {selectedCategory === "House" && subcategory !== "Studio Apartment" && (
            <div className="space-y-3 pt-4 border-t border-line">
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                Select Configuration (BHK)
              </label>
              <div className="flex flex-wrap items-center gap-3">
                {["1", "2", "3"].map((val) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => {
                      setBhk(val);
                      setIsCustomBhk(false);
                      setFormErrors((prev) => ({ ...prev, customBhk: "" }));
                    }}
                    className={`px-4 py-2 rounded-xl text-xs font-bold transition border cursor-pointer ${
                      !isCustomBhk && bhk === val
                        ? "bg-slate-900 text-white border-slate-800"
                        : "bg-paper text-slate-600 border-line hover:bg-slate-100"
                    }`}
                  >
                    {val} BHK
                  </button>
                ))}

                {/* Custom BHK Pill (4 to 9 only) */}
                <button
                  type="button"
                  onClick={() => setIsCustomBhk(true)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition border cursor-pointer ${
                    isCustomBhk
                      ? "bg-slate-900 text-white border-slate-800"
                      : "bg-paper text-slate-600 border-line hover:bg-slate-100"
                  }`}
                >
                  Custom BHK
                </button>

                {isCustomBhk && (
                  <div className="flex items-center gap-2 animate-in fade-in">
                    <input
                      type="number"
                      min={4}
                      max={9}
                      value={customBhk}
                      onChange={(e) => setCustomBhk(e.target.value)}
                      placeholder="Enter 4 to 9"
                      className="w-28 px-3 py-2 rounded-xl border border-line bg-paper text-xs text-primary font-bold focus:outline-none focus:ring-1 focus:ring-accent"
                    />
                    <span className="text-[11px] text-slate-500 font-medium">BHK (values 4-9)</span>
                  </div>
                )}
              </div>

              {formErrors.customBhk && (
                <p className="text-xs text-red-600 font-semibold">{formErrors.customBhk}</p>
              )}
            </div>
          )}
        </div>

        {/* Step 2: City & Location Input */}
        <div className="bg-white border border-line rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
          <div className="border-b border-line pb-4">
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#D4AF37]">
              Step 2 of 3
            </span>
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-primary">
              City &amp; Locality Name
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Specify where the property is located or where you are looking for property in.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-bold text-primary uppercase tracking-wider mb-1.5">
                City Name <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="e.g. Bangalore, Mumbai, Delhi, Dharwad"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-line bg-paper text-xs font-medium text-primary focus:outline-none focus:ring-1 focus:ring-accent"
                />
              </div>
              {formErrors.city && (
                <p className="text-xs text-red-600 font-semibold mt-1">{formErrors.city}</p>
              )}
            </div>

            <div>
              <label className="block text-xs font-bold text-primary uppercase tracking-wider mb-1.5">
                Location / Locality Name <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <Compass className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="e.g. Indiranagar, Whitefield, Bandra, Rajatgiri"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-line bg-paper text-xs font-medium text-primary focus:outline-none focus:ring-1 focus:ring-accent"
                />
              </div>
              {formErrors.location && (
                <p className="text-xs text-red-600 font-semibold mt-1">{formErrors.location}</p>
              )}
            </div>
          </div>

          {/* Action Row */}
          <div className="pt-4 border-t border-line">
            {/* Primary Action Button */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-xs text-slate-500 text-center sm:text-left">
                {submissionWorkflow === "looking_for" ? (
                  <span>Ready to submit your requirement? Open the form to specify budget, tenant details &amp; preferences.</span>
                ) : (
                  <span>Ready to post your property advertisement? Open the form to specify pricing, specs &amp; owner details.</span>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto justify-end">
                <button
                  type="button"
                  onClick={() => handleOpenPopup()}
                  className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-[#D4AF37] hover:bg-amber-500 text-slate-950 font-bold text-xs uppercase tracking-wider transition shadow-md flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Continue to {submissionWorkflow === "ad_posting" ? "Ad Details" : "Requirement Details"}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Success Confirmation Banner */}
        {submissionSuccess && (
          <div className="p-6 rounded-3xl bg-emerald-50 border border-emerald-200 text-emerald-950 space-y-3 animate-in fade-in">
            <div className="flex items-center gap-2.5 text-emerald-800 font-bold text-base">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
              <span>Submission Confirmed!</span>
            </div>
            <p className="text-xs leading-relaxed text-emerald-900">
              {submissionSuccess.message}
            </p>
            <div className="font-mono text-xs bg-white/80 p-3 rounded-xl border border-emerald-300 inline-block">
              {submissionSuccess.type === "ad" ? "Property Reference ID:" : "Requirement Code:"}{" "}
              <strong className="text-emerald-700">{submissionSuccess.idOrCode}</strong>
            </div>
            <div className="pt-1">
              <button
                type="button"
                onClick={() => setSubmissionSuccess(null)}
                className="text-xs font-bold text-emerald-800 underline cursor-pointer"
              >
                Dismiss notification
              </button>
            </div>
          </div>
        )}

        {/* Live Marketplace & Requirements Showcase Section */}
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-line pb-4">
            <div>
              <h3 className="font-serif text-2xl font-bold text-primary">
                Live {service} Listings &amp; Requirements
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Explore active property advertisements and verified seeker requirements for {subcategory} in {city || "India"}.
              </p>
            </div>

            {/* Tab switch with Property Ads, Requirements, and "Ad and Requirement" */}
            <div className="flex items-center gap-2 bg-paper p-1 rounded-2xl border border-line flex-wrap">
              <button
                type="button"
                onClick={() => setShowcaseTab("available")}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                  showcaseTab === "available"
                    ? "bg-white text-primary shadow-xs"
                    : "text-slate-500 hover:text-primary"
                }`}
              >
                Property Ads
              </button>
              <button
                type="button"
                onClick={() => setShowcaseTab("requirements")}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                  showcaseTab === "requirements"
                    ? "bg-white text-primary shadow-xs"
                    : "text-slate-500 hover:text-primary"
                }`}
              >
                Requirements
              </button>
              <button
                type="button"
                onClick={() => setShowcaseTab("both")}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                  showcaseTab === "both"
                    ? "bg-white text-primary shadow-xs"
                    : "text-slate-500 hover:text-primary"
                }`}
              >
                Ad and Requirement
              </button>
              {isLoggedIn && (
                <button
                  type="button"
                  onClick={() => setShowcaseTab("mine")}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                    showcaseTab === "mine"
                      ? "bg-white text-primary shadow-xs"
                      : "text-slate-500 hover:text-primary"
                  }`}
                >
                  My Submissions
                </button>
              )}
            </div>
          </div>

          {/* Listings Cards Grid */}
          {loadingData ? (
            <div className="py-12 text-center text-slate-400">
              <RefreshCw className="w-6 h-6 animate-spin text-accent mx-auto mb-2" />
              <p className="text-xs">Loading data...</p>
            </div>
          ) : showcaseTab === "available" ? (
            showcaseProperties.length === 0 ? (
              <div className="bg-white border border-line rounded-3xl p-10 text-center text-slate-400 space-y-2">
                <Home className="w-8 h-8 mx-auto text-slate-300" />
                <p className="font-bold text-slate-600 text-sm">No properties listed yet for {subcategory}.</p>
                <p className="text-xs max-w-md mx-auto">
                  Be the first to post a property available for {service.toLowerCase()}!
                </p>
                <button
                  type="button"
                  onClick={() => handleOpenPopup("ad_posting")}
                  className="mt-3 px-5 py-2.5 rounded-full bg-[#D4AF37] text-slate-950 font-bold text-xs cursor-pointer"
                >
                  Post Property for {service}
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {showcaseProperties.map((prop) => (
                  <div key={prop.id} className="bg-white border border-line rounded-3xl overflow-hidden shadow-xs hover:shadow-md transition flex flex-col justify-between">
                    <div className="p-5 space-y-3">
                      <div className="flex items-center justify-between text-[10px] font-mono font-bold uppercase tracking-wider text-[#D4AF37]">
                        <span>{prop.subcategory} &bull; {service} Ad</span>
                        <span className="text-slate-400">{prop.status}</span>
                      </div>
                      <h4 className="font-bold text-primary text-sm line-clamp-1">{prop.title}</h4>
                      <div className="text-base font-bold text-emerald-700">
                        {isLeasing ? `Lease: ${formatPrice(prop.price)}` : `Rent: ${formatPrice(prop.monthlyRent || prop.price)} / month`}
                      </div>
                      {!isLeasing && prop.securityDeposit && (
                        <p className="text-[11px] text-slate-500 font-mono">
                          Fixed Deposit: {formatPrice(prop.securityDeposit)}
                        </p>
                      )}
                      <div className="flex items-center gap-1 text-xs text-slate-500">
                        <MapPin className="w-3.5 h-3.5 text-accent shrink-0" />
                        <span className="truncate">{prop.locality?.name || prop.fullAddress}, {prop.city?.name}</span>
                      </div>
                    </div>
                    <div className="p-4 bg-paper border-t border-line flex items-center justify-between text-xs">
                      <span className="text-slate-500 font-mono text-[10px]">
                        Owner: {prop.ownerType || "Individual"}
                      </span>
                      <Link href={`/properties/${prop.id}`} className="font-bold text-accent hover:underline inline-flex items-center gap-1">
                        <span>View Details</span>
                        <ArrowRight className="w-3 h-3" />
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            )
          ) : showcaseTab === "requirements" ? (
            showcaseRequirements.length === 0 ? (
              <div className="bg-white border border-line rounded-3xl p-10 text-center text-slate-400 space-y-2">
                <Search className="w-8 h-8 mx-auto text-slate-300" />
                <p className="font-bold text-slate-600 text-sm">No active requirements posted yet for {subcategory}.</p>
                <p className="text-xs max-w-md mx-auto">
                  Submit what you are looking for, and our matching engine will notify you when matching properties appear!
                </p>
                <button
                  type="button"
                  onClick={() => handleOpenPopup("looking_for")}
                  className="mt-3 px-5 py-2.5 rounded-full bg-[#D4AF37] text-slate-950 font-bold text-xs cursor-pointer"
                >
                  Post {service} Requirement
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {showcaseRequirements.map((req) => (
                  <div key={req.id} className="bg-white border border-line rounded-3xl p-5 shadow-xs space-y-3 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between text-[10px] font-mono font-bold text-accent">
                        <span>{req.requirementCode} &bull; Requirement</span>
                        <span className="text-slate-400">{new Date(req.createdAt).toLocaleDateString("en-IN")}</span>
                      </div>
                      <h4 className="font-bold text-primary text-sm mt-1">
                        {req.subcategory} {req.bhk ? `(${req.bhk} BHK)` : req.customBhk ? `(${req.customBhk} BHK)` : ""}
                      </h4>
                      <div className="flex items-center gap-1 text-xs text-slate-500 mt-1">
                        <MapPin className="w-3.5 h-3.5 text-accent shrink-0" />
                        <span>{req.location}, {req.city}</span>
                      </div>
                      {req.specifications?.budget && (
                        <p className="text-xs font-bold text-emerald-700 mt-1">
                          Budget: {formatPrice(Number(req.specifications.budget))} {isLeasing ? "" : "/ month"}
                        </p>
                      )}
                    </div>
                    <div className="pt-2 border-t border-line flex items-center justify-between text-[11px] text-slate-500">
                      <span>Seeker: {req.userName || "Verified Client"}</span>
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-slate-100 text-slate-700">
                        {req.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )
          ) : showcaseTab === "both" ? (
            /* Option: Ad and Requirement (Combined Live Showcase) */
            <div className="space-y-8">
              {showcaseProperties.length === 0 && showcaseRequirements.length === 0 ? (
                <div className="bg-white border border-line rounded-3xl p-10 text-center text-slate-400 space-y-3">
                  <Sparkles className="w-8 h-8 mx-auto text-[#D4AF37]" />
                  <p className="font-bold text-slate-700 text-sm">No Ads or Requirements posted yet for {subcategory}.</p>
                  <p className="text-xs max-w-md mx-auto">
                    Start by posting a property ad or submitting a requirement to trigger auto-matching.
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => handleOpenPopup("ad_posting")}
                      className="px-5 py-2.5 rounded-full bg-[#D4AF37] text-slate-950 font-bold text-xs cursor-pointer shadow-xs"
                    >
                      Post Property Ad
                    </button>
                    <button
                      type="button"
                      onClick={() => handleOpenPopup("looking_for")}
                      className="px-5 py-2.5 rounded-full bg-slate-900 text-white font-bold text-xs cursor-pointer shadow-xs"
                    >
                      Post Requirement
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  {/* Subsection 1: Property Ads */}
                  <div className="space-y-4">
                    <div className="flex items-center justify-between border-b border-line pb-2">
                      <div className="flex items-center gap-2">
                        <Building2 className="w-4 h-4 text-[#D4AF37]" />
                        <h4 className="font-serif font-bold text-base text-primary">
                          Verified Property Ads ({showcaseProperties.length})
                        </h4>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleOpenPopup("ad_posting")}
                        className="text-xs font-bold text-accent hover:underline inline-flex items-center gap-1"
                      >
                        <span>+ Post Property Ad</span>
                      </button>
                    </div>

                    {showcaseProperties.length === 0 ? (
                      <p className="text-xs text-slate-400 italic">No property ads found for {subcategory}.</p>
                    ) : (
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {showcaseProperties.map((prop) => (
                          <div key={prop.id} className="bg-white border border-line rounded-3xl overflow-hidden shadow-xs hover:shadow-md transition flex flex-col justify-between">
                            <div className="p-5 space-y-3">
                              <div className="flex items-center justify-between text-[10px] font-mono font-bold uppercase tracking-wider text-[#D4AF37]">
                                <span>{prop.subcategory} &bull; Property Ad</span>
                                <span className="text-slate-400">{prop.status}</span>
                              </div>
                              <h4 className="font-bold text-primary text-sm line-clamp-1">{prop.title}</h4>
                              <div className="text-base font-bold text-emerald-700">
                                {isLeasing ? `Lease: ${formatPrice(prop.price)}` : `Rent: ${formatPrice(prop.monthlyRent || prop.price)} / month`}
                              </div>
                              <div className="flex items-center gap-1 text-xs text-slate-500">
                                <MapPin className="w-3.5 h-3.5 text-accent shrink-0" />
                                <span className="truncate">{prop.locality?.name || prop.fullAddress}, {prop.city?.name}</span>
                              </div>
                            </div>
                            <div className="p-4 bg-paper border-t border-line flex items-center justify-between text-xs">
                              <span className="text-slate-500 font-mono text-[10px]">
                                Owner: {prop.ownerType || "Individual"}
                              </span>
                              <Link href={`/properties/${prop.id}`} className="font-bold text-accent hover:underline inline-flex items-center gap-1">
                                <span>View Details</span>
                                <ArrowRight className="w-3 h-3" />
                              </Link>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Subsection 2: Requirements */}
                  <div className="space-y-4 pt-4 border-t border-line">
                    <div className="flex items-center justify-between border-b border-line pb-2">
                      <div className="flex items-center gap-2">
                        <UserCheck className="w-4 h-4 text-[#D4AF37]" />
                        <h4 className="font-serif font-bold text-base text-primary">
                          Active Seeker Requirements ({showcaseRequirements.length})
                        </h4>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleOpenPopup("looking_for")}
                        className="text-xs font-bold text-accent hover:underline inline-flex items-center gap-1"
                      >
                        <span>+ Post Requirement</span>
                      </button>
                    </div>

                    {showcaseRequirements.length === 0 ? (
                      <p className="text-xs text-slate-400 italic">No seeker requirements found for {subcategory}.</p>
                    ) : (
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {showcaseRequirements.map((req) => (
                          <div key={req.id} className="bg-white border border-line rounded-3xl p-5 shadow-xs space-y-3 flex flex-col justify-between">
                            <div>
                              <div className="flex items-center justify-between text-[10px] font-mono font-bold text-accent">
                                <span>{req.requirementCode} &bull; Requirement</span>
                                <span className="text-slate-400">{new Date(req.createdAt).toLocaleDateString("en-IN")}</span>
                              </div>
                              <h4 className="font-bold text-primary text-sm mt-1">
                                {req.subcategory} {req.bhk ? `(${req.bhk} BHK)` : req.customBhk ? `(${req.customBhk} BHK)` : ""}
                              </h4>
                              <div className="flex items-center gap-1 text-xs text-slate-500 mt-1">
                                <MapPin className="w-3.5 h-3.5 text-accent shrink-0" />
                                <span>{req.location}, {req.city}</span>
                              </div>
                              {req.specifications?.budget && (
                                <p className="text-xs font-bold text-emerald-700 mt-1">
                                  Budget: {formatPrice(Number(req.specifications.budget))} {isLeasing ? "" : "/ month"}
                                </p>
                              )}
                            </div>
                            <div className="pt-2 border-t border-line flex items-center justify-between text-[11px] text-slate-500">
                              <span>Seeker: {req.userName || "Verified Client"}</span>
                              <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-slate-100 text-slate-700">
                                {req.status}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </>
              )}
            </div>
          ) : (
            /* My Submissions Tab */
            userSubmissions.length === 0 ? (
              <div className="bg-white border border-line rounded-3xl p-10 text-center text-slate-400 space-y-2">
                <FileText className="w-8 h-8 mx-auto text-slate-300" />
                <p className="font-bold text-slate-600 text-sm">No submissions recorded for your account yet.</p>
                <p className="text-xs max-w-md mx-auto">
                  Properties and requirements you submit while logged in will appear here.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {userSubmissions.map((item) => (
                  <div key={item.id} className="bg-white border border-line rounded-3xl p-5 shadow-xs space-y-3">
                    <div className="flex items-center justify-between text-[10px] font-mono font-bold uppercase tracking-wider text-[#D4AF37]">
                      <span>{item.subcategory}</span>
                      <span className="text-slate-400">{item.status}</span>
                    </div>
                    <h4 className="font-bold text-primary text-sm">{item.title || item.subcategory}</h4>
                    <div className="text-sm font-bold text-emerald-700">
                      {item.price ? formatPrice(item.price) : "Requirement"}
                    </div>
                    <div className="text-[11px] text-slate-500">
                      Submitted: {new Date(item.createdAt).toLocaleDateString("en-IN")}
                    </div>
                  </div>
                ))}
              </div>
            )
          )}

        </div>

        </InnerDynamicLayout>
      </main>

      {/* ───────────────────────────────────────────────────────────── */}
      {/* POPUP SUBMISSION MODAL                                        */}
      {/* ───────────────────────────────────────────────────────────── */}
      {isPopupOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs overflow-y-auto">
          <div className="bg-white border border-line rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl relative text-left my-8 max-h-[90vh] overflow-y-auto">
            
            <button
              onClick={() => setIsPopupOpen(false)}
              className="absolute top-5 right-5 text-slate-400 hover:text-slate-600 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="mb-6 border-b border-line pb-4">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/30 text-[#D4AF37] text-[10px] font-mono font-bold uppercase tracking-wider mb-2">
                {service} &bull; {submissionWorkflow === "ad_posting" ? "Ad Posting (Property Available)" : "Looking For (Requirement)"}
              </div>
              <h3 className="font-serif text-2xl font-bold text-primary">
                {submissionWorkflow === "ad_posting" 
                  ? `Submit ${subcategory} Available for ${service}`
                  : `Submit ${service} Requirement: ${subcategory}`}
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                Location: <strong>{location}, {city}</strong> {selectedCategory === "House" && subcategory !== "Studio Apartment" ? `(${isCustomBhk ? customBhk : bhk} BHK)` : ""}
              </p>
            </div>

            {formErrors.submit && (
              <div className="mb-4 p-4 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
                <span>{formErrors.submit}</span>
              </div>
            )}

            {/* TWO SEPARATE BUTTONS OPTION (FROM PIC 1) INSIDE POPUP (PIC 2) */}
            <div className="mb-5 p-4 sm:p-5 rounded-2xl bg-slate-900 text-white border border-slate-800 shadow-md space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 border-b border-slate-800 pb-2.5">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#D4AF37]" />
                  <span className="font-serif font-bold text-sm text-white">
                    Option: Ad or Requirement
                  </span>
                </div>
                <span className="text-[11px] text-slate-400 font-mono">
                  Two separate buttons to choose if it is an AD or a REQUIREMENT
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {/* Button 1: AD */}
                <button
                  type="button"
                  onClick={() => setSubmissionWorkflow("ad_posting")}
                  className={`p-3.5 rounded-xl border text-left transition flex items-center justify-between cursor-pointer group ${
                    submissionWorkflow === "ad_posting"
                      ? "bg-[#D4AF37] text-slate-950 border-[#D4AF37] shadow-lg ring-2 ring-white/30"
                      : "bg-slate-800/90 hover:bg-slate-800 text-white border-slate-700 hover:border-slate-500"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-9 h-9 rounded-lg flex items-center justify-center transition shrink-0 ${
                      submissionWorkflow === "ad_posting"
                        ? "bg-slate-950 text-[#D4AF37]"
                        : "bg-slate-900 text-[#D4AF37] group-hover:scale-105"
                    }`}>
                      <Building2 className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-[11px] font-mono font-extrabold uppercase tracking-wider">
                          BUTTON 1: AD
                        </span>
                        {submissionWorkflow === "ad_posting" && (
                          <span className="px-2 py-0.5 rounded-full text-[9px] font-bold bg-slate-950 text-[#D4AF37]">
                            Selected
                          </span>
                        )}
                      </div>
                      <div className="text-xs font-semibold opacity-90 mt-0.5 leading-tight">
                        Post Property Ad (Property Available)
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 text-[11px] font-bold shrink-0 ml-2">
                    <span className="hidden sm:inline">{submissionWorkflow === "ad_posting" ? "Continue as Ad" : "Switch to Ad"}</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </button>

                {/* Button 2: REQUIREMENT */}
                <button
                  type="button"
                  onClick={() => setSubmissionWorkflow("looking_for")}
                  className={`p-3.5 rounded-xl border text-left transition flex items-center justify-between cursor-pointer group ${
                    submissionWorkflow === "looking_for"
                      ? "bg-[#D4AF37] text-slate-950 border-[#D4AF37] shadow-lg ring-2 ring-white/30"
                      : "bg-slate-800/90 hover:bg-slate-800 text-white border-slate-700 hover:border-slate-500"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-9 h-9 rounded-lg flex items-center justify-center transition shrink-0 ${
                      submissionWorkflow === "looking_for"
                        ? "bg-slate-950 text-[#D4AF37]"
                        : "bg-slate-900 text-[#D4AF37] group-hover:scale-105"
                    }`}>
                      <UserCheck className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-[11px] font-mono font-extrabold uppercase tracking-wider">
                          BUTTON 2: REQUIREMENT
                        </span>
                        {submissionWorkflow === "looking_for" && (
                          <span className="px-2 py-0.5 rounded-full text-[9px] font-bold bg-slate-950 text-[#D4AF37]">
                            Selected
                          </span>
                        )}
                      </div>
                      <div className="text-xs font-semibold opacity-90 mt-0.5 leading-tight">
                        Submit Requirement (Looking For)
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 text-[11px] font-bold shrink-0 ml-2">
                    <span className="hidden sm:inline">{submissionWorkflow === "looking_for" ? "Continue as Req" : "Switch to Req"}</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </button>
              </div>
            </div>

            <form onSubmit={handleSubmitForm} className="space-y-5 text-xs">
              
              {/* Financials Section */}
              <div className="bg-paper p-4 rounded-2xl border border-line space-y-4">
                <h4 className="font-bold text-primary uppercase tracking-wider text-[11px] flex items-center gap-1.5 text-[#D4AF37]">
                  <DollarSign className="w-4 h-4" /> Financial Terms ({service})
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-bold text-primary mb-1">
                      {isLeasing 
                        ? (submissionWorkflow === "ad_posting" ? "Lease Amount (INR) *" : "Expected Lease Budget (INR) *")
                        : (submissionWorkflow === "ad_posting" ? "Rental Price per Month (INR) *" : "Expected Monthly Rental Budget (INR) *")}
                    </label>
                    <input
                      type="number"
                      min={0}
                      value={priceOrBudget}
                      onChange={(e) => setPriceOrBudget(e.target.value)}
                      placeholder={isLeasing ? "e.g. 5000000" : "e.g. 35000"}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-line bg-white text-primary text-xs focus:ring-1 focus:ring-accent"
                    />
                    {formErrors.priceOrBudget && (
                      <p className="text-red-600 font-semibold mt-1">{formErrors.priceOrBudget}</p>
                    )}
                  </div>

                  {/* Fixed Deposit: ONLY for Renting! Strictly NEVER displayed or required for Leasing */}
                  {!isLeasing ? (
                    <div>
                      <label className="block font-bold text-primary mb-1">
                        {submissionWorkflow === "ad_posting" ? "Fixed Deposit (INR)" : "Expected Fixed Deposit (INR)"}
                      </label>
                      <input
                        type="number"
                        min={0}
                        value={fixedDeposit}
                        onChange={(e) => setFixedDeposit(e.target.value)}
                        placeholder="e.g. 150000"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-line bg-white text-primary text-xs focus:ring-1 focus:ring-accent"
                      />
                      <span className="text-[10px] text-slate-400">Security deposit refundable at end of tenancy</span>
                    </div>
                  ) : (
                    <div className="flex items-center text-slate-400 italic text-[11px] pt-4">
                      ℹ Fixed deposit does not apply to corporate lease contracts.
                    </div>
                  )}
                </div>
              </div>

              {/* Category-Specific Fields */}
              {selectedCategory === "House" && (
                <div className="space-y-4">
                  <div className="grid grid-cols-3 gap-3">
                    <div>
                      <label className="block font-bold text-slate-700 mb-1">Carpet Area (sq ft)</label>
                      <input
                        type="number"
                        value={carpetArea}
                        onChange={(e) => setCarpetArea(e.target.value)}
                        placeholder="e.g. 1200"
                        className="w-full p-2.5 rounded-xl border border-line bg-paper text-xs"
                      />
                    </div>
                    <div>
                      <label className="block font-bold text-slate-700 mb-1">Built-up Area</label>
                      <input
                        type="number"
                        value={builtUpArea}
                        onChange={(e) => setBuiltUpArea(e.target.value)}
                        placeholder="e.g. 1400"
                        className="w-full p-2.5 rounded-xl border border-line bg-paper text-xs"
                      />
                    </div>
                    <div>
                      <label className="block font-bold text-slate-700 mb-1">Super Built-up</label>
                      <input
                        type="number"
                        value={superBuiltUpArea}
                        onChange={(e) => setSuperBuiltUpArea(e.target.value)}
                        placeholder="e.g. 1650"
                        className="w-full p-2.5 rounded-xl border border-line bg-paper text-xs"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-bold text-slate-700 mb-1">Furnishing Status</label>
                      <select
                        value={furnishingStatus}
                        onChange={(e) => setFurnishingStatus(e.target.value)}
                        className="w-full p-2.5 rounded-xl border border-line bg-paper text-xs font-medium"
                      >
                        {FURNISHING_OPTIONS.map((f) => (
                          <option key={f} value={f}>{f}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block font-bold text-slate-700 mb-1">Tenant Type</label>
                      <select
                        value={tenantType}
                        onChange={(e) => setTenantType(e.target.value)}
                        className="w-full p-2.5 rounded-xl border border-line bg-paper text-xs font-medium"
                      >
                        {TENANT_TYPES_HOUSE.map((t) => (
                          <option key={t} value={t}>{t}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>
              )}

              {/* Lands Fields */}
              {selectedCategory === "Lands" && (
                <div className="space-y-4">
                  {subcategory === "Plots" ? (
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div>
                        <label className="block font-bold text-slate-700 mb-1">Site Size *</label>
                        <input
                          type="text"
                          value={siteSize}
                          onChange={(e) => setSiteSize(e.target.value)}
                          placeholder="e.g. 30x40, 40x60"
                          className="w-full p-2.5 rounded-xl border border-line bg-paper text-xs"
                        />
                      </div>
                      <div>
                        <label className="block font-bold text-slate-700 mb-1">Site Facing</label>
                        <select
                          value={siteFacing}
                          onChange={(e) => setSiteFacing(e.target.value)}
                          className="w-full p-2.5 rounded-xl border border-line bg-paper text-xs"
                        >
                          <option value="">Any / Select</option>
                          {FACING_OPTIONS.map((f) => (
                            <option key={f} value={f}>{f}</option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block font-bold text-slate-700 mb-1">Layout Name</label>
                        <input
                          type="text"
                          value={layoutName}
                          onChange={(e) => setLayoutName(e.target.value)}
                          placeholder="e.g. BDA Layout"
                          className="w-full p-2.5 rounded-xl border border-line bg-paper text-xs"
                        />
                      </div>
                    </div>
                  ) : (
                    <div>
                      <label className="block font-bold text-slate-700 mb-1">Number of Acres *</label>
                      <input
                        type="number"
                        step="0.01"
                        value={acres}
                        onChange={(e) => setAcres(e.target.value)}
                        placeholder="e.g. 5.5"
                        className="w-full p-2.5 rounded-xl border border-line bg-paper text-xs"
                      />
                      {formErrors.acres && (
                        <p className="text-red-600 font-semibold mt-1">{formErrors.acres}</p>
                      )}
                    </div>
                  )}

                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Tenant Usage Type</label>
                    <select
                      value={tenantUsageType}
                      onChange={(e) => setTenantUsageType(e.target.value)}
                      className="w-full p-2.5 rounded-xl border border-line bg-paper text-xs"
                    >
                      {TENANT_USAGE_TYPES_LANDS.map((u) => (
                        <option key={u} value={u}>{u}</option>
                      ))}
                    </select>
                  </div>
                </div>
              )}

              {/* Industrial Fields */}
              {selectedCategory === "Industrial" && (
                <div className="space-y-4">
                  {subcategory === "Industrial Site" && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block font-bold text-slate-700 mb-1">Site Size *</label>
                        <input
                          type="text"
                          value={siteSize}
                          onChange={(e) => setSiteSize(e.target.value)}
                          placeholder="e.g. 10000 sq ft"
                          className="w-full p-2.5 rounded-xl border border-line bg-paper text-xs"
                        />
                      </div>
                      <div>
                        <label className="block font-bold text-slate-700 mb-1">Site Facing</label>
                        <select
                          value={siteFacing}
                          onChange={(e) => setSiteFacing(e.target.value)}
                          className="w-full p-2.5 rounded-xl border border-line bg-paper text-xs"
                        >
                          <option value="">Any / Select</option>
                          {FACING_OPTIONS.map((f) => (
                            <option key={f} value={f}>{f}</option>
                          ))}
                        </select>
                      </div>
                    </div>
                  )}

                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Industrial Area Name</label>
                    <input
                      type="text"
                      value={industrialAreaName}
                      onChange={(e) => setIndustrialAreaName(e.target.value)}
                      placeholder="e.g. Peenya, Bommasandra, Belur Industrial Area"
                      className="w-full p-2.5 rounded-xl border border-line bg-paper text-xs"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Tenant Usage Type</label>
                    <select
                      value={tenantUsageType}
                      onChange={(e) => setTenantUsageType(e.target.value)}
                      className="w-full p-2.5 rounded-xl border border-line bg-paper text-xs"
                    >
                      {TENANT_USAGE_TYPES_INDUSTRIAL.map((u) => (
                        <option key={u} value={u}>{u}</option>
                      ))}
                    </select>
                  </div>
                </div>
              )}

              {/* Commercial Fields */}
              {selectedCategory === "Commercial" && (
                <div className="space-y-4">
                  {subcategory === "Hotel" && (
                    <div>
                      <label className="block font-bold text-slate-700 mb-1">
                        {submissionWorkflow === "ad_posting" ? "Number of Rooms Available *" : "Expected Number of Rooms *"}
                      </label>
                      <input
                        type="number"
                        min={1}
                        value={hotelRooms}
                        onChange={(e) => setHotelRooms(e.target.value)}
                        placeholder="e.g. 24"
                        className="w-full p-2.5 rounded-xl border border-line bg-paper text-xs"
                      />
                      {formErrors.hotelRooms && (
                        <p className="text-red-600 font-semibold mt-1">{formErrors.hotelRooms}</p>
                      )}
                    </div>
                  )}

                  {subcategory === "Land" && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block font-bold text-slate-700 mb-1">Land Size *</label>
                        <input
                          type="text"
                          value={landSize}
                          onChange={(e) => setLandSize(e.target.value)}
                          placeholder="e.g. 5000 sq ft or 1.2 acres"
                          className="w-full p-2.5 rounded-xl border border-line bg-paper text-xs"
                        />
                      </div>
                      <div>
                        <label className="block font-bold text-slate-700 mb-1">Facing</label>
                        <select
                          value={siteFacing}
                          onChange={(e) => setSiteFacing(e.target.value)}
                          className="w-full p-2.5 rounded-xl border border-line bg-paper text-xs"
                        >
                          <option value="">Any / Select</option>
                          {FACING_OPTIONS.map((f) => (
                            <option key={f} value={f}>{f}</option>
                          ))}
                        </select>
                      </div>
                    </div>
                  )}

                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Tenant Usage Type</label>
                    <select
                      value={tenantUsageType}
                      onChange={(e) => setTenantUsageType(e.target.value)}
                      className="w-full p-2.5 rounded-xl border border-line bg-paper text-xs"
                    >
                      {TENANT_USAGE_TYPES_COMMERCIAL.map((u) => (
                        <option key={u} value={u}>{u}</option>
                      ))}
                    </select>
                  </div>
                </div>
              )}

              {/* Contact Details */}
              <div className="bg-paper p-4 rounded-2xl border border-line space-y-3">
                <h4 className="font-bold text-primary uppercase tracking-wider text-[11px]">
                  Contact Information ({isLoggedIn ? "Prepopulated from Profile" : "Guest Contact"})
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Contact Number *</label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
                      <input
                        type="tel"
                        required
                        value={contactNumber}
                        onChange={(e) => setContactNumber(e.target.value)}
                        placeholder="10-digit mobile number"
                        className="w-full pl-9 pr-3 py-2 rounded-xl border border-line bg-white text-xs font-mono"
                      />
                    </div>
                    {formErrors.contactNumber && (
                      <p className="text-red-600 font-semibold mt-1">{formErrors.contactNumber}</p>
                    )}
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Email Address (Optional)</label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full pl-9 pr-3 py-2 rounded-xl border border-line bg-white text-xs"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Contact Name</label>
                  <input
                    type="text"
                    value={userName}
                    onChange={(e) => setUserName(e.target.value)}
                    placeholder="Your Full Name"
                    className="w-full px-3 py-2 rounded-xl border border-line bg-white text-xs"
                  />
                </div>
              </div>

              {/* Additional Details */}
              <div>
                <label className="block font-bold text-slate-700 mb-1">Additional Details / Notes</label>
                <textarea
                  rows={3}
                  value={additionalDetails}
                  onChange={(e) => setAdditionalDetails(e.target.value)}
                  placeholder="Any specific features, lease duration preferences, or access requirements..."
                  className="w-full p-3 rounded-xl border border-line bg-paper text-xs"
                />
              </div>

              {/* Modal Action Buttons */}
              <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-line">
                <div className="flex items-center gap-2 text-xs text-slate-600">
                  <span className="font-semibold text-[11px]">Selected Mode:</span>
                  <span className="font-mono font-bold px-2.5 py-0.5 rounded-full text-[10px] bg-[#D4AF37]/20 text-slate-950 border border-[#D4AF37]/40 uppercase">
                    {submissionWorkflow === "ad_posting" ? "Ad Posting (Property Available)" : "Requirement (Looking For)"}
                  </span>
                </div>

                <div className="flex items-center gap-2.5 w-full sm:w-auto justify-end">
                  <button
                    type="button"
                    onClick={() => setIsPopupOpen(false)}
                    className="px-5 py-2.5 rounded-full border border-line font-bold text-slate-600 hover:bg-slate-50 cursor-pointer text-xs"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="px-7 py-2.5 rounded-full bg-[#D4AF37] hover:bg-amber-500 text-slate-950 font-bold uppercase tracking-wider text-xs disabled:opacity-50 inline-flex items-center gap-1.5 shadow-md cursor-pointer transition"
                  >
                    {submitting ? (
                      <>
                        <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                        <span>Submitting...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-3.5 h-3.5" />
                        <span>
                          {submissionWorkflow === "ad_posting" 
                            ? `Post Property for ${service}`
                            : `Submit ${service} Requirement`}
                        </span>
                      </>
                    )}
                  </button>
                </div>
              </div>

            </form>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
