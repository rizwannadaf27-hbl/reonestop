"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { 
  Building2, UserCheck, MapPin, Compass, DollarSign, CheckCircle2, 
  AlertCircle, ArrowRight, Sparkles, Send, RefreshCw, X, FileText, 
  Users, Home, Bed, Info
} from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import InnerDynamicLayout from "@/components/ads/InnerDynamicLayout";

const PG_SUBCATEGORIES = [
  "Apartment Flat",
  "Independent House",
  "Bungalow",
  "Villa",
  "Studio Apartment"
];

const ACCOMMODATION_TYPES = [
  "Single Room",
  "Double Sharing",
  "Triple Sharing",
  "Four Sharing",
  "Entire Flat / House",
  "Private Room",
  "Other"
];

interface PGSharingWorkflowViewProps {
  initialAds?: any[];
  initialTestMode?: boolean;
}

export default function PGSharingWorkflowView({ initialAds, initialTestMode }: PGSharingWorkflowViewProps = {}) {
  const service = "PG / Sharing";

  // Navigation / Selection State
  const [subcategory, setSubcategory] = useState<string>("Apartment Flat");
  const [bhk, setBhk] = useState<string>("1");
  const [isCustomBhk, setIsCustomBhk] = useState<boolean>(false);
  const [customBhk, setCustomBhk] = useState<string>("");

  const [city, setCity] = useState<string>("");
  const [location, setLocation] = useState<string>("");

  // Workflow State inside Popup (ad_posting vs looking_for)
  const [submissionWorkflow, setSubmissionWorkflow] = useState<"ad_posting" | "looking_for">("ad_posting");

  // Form Field State
  const [priceOrBudget, setPriceOrBudget] = useState<string>("");
  const [pricingBasis, setPricingBasis] = useState<"Per Person" | "Per Room">("Per Person");
  const [fixedDeposit, setFixedDeposit] = useState<string>("");
  const [carpetArea, setCarpetArea] = useState<string>("");
  const [builtUpArea, setBuiltUpArea] = useState<string>("");
  const [superBuiltUpArea, setSuperBuiltUpArea] = useState<string>("");
  const [furnishingStatus, setFurnishingStatus] = useState<string>("Semi-Furnished");
  const [tenantType, setTenantType] = useState<string>("Single");
  const [accommodationType, setAccommodationType] = useState<string>("Single Room");
  const [customAccommodationType, setCustomAccommodationType] = useState<string>("");
  const [contactNumber, setContactNumber] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [userName, setUserName] = useState<string>("");
  const [additionalDetails, setAdditionalDetails] = useState<string>("");

  // Modal, Error & Loading State
  const [isPopupOpen, setIsPopupOpen] = useState<boolean>(false);
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
  const [submissionSuccess, setSubmissionSuccess] = useState<{
    type: "ad" | "requirement";
    idOrCode: string;
    message: string;
    matchedCount?: number;
  } | null>(null);

  // Showcase Listings State
  const [showcaseTab, setShowcaseTab] = useState<"available" | "requirements" | "both" | "mine">("available");
  const [showcaseProperties, setShowcaseProperties] = useState<any[]>([]);
  const [showcaseRequirements, setShowcaseRequirements] = useState<any[]>([]);
  const [userSubmissions, setUserSubmissions] = useState<any[]>([]);
  const [loadingData, setLoadingData] = useState<boolean>(false);

  // Initial user profile check
  useEffect(() => {
    async function checkUser() {
      try {
        const res = await fetch("/api/auth/me");
        if (res.ok) {
          const data = await res.json();
          if (data.user) {
            setIsLoggedIn(true);
            setUserName(data.user.name || "");
            setEmail(data.user.email || "");
            if (data.user.phone) setContactNumber(data.user.phone);
          }
        }
      } catch (err) {
        console.error("Auth check failed:", err);
      }
    }
    checkUser();
  }, []);

  // Fetch showcase properties & requirements for PG / Sharing
  const loadShowcaseData = async () => {
    try {
      setLoadingData(true);
      
      const propParams = new URLSearchParams({
        subcategory: subcategory || "ALL",
      });
      if (city.trim()) propParams.append("city", city.trim());

      const propRes = await fetch(`/api/pg-sharing?${propParams.toString()}`);
      if (propRes.ok) {
        const data = await propRes.json();
        setShowcaseProperties(data.properties || []);
      }

      const reqRes = await fetch(`/api/requirements?service=PG / Sharing&subcategory=${encodeURIComponent(subcategory)}`);
      if (reqRes.ok) {
        const data = await reqRes.json();
        setShowcaseRequirements(data.requirements || []);
      }

      if (isLoggedIn) {
        const myRes = await fetch(`/api/pg-sharing?mySubmissions=true`);
        if (myRes.ok) {
          const data = await myRes.json();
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
  }, [subcategory, city, isLoggedIn]);

  const handleOpenPopup = (workflow?: "ad_posting" | "looking_for") => {
    const errs: Record<string, string> = {};

    if (!city.trim()) {
      errs.city = "City Name is required before opening submission popup.";
    }
    if (!location.trim()) {
      errs.location = "Location Name is required before opening submission popup.";
    }

    if (subcategory !== "Studio Apartment" && isCustomBhk) {
      const parsed = Number(customBhk);
      if (!Number.isInteger(parsed) || parsed < 4 || parsed > 9) {
        errs.customBhk = "Custom BHK must be a whole number between 4 and 9 only.";
      }
    }

    if (Object.keys(errs).length > 0) {
      setFormErrors(errs);
      return;
    }

    setFormErrors({});
    if (workflow) {
      setSubmissionWorkflow(workflow);
    }
    setIsPopupOpen(true);
  };

  const handleSubmitForm = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};

    if (!city.trim()) errs.city = "City Name is required.";
    if (!location.trim()) errs.location = "Location Name is required.";

    const cleanContact = contactNumber.replace(/\D/g, "");
    if (!cleanContact || cleanContact.length < 10) {
      errs.contactNumber = "Please enter a valid 10-digit contact phone number.";
    }

    const priceNum = Number(priceOrBudget);
    if (!priceOrBudget || isNaN(priceNum) || priceNum <= 0) {
      errs.priceOrBudget = submissionWorkflow === "ad_posting"
        ? "Please enter a valid positive Rental Price."
        : "Please enter your expected Monthly Budget.";
    }

    if (subcategory !== "Studio Apartment" && isCustomBhk) {
      const parsed = Number(customBhk);
      if (!Number.isInteger(parsed) || parsed < 4 || parsed > 9) {
        errs.customBhk = "Custom BHK must be a whole number between 4 and 9.";
      }
    }

    if (Object.keys(errs).length > 0) {
      setFormErrors(errs);
      return;
    }

    setFormErrors({});
    setSubmitting(true);

    try {
      const finalAccommodationType = accommodationType === "Other" && customAccommodationType.trim()
        ? customAccommodationType.trim()
        : accommodationType;

      if (submissionWorkflow === "ad_posting") {
        // AD POSTING → POST /api/pg-sharing
        const payload: any = {
          service: "PG / Sharing",
          category: "House",
          subcategory,
          city: city.trim(),
          location: location.trim(),
          price: priceNum,
          monthlyRent: priceNum,
          pricingBasis,
          fixedDeposit: fixedDeposit ? Number(fixedDeposit) : null,
          carpetArea: carpetArea ? Number(carpetArea) : null,
          builtUpArea: builtUpArea ? Number(builtUpArea) : null,
          superBuiltUpArea: superBuiltUpArea ? Number(superBuiltUpArea) : null,
          furnishingStatus,
          tenantType,
          accommodationType: finalAccommodationType,
          contactNumber: cleanContact,
          email: email.trim() || null,
          userName: userName.trim() || undefined,
          additionalDetails: additionalDetails.trim() || null,
        };

        if (subcategory !== "Studio Apartment") {
          if (isCustomBhk) payload.customBhk = Number(customBhk);
          else payload.bhk = Number(bhk);
        }

        const res = await fetch("/api/pg-sharing", {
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
            message: data.message || "PG / Sharing property advertisement submitted! Pending administrative review before publication.",
            matchedCount: data.matchedRequirementsCount || 0,
          });
          loadShowcaseData();
        } else {
          setFormErrors({ submit: data.error || "Failed to submit property advertisement." });
        }
      } else {
        // REQUIREMENT → POST /api/requirements
        const payload: any = {
          service: "PG / Sharing",
          category: "House",
          subcategory,
          city: city.trim(),
          location: location.trim(),
          contactNumber: cleanContact,
          email: email.trim() || null,
          userName: userName.trim() || (isLoggedIn ? undefined : "Guest Seeker"),
          additionalDetails: additionalDetails.trim() || null,
          tenantType,
          pricingBasis,
          accommodationType: finalAccommodationType,
          furnishingStatus,
          budget: priceNum,
          monthlyBudget: priceNum,
          fixedDeposit: fixedDeposit ? Number(fixedDeposit) : undefined,
        };

        if (subcategory !== "Studio Apartment") {
          if (isCustomBhk) payload.customBhk = Number(customBhk);
          else payload.bhk = Number(bhk);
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
            message: "Your PG / Sharing accommodation requirement has been registered! Our matching engine will automatically connect you with verified properties.",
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
            <Sparkles className="w-3.5 h-3.5" /> RE-Services &bull; PG / SHARING
          </div>
          
          <h1 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-white">
            PG &amp; Sharing Accommodation Desk
          </h1>
          
          <p className="text-slate-300 text-sm sm:text-base max-w-3xl leading-relaxed font-normal">
            Co-living rooms, paying guest accommodations, and shared flats for students and working professionals. Zero brokerage assistance, verified hosts, and automated requirement cross-checking.
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-3">
            <span className="text-xs font-mono uppercase tracking-wider text-slate-400 font-bold">
              Service Workflow:
            </span>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white">
              <Building2 className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>Ad Posting (Property Available)</span>
            </div>
            <span className="text-slate-500 text-xs">&amp;</span>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white">
              <UserCheck className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>Looking For (Accommodation Requirement)</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Form Interface */}
      <main className="flex-1 w-full">
        <InnerDynamicLayout page="inner" maxWidth="max-w-[1440px]" initialAds={initialAds} initialTestMode={initialTestMode}>
        
        {/* Step 1: Subcategory & BHK Configuration */}
        <div className="bg-white border border-line rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
          <div className="border-b border-line pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#D4AF37]">
                Step 1 of 3
              </span>
              <h2 className="font-serif text-xl sm:text-2xl font-bold text-primary">
                House &bull; Subcategory Selection
              </h2>
            </div>
            <span className="text-xs font-mono text-slate-400">
              Main Category: <strong className="text-primary font-bold">House</strong>
            </span>
          </div>

          {/* Subcategories (5 options in exact order) */}
          <div className="space-y-3">
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
              Select Property Subcategory
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
              {PG_SUBCATEGORIES.map((sub) => {
                const isSubSelected = subcategory === sub;
                return (
                  <button
                    key={sub}
                    type="button"
                    onClick={() => {
                      setSubcategory(sub);
                      if (sub === "Studio Apartment") {
                        setIsCustomBhk(false);
                        setCustomBhk("");
                      }
                    }}
                    className={`p-3.5 rounded-2xl text-xs font-bold border transition text-center cursor-pointer ${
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
          {subcategory !== "Studio Apartment" && (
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

                {/* Custom BHK Button (4 to 9 only) */}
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
              Specify where the PG / Sharing accommodation is located or where you are searching for accommodation.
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
                  placeholder="e.g. Bangalore, Mumbai, Pune, Dharwad, Hubli"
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
                  placeholder="e.g. Koramangala, Indiranagar, Whitefield, Rajatgiri"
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
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-xs text-slate-500 text-center sm:text-left">
                {submissionWorkflow === "looking_for" ? (
                  <span>Looking for PG / Sharing? Open the form to specify budget (per person/room), preferences, and roommate details.</span>
                ) : (
                  <span>Have accommodation available? Open the form to specify pricing, sharing type, specs &amp; host details.</span>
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
          </div>
        )}

        {/* Live Marketplace & Requirements Showcase Section */}
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-line pb-4">
            <div>
              <h3 className="font-serif text-2xl font-bold text-primary">
                Live PG / Sharing Listings &amp; Requirements
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Explore active accommodation advertisements and seeker requirements for {subcategory} in {city || "India"}.
              </p>
            </div>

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
              <p className="text-xs">Loading listings...</p>
            </div>
          ) : showcaseTab === "available" ? (
            showcaseProperties.length === 0 ? (
              <div className="bg-white border border-line rounded-3xl p-10 text-center text-slate-400 space-y-2">
                <Home className="w-8 h-8 mx-auto text-slate-300" />
                <p className="font-bold text-slate-600 text-sm">No PG / Sharing properties listed yet for {subcategory}.</p>
                <p className="text-xs max-w-md mx-auto">
                  Be the first to post a PG or co-living space available!
                </p>
                <button
                  type="button"
                  onClick={() => handleOpenPopup("ad_posting")}
                  className="mt-3 px-5 py-2.5 rounded-full bg-[#D4AF37] text-slate-950 font-bold text-xs cursor-pointer"
                >
                  Post PG / Sharing Ad
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {showcaseProperties.map((prop) => (
                  <div key={prop.id} className="bg-white border border-line rounded-3xl overflow-hidden shadow-xs hover:shadow-md transition">
                    <div className="p-5 space-y-3">
                      <div className="flex items-center justify-between text-[10px] font-mono font-bold uppercase tracking-wider text-[#D4AF37]">
                        <span>{prop.subcategory} {prop.bhk ? `(${prop.bhk} BHK)` : ""}</span>
                        <span className="bg-slate-100 text-slate-700 px-2 py-0.5 rounded-full">{prop.pricingBasis || "Per Person"}</span>
                      </div>
                      <h4 className="font-bold text-primary text-sm line-clamp-1">{prop.title}</h4>
                      <div className="text-base font-bold text-emerald-700">
                        {formatPrice(prop.monthlyRent || prop.price)} / month <span className="text-xs font-normal text-slate-500">({prop.pricingBasis || "Per Person"})</span>
                      </div>
                      <div className="flex items-center gap-1 text-xs text-slate-500">
                        <MapPin className="w-3.5 h-3.5 text-accent shrink-0" />
                        <span className="truncate">{prop.locality?.name || prop.fullAddress}, {prop.city?.name}</span>
                      </div>
                      <div className="flex items-center gap-2 text-[11px] text-slate-600 pt-1 border-t border-line">
                        <span className="px-2 py-0.5 rounded bg-paper font-semibold">{prop.ownerType || "Single Room"}</span>
                        <span className="px-2 py-0.5 rounded bg-paper">{prop.furnishingStatus || "Semi-Furnished"}</span>
                      </div>
                    </div>
                    <div className="p-4 bg-paper border-t border-line flex items-center justify-between text-xs">
                      <span className="text-slate-500 font-mono text-[10px]">
                        Accommodation: {prop.ownerType || "Host"}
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
                <UserCheck className="w-8 h-8 mx-auto text-slate-300" />
                <p className="font-bold text-slate-600 text-sm">No seeker requirements registered yet for {subcategory}.</p>
                <p className="text-xs max-w-md mx-auto">
                  Submit your PG / Sharing requirement to get auto-matched with verified rooms and spaces.
                </p>
                <button
                  type="button"
                  onClick={() => handleOpenPopup("looking_for")}
                  className="mt-3 px-5 py-2.5 rounded-full bg-[#D4AF37] text-slate-950 font-bold text-xs cursor-pointer"
                >
                  Post Requirement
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
                          Budget: {formatPrice(Number(req.specifications.budget))} / month
                          {req.specifications?.pricingBasis && (
                            <span className="text-[11px] font-normal text-slate-500 ml-1">({req.specifications.pricingBasis})</span>
                          )}
                        </p>
                      )}
                      {req.specifications?.accommodationType && (
                        <p className="text-[11px] text-slate-600 mt-0.5">
                          Type: <span className="font-semibold">{req.specifications.accommodationType}</span>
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
            <div className="space-y-8">
              {/* Subsection 1: Properties */}
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-line pb-2">
                  <div className="flex items-center gap-2">
                    <Building2 className="w-4 h-4 text-[#D4AF37]" />
                    <h4 className="font-serif font-bold text-base text-primary">
                      Available PG / Sharing Accommodations ({showcaseProperties.length})
                    </h4>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleOpenPopup("ad_posting")}
                    className="text-xs font-bold text-accent hover:underline inline-flex items-center gap-1"
                  >
                    <span>+ Post Ad</span>
                  </button>
                </div>

                {showcaseProperties.length === 0 ? (
                  <p className="text-xs text-slate-400 italic">No property advertisements found for {subcategory}.</p>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {showcaseProperties.map((prop) => (
                      <div key={prop.id} className="bg-white border border-line rounded-3xl overflow-hidden shadow-xs hover:shadow-md transition">
                        <div className="p-5 space-y-2">
                          <div className="flex items-center justify-between text-[10px] font-mono font-bold uppercase tracking-wider text-[#D4AF37]">
                            <span>{prop.subcategory}</span>
                            <span className="bg-slate-100 text-slate-700 px-2 py-0.5 rounded-full">{prop.pricingBasis || "Per Person"}</span>
                          </div>
                          <h4 className="font-bold text-primary text-sm line-clamp-1">{prop.title}</h4>
                          <div className="text-base font-bold text-emerald-700">
                            {formatPrice(prop.monthlyRent || prop.price)} / month <span className="text-xs font-normal text-slate-500">({prop.pricingBasis || "Per Person"})</span>
                          </div>
                          <div className="flex items-center gap-1 text-xs text-slate-500">
                            <MapPin className="w-3.5 h-3.5 text-accent shrink-0" />
                            <span className="truncate">{prop.locality?.name || prop.fullAddress}, {prop.city?.name}</span>
                          </div>
                        </div>
                        <div className="p-4 bg-paper border-t border-line flex items-center justify-between text-xs">
                          <span className="text-slate-500 font-mono text-[10px]">
                            Type: {prop.ownerType || "Single Room"}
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
                              Budget: {formatPrice(Number(req.specifications.budget))} / month
                              {req.specifications?.pricingBasis && (
                                <span className="text-[11px] font-normal text-slate-500 ml-1">({req.specifications.pricingBasis})</span>
                              )}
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
            </div>
          ) : (
            /* My Submissions Tab */
            userSubmissions.length === 0 ? (
              <div className="bg-white border border-line rounded-3xl p-10 text-center text-slate-400 space-y-2">
                <FileText className="w-8 h-8 mx-auto text-slate-300" />
                <p className="font-bold text-slate-600 text-sm">No PG / Sharing submissions recorded for your account yet.</p>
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

            {/* Modal Header */}
            <div className="mb-5 border-b border-line pb-4">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/30 text-[#D4AF37] text-[10px] font-mono font-bold uppercase tracking-wider mb-2">
                {service} &bull; {submissionWorkflow === "ad_posting" ? "Ad Posting (Property Available)" : "Looking For (Requirement)"}
              </div>
              <h3 className="font-serif text-2xl font-bold text-primary">
                {submissionWorkflow === "ad_posting" 
                  ? `Submit ${subcategory} Available for PG / Sharing`
                  : `Submit PG / Sharing Requirement: ${subcategory}`}
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                Location: <strong>{location}, {city}</strong> {subcategory !== "Studio Apartment" ? `(${isCustomBhk ? customBhk : bhk} BHK)` : ""}
              </p>
            </div>

            {formErrors.submit && (
              <div className="mb-4 p-4 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
                <span>{formErrors.submit}</span>
              </div>
            )}

            {/* TWO SEPARATE BUTTONS OPTION (MATCHING SCREENSHOT PIC 3) */}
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
                  <DollarSign className="w-4 h-4" /> Financial Terms (PG / Sharing)
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {/* Rental Price / Budget */}
                  <div>
                    <label className="block font-bold text-primary mb-1">
                      {submissionWorkflow === "ad_posting" ? "Rental Price (INR) *" : "Expected Monthly Budget (INR) *"}
                    </label>
                    <input
                      type="number"
                      min={0}
                      value={priceOrBudget}
                      onChange={(e) => setPriceOrBudget(e.target.value)}
                      placeholder="e.g. 8500"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-line bg-white text-primary text-xs focus:ring-1 focus:ring-accent"
                    />
                    {formErrors.priceOrBudget && (
                      <p className="text-red-600 font-semibold mt-1">{formErrors.priceOrBudget}</p>
                    )}
                  </div>

                  {/* Pricing Basis (Per Person or Per Room) */}
                  <div>
                    <label className="block font-bold text-primary mb-1">
                      Rental Pricing Basis *
                    </label>
                    <select
                      value={pricingBasis}
                      onChange={(e) => setPricingBasis(e.target.value as "Per Person" | "Per Room")}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-line bg-white text-primary text-xs focus:ring-1 focus:ring-accent font-semibold"
                    >
                      <option value="Per Person">Per Person (Per Bed / Sharing)</option>
                      <option value="Per Room">Per Room (Private / Entire Room)</option>
                    </select>
                    <span className="text-[10px] text-slate-400">Specifies billing calculation unit</span>
                  </div>

                  {/* Fixed Deposit */}
                  <div>
                    <label className="block font-bold text-primary mb-1">
                      {submissionWorkflow === "ad_posting" ? "Fixed Deposit (INR)" : "Expected Deposit (INR)"}
                    </label>
                    <input
                      type="number"
                      min={0}
                      value={fixedDeposit}
                      onChange={(e) => setFixedDeposit(e.target.value)}
                      placeholder="e.g. 15000"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-line bg-white text-primary text-xs focus:ring-1 focus:ring-accent"
                    />
                    <span className="text-[10px] text-slate-400">Refundable security deposit</span>
                  </div>
                </div>
              </div>

              {/* Accommodation & Furnishing Details */}
              <div className="bg-paper p-4 rounded-2xl border border-line space-y-4">
                <h4 className="font-bold text-primary uppercase tracking-wider text-[11px] flex items-center gap-1.5 text-[#D4AF37]">
                  <Bed className="w-4 h-4" /> Accommodation &amp; Property Specs
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {/* Property / Accommodation Type */}
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">
                      Accommodation Type
                    </label>
                    <select
                      value={accommodationType}
                      onChange={(e) => setAccommodationType(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-line bg-white text-xs text-primary"
                    >
                      {ACCOMMODATION_TYPES.map((t) => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </select>
                  </div>

                  {/* Furnishing Status */}
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Furnishing Status</label>
                    <select
                      value={furnishingStatus}
                      onChange={(e) => setFurnishingStatus(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-line bg-white text-xs text-primary"
                    >
                      <option value="Semi-Furnished">Semi-Furnished</option>
                      <option value="Fully Furnished">Fully Furnished</option>
                      <option value="Unfurnished">Unfurnished</option>
                    </select>
                  </div>

                  {/* Tenant Type */}
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Tenant Preference</label>
                    <select
                      value={tenantType}
                      onChange={(e) => setTenantType(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-line bg-white text-xs text-primary"
                    >
                      <option value="Single">Single (Bachelors / Working Pros)</option>
                      <option value="Students">Students Only</option>
                      <option value="Working Professionals">Working Professionals Only</option>
                      <option value="Nuclear Family">Nuclear Family</option>
                      <option value="Any">Any / Open</option>
                    </select>
                  </div>
                </div>

                {accommodationType === "Other" && (
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Custom Accommodation Type</label>
                    <input
                      type="text"
                      value={customAccommodationType}
                      onChange={(e) => setCustomAccommodationType(e.target.value)}
                      placeholder="e.g. Penthouse Studio Room with Terrace"
                      className="w-full px-3 py-2 rounded-xl border border-line bg-white text-xs"
                    />
                  </div>
                )}

                {/* Optional Property Areas */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-line">
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Carpet Area (sq ft)</label>
                    <input
                      type="number"
                      min={0}
                      value={carpetArea}
                      onChange={(e) => setCarpetArea(e.target.value)}
                      placeholder="e.g. 550"
                      className="w-full px-3 py-2 rounded-xl border border-line bg-white text-xs"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Built-up Area (sq ft)</label>
                    <input
                      type="number"
                      min={0}
                      value={builtUpArea}
                      onChange={(e) => setBuiltUpArea(e.target.value)}
                      placeholder="e.g. 700"
                      className="w-full px-3 py-2 rounded-xl border border-line bg-white text-xs"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Super Built-up (sq ft)</label>
                    <input
                      type="number"
                      min={0}
                      value={superBuiltUpArea}
                      onChange={(e) => setSuperBuiltUpArea(e.target.value)}
                      placeholder="e.g. 850"
                      className="w-full px-3 py-2 rounded-xl border border-line bg-white text-xs"
                    />
                  </div>
                </div>
              </div>

              {/* Contact Information */}
              <div className="bg-paper p-4 rounded-2xl border border-line space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-primary uppercase tracking-wider text-[11px] text-[#D4AF37]">
                    Contact Information {isLoggedIn ? "(Prepopulated from Profile)" : ""}
                  </h4>
                  {isLoggedIn && (
                    <span className="text-[10px] font-mono text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                      Logged-in User
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">
                      Contact Number <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="tel"
                      value={contactNumber}
                      onChange={(e) => setContactNumber(e.target.value)}
                      placeholder="10-digit mobile number"
                      className="w-full px-3 py-2 rounded-xl border border-line bg-white text-xs"
                    />
                    {formErrors.contactNumber && (
                      <p className="text-red-600 font-semibold mt-1">{formErrors.contactNumber}</p>
                    )}
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Email Address (Optional)</label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="your.email@example.com"
                      className="w-full px-3 py-2 rounded-xl border border-line bg-white text-xs"
                    />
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

              {/* Additional Details / Notes */}
              <div>
                <label className="block font-bold text-slate-700 mb-1">Additional Details / Notes</label>
                <textarea
                  rows={3}
                  value={additionalDetails}
                  onChange={(e) => setAdditionalDetails(e.target.value)}
                  placeholder="Any specific co-living amenities, food inclusions, WiFi, curfew, or roommate preferences..."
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
                            ? "Post Property for PG / Sharing"
                            : "Submit PG / Sharing Requirement"}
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
