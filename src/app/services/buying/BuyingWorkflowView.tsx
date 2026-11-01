"use client";

import React, { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ComingSoonView from "@/components/common/ComingSoonView";
import InnerDynamicLayout from "@/components/ads/InnerDynamicLayout";
import { 
  Home, Map, Building2, Factory, Search, CheckCircle2, 
  AlertCircle, Sparkles, Phone, Mail, ArrowRight, X, 
  MapPin, ShieldCheck, Compass, Info, RefreshCw, Send,
  Building, ChevronRight, Check, UserCheck, Clock, Eye, MessageSquare
} from "lucide-react";

type CategoryType = "houses" | "lands" | "industrial" | "commercial";

interface PropertyMatchResult {
  id: string;
  title: string;
  slug: string;
  price: number | null;
  monthlyRent: number | null;
  carpetArea: number | null;
  plotArea: number | null;
  bhk: number | null;
  city?: { name: string };
  locality?: { name: string };
  images?: { url: string }[];
  propertyType: string;
}

interface PublicRequirement {
  id: string;
  requirementCode: string;
  service: string;
  category: string;
  subcategory: string;
  city: string;
  location: string;
  bhk?: number | null;
  customBhk?: number | null;
  siteSize?: string | null;
  siteFacing?: string | null;
  preferredDeveloper?: string | null;
  acres?: number | null;
  industrialArea?: string | null;
  purpose?: string | null;
  rooms?: number | null;
  additionalDetails?: string | null;
  status: string;
  createdAt: string;
  contactNumber: string;
  email?: string | null;
  userName: string;
}

interface BuyingWorkflowViewProps {
  initialAds?: any[];
  initialTestMode?: boolean;
}

function BuyingWorkflowContent({ initialAds, initialTestMode }: BuyingWorkflowViewProps) {
  const searchParams = useSearchParams();

  const [comingSoonInfo, setComingSoonInfo] = useState<{ isComingSoon: boolean; isHomeOverride: boolean; remarks?: string } | null>(null);

  useEffect(() => {
    async function checkComingSoon() {
      try {
        const res = await fetch("/api/coming-soon/status", { cache: "no-store" });
        if (res.ok) {
          const data = await res.json();
          const info = data.statuses?.["buying"];
          setComingSoonInfo({
            isComingSoon: Boolean(info?.effective),
            isHomeOverride: Boolean(info?.isOverriddenByHome || data.homeOverrideActive),
            remarks: info?.remarks,
          });
        }
      } catch (e) {
        // Fallback
      }
    }
    checkComingSoon();

    const onFocus = () => checkComingSoon();
    window.addEventListener("focus", onFocus);
    return () => window.removeEventListener("focus", onFocus);
  }, []);

  // Step 1: Category
  const [selectedCategory, setSelectedCategory] = useState<CategoryType>(
    (searchParams.get("category") as CategoryType) || "houses"
  );

  // Step 2: Subcategory
  const [subcategory, setSubcategory] = useState<string>("Apartment Flat");

  // Dynamic Form Fields
  const [city, setCity] = useState<string>("");
  const [location, setLocation] = useState<string>("");

  // Houses BHK
  const [bhk, setBhk] = useState<string>("2");
  const [isCustomBhk, setIsCustomBhk] = useState<boolean>(false);
  const [customBhk, setCustomBhk] = useState<string>("");

  // Lands & Industrial Fields
  const [siteSize, setSiteSize] = useState<string>("30x40");
  const [customSiteSize, setCustomSiteSize] = useState<string>("");
  const [facing, setFacing] = useState<string>("");
  const [preferredDeveloper, setPreferredDeveloper] = useState<string>("");
  const [acres, setAcres] = useState<string>("");
  const [industrialArea, setIndustrialArea] = useState<string>("");
  const [whyNeedIndustrial, setWhyNeedIndustrial] = useState<string>("");

  // Commercial Fields
  const [rooms, setRooms] = useState<string>("");
  const [whatTheyNeedComplex, setWhatTheyNeedComplex] = useState<string>("");
  const [whyNeedShops, setWhyNeedShops] = useState<string>("");
  const [commercialLandSize, setCommercialLandSize] = useState<string>("");

  // View Mode: "available" | "requirements"
  const [viewMode, setViewMode] = useState<"available" | "requirements">(
    searchParams.get("view") === "requirements" || searchParams.get("tab") === "requirements" ? "requirements" : "available"
  );

  // UI / Workflow States
  const [searchLoading, setSearchLoading] = useState<boolean>(false);
  const [matches, setMatches] = useState<PropertyMatchResult[] | null>(null);
  const [hasSearched, setHasSearched] = useState<boolean>(false);
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  // Requirement Modal State
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [userName, setUserName] = useState<string>("");
  const [contactNumber, setContactNumber] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [additionalNotes, setAdditionalNotes] = useState<string>("");
  const [submittingRequirement, setSubmittingRequirement] = useState<boolean>(false);
  const [submittedCode, setSubmittedCode] = useState<string | null>(null);
  const [modalError, setModalError] = useState<string | null>(null);
  const [userLoggedIn, setUserLoggedIn] = useState<boolean>(false);

  // Live Section Requirements
  const [sectionRequirements, setSectionRequirements] = useState<PublicRequirement[]>([]);
  const [reqsLoading, setReqsLoading] = useState<boolean>(false);
  const [userPostedRequirement, setUserPostedRequirement] = useState<PublicRequirement | null>(null);

  // Load User profile on mount if authenticated
  useEffect(() => {
    async function loadUser() {
      try {
        const res = await fetch("/api/auth/me");
        if (res.ok) {
          const data = await res.json();
          if (data.user) {
            setUserLoggedIn(true);
            if (data.user.name) setUserName(data.user.name);
            if (data.user.email) setEmail(data.user.email);
            if (data.user.phoneNumber) setContactNumber(data.user.phoneNumber);
          }
        }
      } catch (err) {
        // Guest user
      }
    }
    loadUser();
  }, []);

  // Fetch section requirements whenever category or subcategory changes
  const fetchSectionRequirements = async () => {
    try {
      setReqsLoading(true);
      const params = new URLSearchParams({
        service: "Buying",
        category: selectedCategory.charAt(0).toUpperCase() + selectedCategory.slice(1),
        subcategory,
      });
      const res = await fetch(`/api/requirements?${params.toString()}`);
      if (res.ok) {
        const data = await res.json();
        setSectionRequirements(data.requirements || []);
      }
    } catch (err) {
      console.error("Failed to load section requirements:", err);
    } finally {
      setReqsLoading(false);
    }
  };

  useEffect(() => {
    fetchSectionRequirements();
  }, [selectedCategory, subcategory]);

  // Restore recently posted requirement from sessionStorage if matching subcategory
  useEffect(() => {
    try {
      const saved = sessionStorage.getItem("re_last_posted_req");
      if (saved) {
        const parsed = JSON.parse(saved);
        if (
          parsed &&
          (parsed.subcategory === subcategory ||
            (subcategory === "Apartment Flat" && parsed.subcategory === "Residential Flat") ||
            (subcategory === "Villa" && parsed.subcategory === "Villas"))
        ) {
          setUserPostedRequirement(parsed);
        } else {
          setUserPostedRequirement(null);
        }
      }
    } catch (e) {}
  }, [subcategory]);

  // Sync category & subcategory from URL parameters if present
  useEffect(() => {
    const urlCat = searchParams.get("category")?.toLowerCase();
    const urlSub = searchParams.get("subcategory");
    const urlBhk = searchParams.get("bhk");
    const urlView = searchParams.get("view") || searchParams.get("tab");
    const urlAction = searchParams.get("action");

    if (urlCat && ["houses", "lands", "industrial", "commercial"].includes(urlCat)) {
      setSelectedCategory(urlCat as CategoryType);
    }
    if (urlSub) {
      if (urlSub === "Residential Flat") setSubcategory("Apartment Flat");
      else if (urlSub === "Independent Residential Flat") setSubcategory("Independent House");
      else if (urlSub === "Villas") setSubcategory("Villa");
      else setSubcategory(urlSub);
    } else {
      if (urlCat === "lands") setSubcategory("Developer Sites");
      else if (urlCat === "industrial") setSubcategory("Industrial Site");
      else if (urlCat === "commercial") setSubcategory("Hotel");
      else setSubcategory("Apartment Flat");
    }
    if (urlBhk) {
      const bhkNum = parseInt(urlBhk, 10);
      if (bhkNum >= 1 && bhkNum <= 4) {
        setBhk(String(bhkNum));
        setIsCustomBhk(false);
      } else if (bhkNum > 3 && bhkNum < 10) {
        setIsCustomBhk(true);
        setCustomBhk(String(bhkNum));
      }
    }
    if (urlAction === "post-requirement") {
      setIsModalOpen(true);
    }
    if (urlView === "requirements") {
      setViewMode("requirements");
      setTimeout(() => {
        const el = document.getElementById("requirements-section");
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }, 350);
    }
  }, [searchParams]);

  // Handle category change
  const handleCategoryChange = (cat: CategoryType) => {
    setSelectedCategory(cat);
    setFormErrors({});
    setMatches(null);
    setHasSearched(false);
    if (cat === "houses") setSubcategory("Apartment Flat");
    else if (cat === "lands") setSubcategory("Developer Sites");
    else if (cat === "industrial") setSubcategory("Industrial Site");
    else if (cat === "commercial") setSubcategory("Hotel");
  };

  // Validate form fields before matchmaker query
  const validateForm = (): boolean => {
    const errors: Record<string, string> = {};

    if (!city.trim()) {
      errors.city = "City Name is required";
    }
    if (!location.trim()) {
      errors.location = "Location / Locality is required";
    }

    if (selectedCategory === "houses") {
      if (subcategory !== "Studio Apartment" && isCustomBhk) {
        const val = Number(customBhk);
        if (!customBhk || !Number.isInteger(val) || val <= 3 || val >= 10) {
          errors.customBhk = "Custom BHK must be a whole number between 4 and 9 (e.g. 5, 6, 7, 8, 9)";
        }
      }
    } else if (selectedCategory === "lands") {
      if (subcategory === "Developer Sites" || subcategory === "Plots") {
        const effSize = siteSize === "Custom" ? customSiteSize : siteSize;
        if (!effSize || !effSize.trim()) {
          errors.siteSize = "Site Size is required";
        }
      } else if (subcategory === "Agriculture Land" || subcategory === "Resort") {
        const numAcres = parseFloat(acres);
        if (!acres || isNaN(numAcres) || numAcres <= 0) {
          errors.acres = "Please enter a valid number of Acres (> 0)";
        }
      }
    } else if (selectedCategory === "industrial") {
      if (subcategory === "Industrial Site") {
        const effSize = siteSize === "Custom" ? customSiteSize : siteSize;
        if (!effSize || !effSize.trim()) {
          errors.siteSize = "Site Size is required";
        }
      } else if (subcategory === "Industrial Building") {
        if (!whyNeedIndustrial.trim()) {
          errors.whyNeedIndustrial = "Please specify why you need this industrial building";
        }
      }
    } else if (selectedCategory === "commercial") {
      if (subcategory === "Hotel") {
        const numRooms = parseInt(rooms, 10);
        if (!rooms || isNaN(numRooms) || numRooms <= 0) {
          errors.rooms = "Please enter room count (> 0)";
        }
      } else if (subcategory === "Complex") {
        if (!whatTheyNeedComplex.trim()) {
          errors.whatTheyNeedComplex = "Please specify what you need and why";
        }
      } else if (subcategory === "Shops") {
        if (!whyNeedShops.trim()) {
          errors.whyNeedShops = "Please specify why you need shops";
        }
      } else if (subcategory === "Land") {
        if (!commercialLandSize.trim()) {
          errors.commercialLandSize = "Commercial Land Size is required";
        }
      }
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  // Compile specifications description for the requirement submission
  const getCompiledSpecs = () => {
    const specs: Record<string, any> = {
      service: "Buying",
      category: selectedCategory,
      subcategory,
      city: city.trim(),
      location: location.trim(),
    };

    if (selectedCategory === "houses") {
      if (subcategory !== "Studio Apartment") {
        specs.bhk = isCustomBhk ? Number(customBhk) : Number(bhk);
        specs.displayBhk = isCustomBhk ? `${customBhk} BHK (Custom)` : `${bhk} BHK`;
      } else {
        specs.bhk = "Studio Apartment (No BHK)";
      }
    } else if (selectedCategory === "lands") {
      if (subcategory === "Developer Sites" || subcategory === "Plots") {
        specs.siteSize = siteSize === "Custom" ? customSiteSize : siteSize;
        if (facing) specs.facing = facing;
        if (preferredDeveloper) specs.preferredDeveloper = preferredDeveloper;
      } else {
        specs.acres = parseFloat(acres);
      }
    } else if (selectedCategory === "industrial") {
      if (subcategory === "Industrial Site") {
        specs.siteSize = siteSize === "Custom" ? customSiteSize : siteSize;
        if (facing) specs.facing = facing;
        if (industrialArea) specs.industrialArea = industrialArea;
      } else {
        specs.purpose = whyNeedIndustrial;
      }
    } else if (selectedCategory === "commercial") {
      if (subcategory === "Hotel") {
        specs.rooms = parseInt(rooms, 10);
      } else if (subcategory === "Complex") {
        specs.purpose = whatTheyNeedComplex;
      } else if (subcategory === "Shops") {
        specs.purpose = whyNeedShops;
      } else if (subcategory === "Land") {
        specs.landSize = commercialLandSize;
        if (facing) specs.facing = facing;
      }
    }

    return specs;
  };

  // Run property matchmaker
  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setSearchLoading(true);
    setMatches(null);
    setHasSearched(false);

    try {
      const payload: any = {
        service: "Buying",
        category: selectedCategory,
        subcategory,
        city: city.trim(),
        location: location.trim(),
      };

      if (selectedCategory === "houses" && subcategory !== "Studio Apartment") {
        if (isCustomBhk) {
          payload.customBhk = Number(customBhk);
        } else {
          payload.bhk = Number(bhk);
        }
      }

      const res = await fetch("/api/properties/match", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        const data = await res.json();
        setMatches(data.properties || []);
        setHasSearched(true);
        setViewMode("available");

        // If no matches found in section, automatically trigger the requirement modal
        if (!data.properties || data.properties.length === 0) {
          setIsModalOpen(true);
        }
      } else {
        setMatches([]);
        setHasSearched(true);
        setIsModalOpen(true);
      }
    } catch (err) {
      console.error("Match query failed:", err);
      setMatches([]);
      setHasSearched(true);
      setIsModalOpen(true);
    } finally {
      setSearchLoading(false);
    }
  };

  // Submit Requirement to /api/requirements
  const handleSubmitRequirement = async (e: React.FormEvent) => {
    e.preventDefault();
    setModalError(null);

    const cleanContact = contactNumber.replace(/\D/g, "");
    if (!cleanContact || cleanContact.length < 10) {
      setModalError("A valid 10-digit Contact Number is required.");
      return;
    }

    setSubmittingRequirement(true);

    try {
      const specs = getCompiledSpecs();
      const payload: any = {
        service: "Buying",
        category: selectedCategory.charAt(0).toUpperCase() + selectedCategory.slice(1),
        subcategory,
        city: city.trim(),
        location: location.trim(),
        contactNumber: cleanContact,
        email: email.trim() || null,
        userName: userName.trim() || null,
        additionalDetails: additionalNotes.trim() || null,
        specifications: specs,
      };

      if (selectedCategory === "houses" && subcategory !== "Studio Apartment") {
        if (isCustomBhk) {
          payload.customBhk = Number(customBhk);
        } else {
          payload.bhk = Number(bhk);
        }
      } else if (selectedCategory === "lands") {
        if (subcategory === "Developer Sites" || subcategory === "Plots") {
          payload.siteSize = siteSize === "Custom" ? customSiteSize : siteSize;
          payload.siteFacing = facing || null;
          payload.preferredDeveloper = preferredDeveloper || null;
        } else {
          payload.acres = parseFloat(acres);
        }
      } else if (selectedCategory === "industrial") {
        if (subcategory === "Industrial Site") {
          payload.siteSize = siteSize === "Custom" ? customSiteSize : siteSize;
          payload.siteFacing = facing || null;
          payload.industrialArea = industrialArea || null;
        } else {
          payload.purpose = whyNeedIndustrial;
        }
      } else if (selectedCategory === "commercial") {
        if (subcategory === "Hotel") {
          payload.rooms = parseInt(rooms, 10);
        } else if (subcategory === "Complex") {
          payload.purpose = whatTheyNeedComplex;
        } else if (subcategory === "Shops") {
          payload.purpose = whyNeedShops;
        } else if (subcategory === "Land") {
          payload.siteSize = commercialLandSize;
          payload.siteFacing = facing || null;
        }
      }

      const res = await fetch("/api/requirements", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      const code = data.requirementCode || data.requirement?.requirementCode;
      if (res.ok && code) {
        setSubmittedCode(code);

        // Store user's newly posted requirement
        const newReq: PublicRequirement = {
          id: data.requirement?.id || "temp-" + Date.now(),
          requirementCode: code,
          service: "Buying",
          category: selectedCategory.charAt(0).toUpperCase() + selectedCategory.slice(1),
          subcategory,
          city: city.trim(),
          location: location.trim(),
          bhk: isCustomBhk ? null : (bhk ? Number(bhk) : null),
          customBhk: isCustomBhk ? Number(customBhk) : null,
          siteSize: siteSize === "Custom" ? customSiteSize : siteSize,
          siteFacing: facing || null,
          preferredDeveloper: preferredDeveloper || null,
          acres: acres ? parseFloat(acres) : null,
          purpose: whyNeedIndustrial || whatTheyNeedComplex || whyNeedShops || null,
          rooms: rooms ? parseInt(rooms, 10) : null,
          additionalDetails: additionalNotes.trim() || null,
          status: "NEW",
          createdAt: new Date().toISOString(),
          contactNumber: cleanContact.substring(0, 5) + "*****",
          email: email.trim() || null,
          userName: userName.trim() || "You (Seeker)",
        };

        setUserPostedRequirement(newReq);
        try {
          sessionStorage.setItem("re_last_posted_req", JSON.stringify(newReq));
        } catch (e) {}
        setViewMode("requirements");
        fetchSectionRequirements();
      } else {
        setModalError(data.error || "Failed to submit property requirement. Please try again.");
      }
    } catch (err: any) {
      setModalError(err.message || "An unexpected error occurred.");
    } finally {
      setSubmittingRequirement(false);
    }
  };

  const handleCloseModalAndGoToSection = () => {
    setIsModalOpen(false);
    setSubmittedCode(null);
    setViewMode("requirements");
    setTimeout(() => {
      const el = document.getElementById("requirements-section");
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
    }, 150);
  };

  if (comingSoonInfo?.isComingSoon) {
    return (
      <ComingSoonView
        pageKey="buying"
        pageName="Buying Desk"
        pageType="RE-Service"
        isHomeOverride={comingSoonInfo.isHomeOverride}
        customMessage={comingSoonInfo.remarks}
      />
    );
  }

  return (
    <div className="min-h-screen bg-secondary flex flex-col font-sans">
      <Navbar />

      {/* Hero Header */}
      <div className="bg-gradient-to-r from-slate-950 via-[#0B132B] to-[#0A1128] text-white border-b border-slate-800 py-12 px-5 md:px-8">
        <div className="max-w-6xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/15 border border-accent/30 text-accent text-xs font-mono font-bold tracking-widest uppercase">
            <Sparkles className="w-3.5 h-3.5" /> RE-Services Flagship
          </div>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight">
            Property Buying &amp; Acquisition Workflow
          </h1>
          <p className="text-slate-300 text-xs sm:text-sm max-w-2xl leading-relaxed font-medium">
            Find your exact property across residential homes, land sites, industrial complexes, and commercial spaces. If our active listings don't have an immediate match, your requirement is published under the Requirement section so our acquisitions desk and verified owners can reach you.
          </p>
        </div>
      </div>

      {/* Main Workflow Body */}
      <main className="flex-1 w-full">
        <InnerDynamicLayout page="inner" maxWidth="max-w-[1440px]" initialAds={initialAds} initialTestMode={initialTestMode}>
        {/* Step 1: Category Selection Tabs */}
        <div className="bg-white border border-line rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
          <div className="flex items-center justify-between border-b border-line pb-4">
            <div>
              <span className="text-[10px] font-mono font-bold text-accent uppercase tracking-widest">Step 1 of 2</span>
              <h2 className="font-serif text-xl sm:text-2xl font-bold text-primary mt-0.5">Select Property Category</h2>
            </div>
            <span className="text-xs text-slate-400 font-mono hidden sm:inline-block">4 Real Estate Sectors</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { id: "houses", label: "Houses", icon: Home, desc: "Flats, Villas, Bungalows" },
              { id: "lands", label: "Lands", icon: Map, desc: "Plots, Agro & Resort Sites" },
              { id: "industrial", label: "Industrial", icon: Factory, desc: "Industrial Plots & Sheds" },
              { id: "commercial", label: "Commercial", icon: Building2, desc: "Hotels, Shops & Complexes" },
            ].map((cat) => {
              const Icon = cat.icon;
              const isSelected = selectedCategory === cat.id;
              return (
                <button
                  type="button"
                  key={cat.id}
                  onClick={() => handleCategoryChange(cat.id as CategoryType)}
                  className={`p-5 rounded-2xl border text-left transition-all duration-300 flex flex-col justify-between ${
                    isSelected
                      ? "bg-accent/10 border-accent shadow-md shadow-accent/10 scale-[1.02]"
                      : "bg-paper border-line hover:border-accent/40 hover:bg-white"
                  }`}
                >
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${
                    isSelected ? "bg-accent text-primary" : "bg-white text-slate-600 border border-line"
                  }`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className={`font-serif text-base font-bold ${isSelected ? "text-primary font-bold" : "text-slate-800"}`}>
                      {cat.label}
                    </h3>
                    <p className="text-[11px] text-slate-500 mt-0.5">{cat.desc}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Step 2: Dynamic Form Based on Category & Subcategory */}
        <form onSubmit={handleSearch} className="bg-white border border-line rounded-3xl p-6 sm:p-8 shadow-sm space-y-8">
          <div className="flex items-center justify-between border-b border-line pb-4">
            <div>
              <span className="text-[10px] font-mono font-bold text-accent uppercase tracking-widest">Step 2 of 2</span>
              <h2 className="font-serif text-xl sm:text-2xl font-bold text-primary mt-0.5">
                Define Specifications for {selectedCategory.toUpperCase()}
              </h2>
            </div>

            {/* Quick Section Switcher */}
            <div className="flex items-center gap-1 bg-paper border border-line p-1 rounded-xl text-xs font-bold">
              <button
                type="button"
                onClick={() => setViewMode("available")}
                className={`px-3 py-1.5 rounded-lg transition ${
                  viewMode === "available"
                    ? "bg-primary text-white shadow-xs"
                    : "text-slate-600 hover:text-primary"
                }`}
              >
                Available Listings
              </button>
              <button
                type="button"
                onClick={() => setViewMode("requirements")}
                className={`px-3 py-1.5 rounded-lg transition flex items-center gap-1.5 ${
                  viewMode === "requirements"
                    ? "bg-accent text-primary shadow-xs"
                    : "text-slate-600 hover:text-primary"
                }`}
              >
                <span>Requirement Section</span>
                <span className="text-[10px] bg-white/20 px-1.5 py-0.2 rounded-full font-mono">
                  {sectionRequirements.length}
                </span>
              </button>
            </div>
          </div>

          {/* Subcategory Selector */}
          <div className="space-y-3">
            <label className="block text-xs font-bold uppercase tracking-wider text-primary">
              Property Subcategory <span className="text-red-500">*</span>
            </label>
            <div className="flex flex-wrap gap-2.5">
              {selectedCategory === "houses" && [
                "Apartment Flat",
                "Independent House",
                "Bungalow",
                "Villa",
                "Studio Apartment"
              ].map((sub) => (
                <button
                  type="button"
                  key={sub}
                  onClick={() => {
                    setSubcategory(sub);
                    setFormErrors({});
                  }}
                  className={`px-4 py-2.5 rounded-xl text-xs font-semibold border transition ${
                    subcategory === sub
                      ? "bg-primary text-white border-primary shadow-xs"
                      : "bg-paper border-line text-slate-700 hover:border-accent/50"
                  }`}
                >
                  {sub}
                </button>
              ))}

              {selectedCategory === "lands" && [
                "Developer Sites",
                "Plots",
                "Agriculture Land",
                "Resort"
              ].map((sub) => (
                <button
                  type="button"
                  key={sub}
                  onClick={() => {
                    setSubcategory(sub);
                    setFormErrors({});
                  }}
                  className={`px-4 py-2.5 rounded-xl text-xs font-semibold border transition ${
                    subcategory === sub
                      ? "bg-primary text-white border-primary shadow-xs"
                      : "bg-paper border-line text-slate-700 hover:border-accent/50"
                  }`}
                >
                  {sub}
                </button>
              ))}

              {selectedCategory === "industrial" && [
                "Industrial Site",
                "Industrial Building"
              ].map((sub) => (
                <button
                  type="button"
                  key={sub}
                  onClick={() => {
                    setSubcategory(sub);
                    setFormErrors({});
                  }}
                  className={`px-4 py-2.5 rounded-xl text-xs font-semibold border transition ${
                    subcategory === sub
                      ? "bg-primary text-white border-primary shadow-xs"
                      : "bg-paper border-line text-slate-700 hover:border-accent/50"
                  }`}
                >
                  {sub}
                </button>
              ))}

              {selectedCategory === "commercial" && [
                "Hotel",
                "Complex",
                "Shops",
                "Land"
              ].map((sub) => (
                <button
                  type="button"
                  key={sub}
                  onClick={() => {
                    setSubcategory(sub);
                    setFormErrors({});
                  }}
                  className={`px-4 py-2.5 rounded-xl text-xs font-semibold border transition ${
                    subcategory === sub
                      ? "bg-primary text-white border-primary shadow-xs"
                      : "bg-paper border-line text-slate-700 hover:border-accent/50"
                  }`}
                >
                  {sub}
                </button>
              ))}
            </div>
          </div>

          {/* Location Inputs (City & Locality - Always Required) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-primary mb-2">
                City Name <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <MapPin className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="e.g. Bengaluru, Mumbai, Pune, Hyderabad"
                  value={city}
                  onChange={(e) => {
                    setCity(e.target.value);
                    if (formErrors.city) setFormErrors({ ...formErrors, city: "" });
                  }}
                  className={`w-full pl-10 pr-4 py-2.5 rounded-xl border text-sm text-primary transition focus:outline-none focus:ring-2 focus:ring-accent ${
                    formErrors.city ? "border-red-500 bg-red-50/20" : "border-line bg-paper"
                  }`}
                />
              </div>
              {formErrors.city && (
                <p className="text-red-500 text-xs mt-1.5 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5" /> {formErrors.city}
                </p>
              )}
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-primary mb-2">
                Location / Locality <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <Compass className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="e.g. Indiranagar, Whitefield, Bandra, Hitec City"
                  value={location}
                  onChange={(e) => {
                    setLocation(e.target.value);
                    if (formErrors.location) setFormErrors({ ...formErrors, location: "" });
                  }}
                  className={`w-full pl-10 pr-4 py-2.5 rounded-xl border text-sm text-primary transition focus:outline-none focus:ring-2 focus:ring-accent ${
                    formErrors.location ? "border-red-500 bg-red-50/20" : "border-line bg-paper"
                  }`}
                />
              </div>
              {formErrors.location && (
                <p className="text-red-500 text-xs mt-1.5 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5" /> {formErrors.location}
                </p>
              )}
            </div>
          </div>

          {/* ───────────────────────────────────────────────────────────── */}
          {/* CATEGORY 1: HOUSES DYNAMIC FIELDS */}
          {/* ───────────────────────────────────────────────────────────── */}
          {selectedCategory === "houses" && (
            <div className="pt-2 border-t border-line space-y-4">
              {subcategory === "Studio Apartment" ? (
                <div className="bg-amber-50 border border-amber-200 text-amber-900 rounded-2xl p-4 flex items-center gap-3">
                  <Info className="w-5 h-5 text-amber-600 shrink-0" />
                  <p className="text-xs leading-relaxed font-medium">
                    <strong>Studio Apartment:</strong> Standard open-plan integrated bedroom, living, and kitchenette. No specific BHK options apply for studio apartments.
                  </p>
                </div>
              ) : (
                /* Apartment Flat, Independent House, Bungalow, Villa */
                <div className="space-y-4">
                  <label className="block text-xs font-bold uppercase tracking-wider text-primary">
                    Select BHK Configuration <span className="text-red-500">*</span>
                  </label>
                  <div className="flex flex-wrap gap-2.5 items-center">
                    {["1", "2", "3", "4+"].map((b) => (
                      <button
                        type="button"
                        key={b}
                        onClick={() => {
                          setBhk(b.replace("+", ""));
                          setIsCustomBhk(false);
                          setCustomBhk("");
                          if (formErrors.customBhk) setFormErrors({ ...formErrors, customBhk: "" });
                        }}
                        className={`px-5 py-2.5 rounded-xl text-xs font-bold border transition ${
                          !isCustomBhk && (b === "4+" ? bhk === "4" : bhk === b)
                            ? "bg-accent text-primary border-accent shadow-sm"
                            : "bg-paper border-line text-slate-700 hover:border-accent/50"
                        }`}
                      >
                        {b} BHK
                      </button>
                    ))}

                    <button
                      type="button"
                      onClick={() => {
                        setIsCustomBhk(true);
                      }}
                      className={`px-5 py-2.5 rounded-xl text-xs font-bold border transition ${
                        isCustomBhk
                          ? "bg-accent text-primary border-accent shadow-sm"
                          : "bg-paper border-line text-slate-700 hover:border-accent/50"
                      }`}
                    >
                      More / Custom BHK (4 to 9)
                    </button>
                  </div>

                  {/* Custom BHK Validation & Input */}
                  {isCustomBhk && (
                    <div className="max-w-md p-4 bg-slate-50 border border-line rounded-2xl space-y-2 mt-2">
                      <label className="block text-xs font-bold text-primary">
                        Enter Custom BHK (whole numbers 4 to 9 only):
                      </label>
                      <input
                        type="number"
                        min="4"
                        max="9"
                        step="1"
                        placeholder="e.g. 5, 6, 7, 8, or 9"
                        value={customBhk}
                        onChange={(e) => {
                          const val = e.target.value;
                          setCustomBhk(val);
                          const parsed = Number(val);
                          if (val && (!Number.isInteger(parsed) || parsed <= 3 || parsed >= 10)) {
                            setFormErrors({
                              ...formErrors,
                              customBhk: "Custom BHK must be a whole number between 4 and 9.",
                            });
                          } else {
                            if (formErrors.customBhk) {
                              setFormErrors({ ...formErrors, customBhk: "" });
                            }
                          }
                        }}
                        className={`w-full px-4 py-2 rounded-xl border text-sm text-primary transition focus:outline-none focus:ring-2 focus:ring-accent ${
                          formErrors.customBhk ? "border-red-500 bg-red-50/20" : "border-line bg-white"
                        }`}
                      />
                      {formErrors.customBhk ? (
                        <p className="text-red-500 text-xs flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5" /> {formErrors.customBhk}
                        </p>
                      ) : (
                        <p className="text-[11px] text-slate-500">
                          Allowed whole numbers: 4, 5, 6, 7, 8, 9 for luxury estates &amp; penthouses.
                        </p>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* ───────────────────────────────────────────────────────────── */}
          {/* CATEGORY 2: LANDS DYNAMIC FIELDS */}
          {/* ───────────────────────────────────────────────────────────── */}
          {selectedCategory === "lands" && (
            <div className="pt-2 border-t border-line space-y-6">
              {(subcategory === "Developer Sites" || subcategory === "Plots") && (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-primary mb-2">
                      Site Size <span className="text-red-500">*</span>
                    </label>
                    <select
                      value={siteSize}
                      onChange={(e) => setSiteSize(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl border border-line bg-paper text-sm text-primary transition focus:outline-none focus:ring-2 focus:ring-accent"
                    >
                      <option value="30x40">30 x 40 (1,200 sq.ft)</option>
                      <option value="30x50">30 x 50 (1,500 sq.ft)</option>
                      <option value="40x60">40 x 60 (2,400 sq.ft)</option>
                      <option value="50x80">50 x 80 (4,000 sq.ft)</option>
                      <option value="Custom">Custom Dimensions</option>
                    </select>

                    {siteSize === "Custom" && (
                      <input
                        type="text"
                        placeholder="e.g. 60x90 or 5000 sq.ft"
                        value={customSiteSize}
                        onChange={(e) => setCustomSiteSize(e.target.value)}
                        className="w-full mt-2 px-4 py-2 rounded-xl border border-line bg-paper text-sm text-primary"
                      />
                    )}
                    {formErrors.siteSize && (
                      <p className="text-red-500 text-xs mt-1">{formErrors.siteSize}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-primary mb-2">
                      Facing Direction (Optional)
                    </label>
                    <select
                      value={facing}
                      onChange={(e) => setFacing(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl border border-line bg-paper text-sm text-primary transition focus:outline-none focus:ring-2 focus:ring-accent"
                    >
                      <option value="">Any Facing Direction</option>
                      <option value="East">East Facing (Vaastu Preferred)</option>
                      <option value="North">North Facing</option>
                      <option value="North-East">North-East Facing</option>
                      <option value="West">West Facing</option>
                      <option value="South">South Facing</option>
                      <option value="South-East">South-East Facing</option>
                      <option value="North-West">North-West Facing</option>
                      <option value="South-West">South-West Facing</option>
                    </select>
                  </div>

                  {subcategory === "Developer Sites" && (
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-primary mb-2">
                        Preferred Developer (Optional)
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Prestige, Brigade, Sobha, Godrej"
                        value={preferredDeveloper}
                        onChange={(e) => setPreferredDeveloper(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-xl border border-line bg-paper text-sm text-primary transition focus:outline-none focus:ring-2 focus:ring-accent"
                      />
                    </div>
                  )}
                </div>
              )}

              {(subcategory === "Agriculture Land" || subcategory === "Resort") && (
                <div className="max-w-md">
                  <label className="block text-xs font-bold uppercase tracking-wider text-primary mb-2">
                    Required Land Size in Acres <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <input
                      type="number"
                      step="0.1"
                      min="0.1"
                      placeholder="e.g. 2.5, 5, 10, 25"
                      value={acres}
                      onChange={(e) => {
                        setAcres(e.target.value);
                        if (formErrors.acres) setFormErrors({ ...formErrors, acres: "" });
                      }}
                      className={`w-full px-4 py-2.5 rounded-xl border text-sm text-primary transition focus:outline-none focus:ring-2 focus:ring-accent ${
                        formErrors.acres ? "border-red-500 bg-red-50/20" : "border-line bg-paper"
                      }`}
                    />
                    <span className="absolute right-4 top-2.5 text-xs font-bold text-slate-400">Acres</span>
                  </div>
                  {formErrors.acres && (
                    <p className="text-red-500 text-xs mt-1.5 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" /> {formErrors.acres}
                    </p>
                  )}
                </div>
              )}
            </div>
          )}

          {/* ───────────────────────────────────────────────────────────── */}
          {/* CATEGORY 3: INDUSTRIAL DYNAMIC FIELDS */}
          {/* ───────────────────────────────────────────────────────────── */}
          {selectedCategory === "industrial" && (
            <div className="pt-2 border-t border-line space-y-6">
              {subcategory === "Industrial Site" ? (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-primary mb-2">
                      Site Size <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. 10,000 sq.ft or 1 Acre"
                      value={siteSize === "Custom" ? customSiteSize : siteSize}
                      onChange={(e) => {
                        setSiteSize("Custom");
                        setCustomSiteSize(e.target.value);
                        if (formErrors.siteSize) setFormErrors({ ...formErrors, siteSize: "" });
                      }}
                      className="w-full px-4 py-2.5 rounded-xl border border-line bg-paper text-sm text-primary"
                    />
                    {formErrors.siteSize && (
                      <p className="text-red-500 text-xs mt-1">{formErrors.siteSize}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-primary mb-2">
                      Facing Direction (Optional)
                    </label>
                    <select
                      value={facing}
                      onChange={(e) => setFacing(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl border border-line bg-paper text-sm text-primary"
                    >
                      <option value="">Any Direction</option>
                      <option value="North">North</option>
                      <option value="East">East</option>
                      <option value="West">West</option>
                      <option value="South">South</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-primary mb-2">
                      Industrial Area (Optional)
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Peenya, Bommasandra, Sanand, MIDC"
                      value={industrialArea}
                      onChange={(e) => setIndustrialArea(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl border border-line bg-paper text-sm text-primary"
                    />
                  </div>
                </div>
              ) : (
                /* Industrial Building */
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-primary mb-2">
                    Why They Need / Purpose <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Describe specific industrial usage e.g. Heavy manufacturing, pharmaceutical warehousing, cold storage, auto assembly line..."
                    value={whyNeedIndustrial}
                    onChange={(e) => {
                      setWhyNeedIndustrial(e.target.value);
                      if (formErrors.whyNeedIndustrial) setFormErrors({ ...formErrors, whyNeedIndustrial: "" });
                    }}
                    className={`w-full p-4 rounded-xl border text-sm text-primary transition focus:outline-none focus:ring-2 focus:ring-accent ${
                      formErrors.whyNeedIndustrial ? "border-red-500 bg-red-50/20" : "border-line bg-paper"
                    }`}
                  />
                  {formErrors.whyNeedIndustrial && (
                    <p className="text-red-500 text-xs mt-1">{formErrors.whyNeedIndustrial}</p>
                  )}
                </div>
              )}
            </div>
          )}

          {/* ───────────────────────────────────────────────────────────── */}
          {/* CATEGORY 4: COMMERCIAL DYNAMIC FIELDS */}
          {/* ───────────────────────────────────────────────────────────── */}
          {selectedCategory === "commercial" && (
            <div className="pt-2 border-t border-line space-y-6">
              {subcategory === "Hotel" && (
                <div className="max-w-md">
                  <label className="block text-xs font-bold uppercase tracking-wider text-primary mb-2">
                    Room Count Required <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="number"
                    min="1"
                    placeholder="e.g. 20, 50, 100 rooms"
                    value={rooms}
                    onChange={(e) => {
                      setRooms(e.target.value);
                      if (formErrors.rooms) setFormErrors({ ...formErrors, rooms: "" });
                    }}
                    className={`w-full px-4 py-2.5 rounded-xl border text-sm text-primary ${
                      formErrors.rooms ? "border-red-500 bg-red-50/20" : "border-line bg-paper"
                    }`}
                  />
                  {formErrors.rooms && <p className="text-red-500 text-xs mt-1">{formErrors.rooms}</p>}
                </div>
              )}

              {subcategory === "Complex" && (
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-primary mb-2">
                    What They Need &amp; Why <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Describe the commercial complex requirement, desired footprint, tenant plan, or business objectives..."
                    value={whatTheyNeedComplex}
                    onChange={(e) => {
                      setWhatTheyNeedComplex(e.target.value);
                      if (formErrors.whatTheyNeedComplex) setFormErrors({ ...formErrors, whatTheyNeedComplex: "" });
                    }}
                    className={`w-full p-4 rounded-xl border text-sm text-primary ${
                      formErrors.whatTheyNeedComplex ? "border-red-500 bg-red-50/20" : "border-line bg-paper"
                    }`}
                  />
                  {formErrors.whatTheyNeedComplex && (
                    <p className="text-red-500 text-xs mt-1">{formErrors.whatTheyNeedComplex}</p>
                  )}
                </div>
              )}

              {subcategory === "Shops" && (
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-primary mb-2">
                    Why They Need Shops <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Specify retail trade, target customer footfall, high street showroom, franchise store..."
                    value={whyNeedShops}
                    onChange={(e) => {
                      setWhyNeedShops(e.target.value);
                      if (formErrors.whyNeedShops) setFormErrors({ ...formErrors, whyNeedShops: "" });
                    }}
                    className={`w-full p-4 rounded-xl border text-sm text-primary ${
                      formErrors.whyNeedShops ? "border-red-500 bg-red-50/20" : "border-line bg-paper"
                    }`}
                  />
                  {formErrors.whyNeedShops && (
                    <p className="text-red-500 text-xs mt-1">{formErrors.whyNeedShops}</p>
                  )}
                </div>
              )}

              {subcategory === "Land" && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-primary mb-2">
                      Commercial Land Size <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. 5,000 sq.ft, 10,000 sq.ft, or 2 Acres"
                      value={commercialLandSize}
                      onChange={(e) => {
                        setCommercialLandSize(e.target.value);
                        if (formErrors.commercialLandSize) setFormErrors({ ...formErrors, commercialLandSize: "" });
                      }}
                      className={`w-full px-4 py-2.5 rounded-xl border text-sm text-primary ${
                        formErrors.commercialLandSize ? "border-red-500 bg-red-50/20" : "border-line bg-paper"
                      }`}
                    />
                    {formErrors.commercialLandSize && (
                      <p className="text-red-500 text-xs mt-1">{formErrors.commercialLandSize}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-primary mb-2">
                      Facing Direction (Optional)
                    </label>
                    <select
                      value={facing}
                      onChange={(e) => setFacing(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl border border-line bg-paper text-sm text-primary"
                    >
                      <option value="">Any Direction</option>
                      <option value="Main Road / Highway Facing">Main Road / Highway Facing</option>
                      <option value="Corner Plot">Corner Plot</option>
                      <option value="East">East</option>
                      <option value="North">North</option>
                    </select>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Form Action Buttons */}
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-line">
            <p className="text-xs text-slate-500 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-accent" />
              Direct query against verified MLS database &amp; offline acquisitions desk.
            </p>

            <button
              type="submit"
              disabled={searchLoading}
              className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-accent hover:bg-accent-hover text-primary font-bold text-xs uppercase tracking-wider transition shadow-md hover:shadow-lg flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              {searchLoading ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>Matching Properties...</span>
                </>
              ) : (
                <>
                  <Search className="w-4 h-4" />
                  <span>Find Matching Properties</span>
                </>
              )}
            </button>
          </div>
        </form>

        {/* ───────────────────────────────────────────────────────────── */}
        {/* Step 3: AVAILABLE LISTINGS VIEW */}
        {/* ───────────────────────────────────────────────────────────── */}
        {viewMode === "available" && hasSearched && matches && matches.length > 0 && (
          <div className="bg-white border border-line rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-line pb-4">
              <div>
                <span className="text-[10px] font-mono font-bold text-emerald-600 uppercase tracking-widest flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Instant Listings Match
                </span>
                <h3 className="font-serif text-2xl font-bold text-primary mt-1">
                  Found {matches.length} Verified Properties Matching Your Criteria
                </h3>
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(true)}
                  className="bg-paper hover:bg-slate-100 text-primary border border-line px-5 py-2.5 rounded-full text-xs font-bold transition flex items-center gap-1.5"
                >
                  <span>Post Custom Requirement</span>
                  <ChevronRight className="w-3.5 h-3.5 text-accent" />
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode("requirements")}
                  className="bg-accent/15 hover:bg-accent/25 text-primary border border-accent/30 px-5 py-2.5 rounded-full text-xs font-bold transition flex items-center gap-1.5"
                >
                  <span>View Requirement Section ({sectionRequirements.length})</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {matches.map((p) => {
                const cover = p.images && p.images[0]?.url ? p.images[0].url : "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=600&q=80";
                return (
                  <div key={p.id} className="bg-paper border border-line rounded-2xl overflow-hidden hover:shadow-md transition flex flex-col justify-between">
                    <div className="relative aspect-[16/10] bg-slate-200">
                      <img src={cover} alt={p.title} className="w-full h-full object-cover" />
                      <span className="absolute top-3 right-3 text-[10px] font-mono font-bold bg-primary/90 text-white px-2.5 py-1 rounded-full uppercase">
                        {p.propertyType.replace(/_/g, " ")}
                      </span>
                    </div>

                    <div className="p-4 space-y-3 flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center gap-1 text-[11px] font-mono text-slate-500 mb-1">
                          <MapPin className="w-3 h-3 text-accent" />
                          <span>{p.locality?.name || location}, {p.city?.name || city}</span>
                        </div>
                        <h4 className="font-serif text-base font-bold text-primary line-clamp-1">{p.title}</h4>
                      </div>

                      <div className="pt-3 border-t border-line flex items-center justify-between">
                        <div>
                          <p className="text-[10px] uppercase font-mono text-slate-400">Price</p>
                          <p className="text-base font-bold text-accent">
                            {p.price ? `₹${Number(p.price).toLocaleString("en-IN")}` : "Price On Request"}
                          </p>
                        </div>

                        <Link
                          href={`/properties/${p.slug}`}
                          className="bg-primary hover:bg-slate-800 text-white font-bold text-xs px-4 py-2 rounded-xl transition inline-flex items-center gap-1"
                        >
                          <span>View Details</span>
                          <ArrowRight className="w-3 h-3" />
                        </Link>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* If searched and 0 matches */}
        {hasSearched && matches && matches.length === 0 && (
          <div className="bg-amber-50 border border-amber-200 rounded-3xl p-8 text-center space-y-4 shadow-sm">
            <div className="w-12 h-12 rounded-2xl bg-amber-100 border border-amber-300 text-amber-700 mx-auto grid place-items-center">
              <AlertCircle className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-xl sm:text-2xl font-bold text-amber-950">
              No Immediate Listings Found Matching Your Exact Criteria
            </h3>
            <p className="text-xs sm:text-sm text-amber-900 max-w-xl mx-auto leading-relaxed">
              We did not find active listings in our public catalog for <strong>{subcategory}</strong> in <strong>{location}, {city}</strong>. Post your requirement below and it will appear directly under the <strong>Requirement</strong> section for verified sellers and our acquisitions team to view!
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => setIsModalOpen(true)}
                className="bg-primary hover:bg-slate-800 text-accent font-bold text-xs uppercase tracking-wider px-6 py-3 rounded-full transition shadow-md inline-flex items-center gap-2"
              >
                <span>Submit Your Property Requirement</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => {
                  setViewMode("requirements");
                  setTimeout(() => {
                    const el = document.getElementById("requirements-section");
                    if (el) el.scrollIntoView({ behavior: "smooth" });
                  }, 150);
                }}
                className="bg-white hover:bg-slate-100 text-primary border border-line font-bold text-xs px-6 py-3 rounded-full transition"
              >
                View Existing Requirements ({sectionRequirements.length})
              </button>
            </div>
          </div>
        )}

        {/* ───────────────────────────────────────────────────────────── */}
        {/* REQUIREMENT SECTION (Seeker Demands for this Section) */}
        {/* ───────────────────────────────────────────────────────────── */}
        <div id="requirements-section" className="bg-white border border-line rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-line pb-4">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent/15 border border-accent/30 text-accent text-xs font-mono font-bold tracking-widest uppercase mb-1">
                <UserCheck className="w-3.5 h-3.5" /> Requirement Section
              </div>
              <h3 className="font-serif text-2xl font-bold text-primary">
                Seeker Requirements for {subcategory}
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Publicly registered requirements and acquisition demands from active property buyers in this section.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              className="bg-accent hover:bg-accent-hover text-primary font-bold text-xs px-5 py-2.5 rounded-full transition shadow-sm inline-flex items-center gap-1.5 self-start sm:self-auto"
            >
              <span>+ Post Your Requirement</span>
            </button>
          </div>

          {/* User Newly Posted Requirement (Highlighted Spotlight) */}
          {userPostedRequirement && (
            <div className="p-6 rounded-2xl bg-gradient-to-r from-amber-500/10 via-amber-500/5 to-transparent border-2 border-accent shadow-md space-y-4 animate-in fade-in zoom-in-95">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="bg-accent text-primary font-mono text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider flex items-center gap-1">
                    <Sparkles className="w-3 h-3" /> Just Posted by You
                  </span>
                  <span className="font-mono text-xs font-bold text-primary">
                    {userPostedRequirement.requirementCode}
                  </span>
                </div>
                <span className="text-[10px] font-mono text-slate-500 flex items-center gap-1">
                  <Clock className="w-3 h-3 text-accent" /> Just now
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-white/80 backdrop-blur-xs p-4 rounded-xl border border-accent/30 text-xs">
                <div>
                  <p className="text-[10px] font-mono uppercase text-slate-400 font-bold">Property Type</p>
                  <p className="font-bold text-primary text-sm">{userPostedRequirement.subcategory}</p>
                  <p className="text-slate-500 text-[11px]">{userPostedRequirement.category}</p>
                </div>

                <div>
                  <p className="text-[10px] font-mono uppercase text-slate-400 font-bold">Location</p>
                  <p className="font-bold text-primary text-sm flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-accent" />
                    <span>{userPostedRequirement.location}, {userPostedRequirement.city}</span>
                  </p>
                </div>

                <div>
                  <p className="text-[10px] font-mono uppercase text-slate-400 font-bold">Specifications</p>
                  <p className="font-bold text-primary text-sm">
                    {userPostedRequirement.customBhk ? `${userPostedRequirement.customBhk} BHK (Custom)` : userPostedRequirement.bhk ? `${userPostedRequirement.bhk} BHK` : userPostedRequirement.acres ? `${userPostedRequirement.acres} Acres` : userPostedRequirement.siteSize || "Standard Specs"}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between text-xs text-slate-600 pt-1">
                <p className="text-[11px] text-emerald-700 font-medium flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  Your requirement is now live under this section and queued for immediate matching.
                </p>
                <span className="bg-emerald-100 text-emerald-800 font-mono text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase">
                  Status: Active / Matching
                </span>
              </div>
            </div>
          )}

          {/* List of Section Requirements */}
          {reqsLoading ? (
            <div className="py-12 flex flex-col items-center justify-center gap-2 text-slate-400">
              <RefreshCw className="w-6 h-6 animate-spin text-accent" />
              <p className="text-xs">Loading requirements in this section...</p>
            </div>
          ) : sectionRequirements.length === 0 && !userPostedRequirement ? (
            <div className="py-12 text-center space-y-3 bg-paper rounded-2xl border border-line">
              <UserCheck className="w-10 h-10 text-slate-300 mx-auto" />
              <h4 className="font-serif text-lg font-bold text-primary">No Posted Requirements in this Section Yet</h4>
              <p className="text-xs text-slate-500 max-w-md mx-auto">
                Be the first to post a requirement for <strong>{subcategory}</strong> in this section!
              </p>
              <button
                type="button"
                onClick={() => setIsModalOpen(true)}
                className="bg-accent hover:bg-accent-hover text-primary font-bold text-xs px-5 py-2.5 rounded-full transition shadow-sm inline-flex items-center gap-1.5"
              >
                <span>Post Requirement Now</span>
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {sectionRequirements
                .filter((r) => r.requirementCode !== userPostedRequirement?.requirementCode)
                .map((req) => {
                  const date = new Date(req.createdAt).toLocaleDateString("en-IN", {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                  });

                  return (
                    <div
                      key={req.id}
                      className="bg-paper border border-line rounded-2xl p-5 hover:border-accent/40 hover:shadow-md transition flex flex-col justify-between space-y-4"
                    >
                      <div className="space-y-3">
                        <div className="flex items-center justify-between text-[11px]">
                          <span className="font-mono font-bold text-accent bg-accent/10 px-2 py-0.5 rounded-md">
                            {req.requirementCode}
                          </span>
                          <span className="text-[10px] text-slate-400 font-mono">{date}</span>
                        </div>

                        <div>
                          <h4 className="font-serif text-base font-bold text-primary">
                            {req.subcategory}
                          </h4>
                          <p className="text-xs text-slate-600 flex items-center gap-1 mt-0.5">
                            <MapPin className="w-3.5 h-3.5 text-accent shrink-0" />
                            <span>{req.location}, {req.city}</span>
                          </p>
                        </div>

                        <div className="bg-white p-3 rounded-xl border border-line text-xs space-y-1">
                          <div className="flex justify-between text-slate-500">
                            <span>Requirement:</span>
                            <strong className="text-primary">
                              {req.customBhk ? `${req.customBhk} BHK (Custom)` : req.bhk ? `${req.bhk} BHK` : req.acres ? `${req.acres} Acres` : req.rooms ? `${req.rooms} Rooms` : req.siteSize || "Standard"}
                            </strong>
                          </div>
                          {req.siteFacing && (
                            <div className="flex justify-between text-slate-500">
                              <span>Facing:</span>
                              <strong className="text-primary">{req.siteFacing}</strong>
                            </div>
                          )}
                          {req.purpose && (
                            <p className="text-[11px] text-slate-500 line-clamp-1 pt-1 border-t border-line/60">
                              Usage: {req.purpose}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="pt-3 border-t border-line flex items-center justify-between text-xs">
                        <div>
                          <p className="text-[10px] text-slate-400 uppercase font-mono">Seeker</p>
                          <p className="font-bold text-primary text-[11px]">{req.userName}</p>
                        </div>

                        <span className="bg-slate-100 text-slate-700 font-mono text-[9px] font-bold px-2 py-0.5 rounded-full uppercase border border-slate-200">
                          {req.status}
                        </span>
                      </div>
                    </div>
                  );
                })}
            </div>
          )}
        </div>

        </InnerDynamicLayout>
      </main>

      {/* ───────────────────────────────────────────────────────────── */}
      {/* Step 4: Requirement Submission Popup Modal */}
      {/* ───────────────────────────────────────────────────────────── */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="bg-white border border-line rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl relative max-h-[90vh] overflow-y-auto custom-scrollbar text-left">
            
            {/* Close Button */}
            <button
              type="button"
              onClick={handleCloseModalAndGoToSection}
              className="absolute top-5 right-5 p-2 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition"
            >
              <X className="w-5 h-5" />
            </button>

            {/* If Submitted Successfully */}
            {submittedCode ? (
              <div className="py-6 text-center space-y-5">
                <div className="w-16 h-16 rounded-full bg-emerald-100 border border-emerald-300 text-emerald-600 mx-auto grid place-items-center">
                  <Check className="w-8 h-8 stroke-[3]" />
                </div>

                <div className="space-y-1">
                  <h3 className="font-serif text-2xl font-bold text-primary">Requirement Registered!</h3>
                  <p className="text-xs text-slate-500">
                    Your request has been published under the <strong>Requirement</strong> section and routed to our Buying Desk.
                  </p>
                </div>

                <div className="bg-slate-900 text-white rounded-2xl p-4 border border-slate-800 max-w-xs mx-auto space-y-1">
                  <p className="text-[10px] font-mono uppercase tracking-widest text-accent font-bold">Requirement Code</p>
                  <p className="font-mono text-xl font-bold tracking-wider text-white">{submittedCode}</p>
                </div>

                <p className="text-xs text-slate-600 max-w-sm mx-auto leading-relaxed">
                  Your requirement is now live under the <strong>{subcategory}</strong> Requirement Section. Our team will verify matching off-market properties and contact you shortly.
                </p>

                <div className="pt-2 flex justify-center gap-3">
                  <button
                    type="button"
                    onClick={handleCloseModalAndGoToSection}
                    className="bg-accent hover:bg-accent-hover text-primary font-bold text-xs px-6 py-2.5 rounded-full transition shadow-sm inline-flex items-center gap-1.5"
                  >
                    <span>View in Requirement Section</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <Link
                    href="/properties"
                    className="bg-paper hover:bg-slate-100 text-primary border border-line font-bold text-xs px-6 py-2.5 rounded-full transition"
                  >
                    Browse All Listings
                  </Link>
                </div>
              </div>
            ) : (
              /* Submission Form */
              <form onSubmit={handleSubmitRequirement} className="space-y-5">
                <div>
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-accent/15 border border-accent/30 text-accent text-[10px] font-mono font-bold tracking-wider uppercase mb-1.5">
                    <Sparkles className="w-3 h-3" /> Acquisitions Desk
                  </div>
                  <h3 className="font-serif text-2xl font-bold text-primary">
                    Submit Your Property Requirement
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">
                    Provide your contact details. Your requirement will appear directly under the <strong>Requirement</strong> section for verified sellers and our proptech officers.
                  </p>
                </div>

                {/* Selected Specifications Summary Card */}
                <div className="bg-paper border border-line rounded-2xl p-4 text-xs space-y-2">
                  <p className="font-bold text-primary uppercase tracking-wider text-[10px] text-accent">Requirement Summary</p>
                  <div className="grid grid-cols-2 gap-2 text-slate-700">
                    <div><span className="font-semibold text-slate-500">Service:</span> Buying</div>
                    <div><span className="font-semibold text-slate-500">Category:</span> {selectedCategory.toUpperCase()}</div>
                    <div><span className="font-semibold text-slate-500">Type:</span> {subcategory}</div>
                    <div><span className="font-semibold text-slate-500">Location:</span> {location || "Any"}, {city || "Any"}</div>
                    {selectedCategory === "houses" && subcategory !== "Studio Apartment" && (
                      <div className="col-span-2">
                        <span className="font-semibold text-slate-500">BHK:</span> {isCustomBhk ? `${customBhk} BHK (Custom)` : `${bhk} BHK`}
                      </div>
                    )}
                    {(selectedCategory === "lands" || selectedCategory === "industrial") && (
                      <div className="col-span-2 truncate">
                        <span className="font-semibold text-slate-500">Specs:</span> {siteSize === "Custom" ? customSiteSize : siteSize || acres ? `${acres} Acres` : facing || "Standard"}
                      </div>
                    )}
                  </div>
                </div>

                {modalError && (
                  <div className="bg-red-50 border border-red-200 text-red-700 text-xs rounded-xl p-3 flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{modalError}</span>
                  </div>
                )}

                {/* Inputs */}
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-primary uppercase tracking-wider mb-1.5">
                      Contact Number <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <Phone className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
                      <input
                        type="tel"
                        placeholder="10-digit mobile number"
                        value={contactNumber}
                        onChange={(e) => setContactNumber(e.target.value)}
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-line bg-paper text-sm text-primary transition focus:outline-none focus:ring-2 focus:ring-accent"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-primary uppercase tracking-wider mb-1.5">
                      Your Full Name (Optional)
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Ramesh Kumar"
                      value={userName}
                      onChange={(e) => setUserName(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl border border-line bg-paper text-sm text-primary transition focus:outline-none focus:ring-2 focus:ring-accent"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-primary uppercase tracking-wider mb-1.5">
                      Email Address (Optional)
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
                      <input
                        type="email"
                        placeholder="e.g. ramesh@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-line bg-paper text-sm text-primary transition focus:outline-none focus:ring-2 focus:ring-accent"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-primary uppercase tracking-wider mb-1.5">
                      Additional Message / Specific Preferences (Optional)
                    </label>
                    <textarea
                      rows={2}
                      placeholder="Any specific budget range, timeline, gated society preference, or notes..."
                      value={additionalNotes}
                      onChange={(e) => setAdditionalNotes(e.target.value)}
                      className="w-full p-3 rounded-xl border border-line bg-paper text-sm text-primary transition focus:outline-none focus:ring-2 focus:ring-accent"
                    />
                  </div>
                </div>

                <div className="pt-2 flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="px-5 py-2.5 rounded-full border border-line text-xs font-bold text-slate-600 hover:bg-slate-50 transition"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={submittingRequirement}
                    className="px-6 py-2.5 rounded-full bg-accent hover:bg-accent-hover text-primary font-bold text-xs uppercase tracking-wider transition shadow-md inline-flex items-center gap-1.5 disabled:opacity-50"
                  >
                    {submittingRequirement ? (
                      <>
                        <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                        <span>Submitting...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-3.5 h-3.5" />
                        <span>Submit Requirement</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}

          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}

export default function BuyingWorkflowView(props: BuyingWorkflowViewProps) {
  return <BuyingWorkflowContent {...props} />;
}
