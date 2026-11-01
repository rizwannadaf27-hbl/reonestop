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
  Building, ChevronRight, Check, UserCheck, Clock, Eye, 
  EyeOff, Lock, Upload, Image as ImageIcon, DollarSign,
  Layers, FileText
} from "lucide-react";

type MainCategory = "House" | "Lands" | "Industrial" | "Commercial";

const SUBCATEGORIES: Record<MainCategory, string[]> = {
  House: [
    "Apartment Flat",
    "Independent House",
    "Bungalow",
    "Villa",
    "Studio Apartment",
  ],
  Lands: [
    "Developer Sites",
    "Plots",
    "Agriculture Land",
    "Resort",
  ],
  Industrial: [
    "Industrial Site",
    "Industrial Building",
  ],
  Commercial: [
    "Hotel",
    "Complex",
    "Shops",
    "Land",
  ],
};

const OWNER_TYPES_BY_SUBCATEGORY: Record<string, string[]> = {
  // House
  "Apartment Flat": ["Single", "Family", "Builder", "Bank Property"],
  "Independent House": ["Single", "Family", "Builder", "Bank Property"],
  "Bungalow": ["Single", "Family", "Builder", "Bank Property"],
  "Villa": ["Single", "Family", "Builder", "Bank Property"],
  "Studio Apartment": ["Single", "Family", "Builder", "Bank Property"],
  // Lands
  "Developer Sites": ["Single", "Family", "Bank Property", "Builder"],
  "Plots": ["Single", "Family", "Bank Property"],
  "Agriculture Land": ["Single", "Family", "Bank Property"],
  "Resort": ["Single", "Family", "Bank Property"],
  // Industrial
  "Industrial Site": ["Single", "Family", "Bank Property"],
  "Industrial Building": ["Single", "Family", "Bank Property"],
  // Commercial
  "Hotel": ["Single", "Family", "Bank Property"],
  "Complex": ["Single", "Family", "Bank Property"],
  "Shops": ["Single", "Family", "Bank Property"],
  "Land": ["Single", "Family", "Bank Property"],
};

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

interface PublicPropertyItem {
  id: string;
  title: string;
  slug: string;
  price: number;
  category?: string;
  subcategory?: string;
  bhk?: number | null;
  carpetArea?: number | null;
  city?: { name: string };
  locality?: { name: string };
  images?: { url: string }[];
  ownerType?: string | null;
  status: string;
}

interface SellingWorkflowViewProps {
  initialAds?: any[];
  initialTestMode?: boolean;
}

function SellingWorkflowContent({ initialAds, initialTestMode }: SellingWorkflowViewProps) {
  const searchParams = useSearchParams();

  const [comingSoonInfo, setComingSoonInfo] = useState<{ isComingSoon: boolean; isHomeOverride: boolean; remarks?: string } | null>(null);

  useEffect(() => {
    async function checkComingSoon() {
      try {
        const res = await fetch("/api/coming-soon/status", { cache: "no-store" });
        if (res.ok) {
          const data = await res.json();
          const info = data.statuses?.["selling"];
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

  // Step 1: Main Category (Exact order: House, Lands, Industrial, Commercial)
  const initialCategoryParam = searchParams.get("category");
  const resolveCategory = (param: string | null): MainCategory => {
    if (!param) return "House";
    const low = param.toLowerCase();
    if (low === "house" || low === "houses" || low === "homes") return "House";
    if (low === "lands" || low === "land") return "Lands";
    if (low === "industrial" || low === "industry") return "Industrial";
    if (low === "commercial") return "Commercial";
    return "House";
  };

  const [selectedCategory, setSelectedCategory] = useState<MainCategory>(resolveCategory(initialCategoryParam));

  // Step 2: Subcategory
  const [subcategory, setSubcategory] = useState<string>("Apartment Flat");

  // Step 3: Location Inputs
  const [city, setCity] = useState<string>("");
  const [location, setLocation] = useState<string>("");

  // BHK Selection (House only, not studio apartment)
  const [bhk, setBhk] = useState<string>("2");
  const [isCustomBhk, setIsCustomBhk] = useState<boolean>(false);
  const [customBhk, setCustomBhk] = useState<string>("");

  // Step 4: Submission Popup State
  const [isPopupOpen, setIsPopupOpen] = useState<boolean>(false);
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [submissionSuccess, setSubmissionSuccess] = useState<any | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  // Popup Form Fields
  // House Area
  const [superBuiltUpArea, setSuperBuiltUpArea] = useState<string>("");
  const [builtUpArea, setBuiltUpArea] = useState<string>("");
  const [carpetArea, setCarpetArea] = useState<string>("");
  const [furnishingStatus, setFurnishingStatus] = useState<string>("Semi-Furnished");

  // Lands & Commercial Land Fields
  const [siteSize, setSiteSize] = useState<string>("30x40");
  const [customSiteSize, setCustomSiteSize] = useState<string>("");
  const [siteFacing, setSiteFacing] = useState<string>("");
  const [developerName, setDeveloperName] = useState<string>("");
  const [layoutName, setLayoutName] = useState<string>("");
  const [acres, setAcres] = useState<string>("");
  const [landSize, setLandSize] = useState<string>("");
  const [landFacing, setLandFacing] = useState<string>("");

  // Industrial Fields
  const [industrialAreaName, setIndustrialAreaName] = useState<string>("");

  // Commercial Hotel & Complex
  const [hotelRooms, setHotelRooms] = useState<string>("");

  // Private Confidential Selling Reason Fields (CRITICAL: Never public!)
  const [whySellingBuilding, setWhySellingBuilding] = useState<string>("");
  const [whySellingShops, setWhySellingShops] = useState<string>("");
  const [whatAndWhySellingComplex, setWhatAndWhySellingComplex] = useState<string>("");

  // Pricing & Contact & Owner Details
  const [pricingMode, setPricingMode] = useState<"total" | "per_sqft">("total");
  const [price, setPrice] = useState<string>("");
  const [pricePerSqFt, setPricePerSqFt] = useState<string>("");
  const [ownerType, setOwnerType] = useState<string>("Single");
  const [contactNumber, setContactNumber] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [guestName, setGuestName] = useState<string>("");
  const [description, setDescription] = useState<string>("");
  const [additionalDetails, setAdditionalDetails] = useState<string>("");
  const [imageUrlInput, setImageUrlInput] = useState<string>("");
  const [images, setImages] = useState<string[]>([]);

  // Helper to determine effective area in sqft based on category and entered values
  const getEffectiveAreaSqFt = (): { sqft: number | null; label: string } => {
    // 1. House: prefer super built up area, then built up area, then carpet area
    if (selectedCategory === "House") {
      const superArea = parseFloat(superBuiltUpArea);
      if (!isNaN(superArea) && superArea > 0) return { sqft: superArea, label: `Super Built-up Area (${superArea.toLocaleString("en-IN")} sqft)` };
      const builtArea = parseFloat(builtUpArea);
      if (!isNaN(builtArea) && builtArea > 0) return { sqft: builtArea, label: `Built-up Area (${builtArea.toLocaleString("en-IN")} sqft)` };
      const carpet = parseFloat(carpetArea);
      if (!isNaN(carpet) && carpet > 0) return { sqft: carpet, label: `Carpet Area (${carpet.toLocaleString("en-IN")} sqft)` };
      return { sqft: null, label: "Area not specified yet" };
    }

    // 2. Lands: plots / developer sites
    if (selectedCategory === "Lands") {
      if (subcategory === "Developer Sites" || subcategory === "Plots") {
        if (siteSize === "30x40") return { sqft: 1200, label: "Site Size 30x40 (1,200 sqft)" };
        if (siteSize === "30x50") return { sqft: 1500, label: "Site Size 30x50 (1,500 sqft)" };
        if (siteSize === "40x60") return { sqft: 2400, label: "Site Size 40x60 (2,400 sqft)" };
        if (siteSize === "50x80") return { sqft: 4000, label: "Site Size 50x80 (4,000 sqft)" };
        if (siteSize === "Custom" && customSiteSize) {
          const match = customSiteSize.match(/^(\d+(?:\.\d+)?)\s*[xX*]\s*(\d+(?:\.\d+)?)/);
          if (match) {
            const sqft = parseFloat(match[1]) * parseFloat(match[2]);
            return { sqft, label: `Custom Dimensions (${sqft.toLocaleString("en-IN")} sqft)` };
          }
          const num = parseFloat(customSiteSize.replace(/[^0-9.]/g, ""));
          if (!isNaN(num) && num > 0) return { sqft: num, label: `Custom Size (${num.toLocaleString("en-IN")} sqft)` };
        }
      }
      if (subcategory === "Agriculture Land" || subcategory === "Resort") {
        const acresVal = parseFloat(acres);
        if (!isNaN(acresVal) && acresVal > 0) {
          const sqft = Math.round(acresVal * 43560);
          return { sqft, label: `${acresVal} Acres (${sqft.toLocaleString("en-IN")} sqft)` };
        }
      }
      return { sqft: null, label: "Area not specified yet" };
    }

    // 3. Industrial
    if (selectedCategory === "Industrial") {
      if (siteSize === "40x60") return { sqft: 2400, label: "Site Size 40x60 (2,400 sqft)" };
      if (siteSize === "50x80") return { sqft: 4000, label: "Site Size 50x80 (4,000 sqft)" };
      if (siteSize === "100x100") return { sqft: 10000, label: "Site Size 100x100 (10,000 sqft)" };
      if (siteSize === "Custom" && customSiteSize) {
        const match = customSiteSize.match(/^(\d+(?:\.\d+)?)\s*[xX*]\s*(\d+(?:\.\d+)?)/);
        if (match) {
          const sqft = parseFloat(match[1]) * parseFloat(match[2]);
          return { sqft, label: `Custom Dimensions (${sqft.toLocaleString("en-IN")} sqft)` };
        }
        const num = parseFloat(customSiteSize.replace(/[^0-9.]/g, ""));
        if (!isNaN(num) && num > 0) return { sqft: num, label: `Custom Size (${num.toLocaleString("en-IN")} sqft)` };
      }
      return { sqft: null, label: "Area not specified yet" };
    }

    // 4. Commercial Land
    if (selectedCategory === "Commercial" && subcategory === "Land") {
      if (landSize) {
        const match = landSize.match(/^(\d+(?:\.\d+)?)\s*[xX*]\s*(\d+(?:\.\d+)?)/);
        if (match) {
          const sqft = parseFloat(match[1]) * parseFloat(match[2]);
          return { sqft, label: `Land Dimensions (${sqft.toLocaleString("en-IN")} sqft)` };
        }
        const num = parseFloat(landSize.replace(/[^0-9.]/g, ""));
        if (!isNaN(num) && num > 0) return { sqft: num, label: `Land Size (${num.toLocaleString("en-IN")} sqft)` };
      }
    }

    return { sqft: null, label: "Area not specified yet" };
  };

  // Live currency formatter (Supports massive amounts with NO UPPER LIMIT: Thousands, Lakhs, Crores, Hundreds of Crores)
  const formatIndianPricePreview = (amountStr: string) => {
    const num = parseFloat(amountStr);
    if (isNaN(num) || num <= 0) return null;

    if (num >= 10000000) {
      const cr = num / 10000000;
      return `₹ ${cr.toLocaleString("en-IN", { maximumFractionDigits: 2 })} Crore (₹ ${num.toLocaleString("en-IN")})`;
    } else if (num >= 100000) {
      const lakh = num / 100000;
      return `₹ ${lakh.toLocaleString("en-IN", { maximumFractionDigits: 2 })} Lakh (₹ ${num.toLocaleString("en-IN")})`;
    } else {
      return `₹ ${num.toLocaleString("en-IN")}`;
    }
  };

  // Synchronize pricing inputs
  const handlePriceChange = (val: string) => {
    setPrice(val);
    if (formErrors.price) setFormErrors(prev => ({ ...prev, price: "" }));

    const num = parseFloat(val);
    const { sqft } = getEffectiveAreaSqFt();
    if (!isNaN(num) && num > 0 && sqft && sqft > 0) {
      setPricePerSqFt(Math.round(num / sqft).toString());
    } else if (!val) {
      setPricePerSqFt("");
    }
  };

  const handlePricePerSqFtChange = (val: string) => {
    setPricePerSqFt(val);
    if (formErrors.price) setFormErrors(prev => ({ ...prev, price: "" }));

    const rate = parseFloat(val);
    const { sqft } = getEffectiveAreaSqFt();
    if (!isNaN(rate) && rate > 0 && sqft && sqft > 0) {
      setPrice(Math.round(rate * sqft).toString());
    } else if (!val) {
      setPrice("");
    }
  };

  // Auto-update price when area changes if in per_sqft mode
  useEffect(() => {
    if (pricingMode === "per_sqft" && pricePerSqFt) {
      const rate = parseFloat(pricePerSqFt);
      const { sqft } = getEffectiveAreaSqFt();
      if (!isNaN(rate) && rate > 0 && sqft && sqft > 0) {
        setPrice(Math.round(rate * sqft).toString());
      }
    }
  }, [superBuiltUpArea, builtUpArea, carpetArea, siteSize, customSiteSize, acres, landSize, pricingMode]);

  // Validation Errors
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  // Auth Context
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<"form" | "showcase" | "my-submissions">("form");
  const [userSubmissions, setUserSubmissions] = useState<any[]>([]);
  const [loadingSubmissions, setLoadingSubmissions] = useState<boolean>(false);
  const [showcaseProperties, setShowcaseProperties] = useState<PublicPropertyItem[]>([]);
  const [loadingShowcase, setLoadingShowcase] = useState<boolean>(false);

  // Load User profile on mount if authenticated
  useEffect(() => {
    async function checkAuth() {
      try {
        const res = await fetch("/api/auth/me");
        if (res.ok) {
          const data = await res.json();
          if (data.user) {
            setIsLoggedIn(true);
            if (data.user.name) setGuestName(data.user.name);
            if (data.user.email) setEmail(data.user.email);
            if (data.user.phone) setContactNumber(data.user.phone);
          }
        }
      } catch (err) {
        // Guest mode
      }
    }
    checkAuth();
  }, []);

  // Sync from URL Search Params on Mount
  useEffect(() => {
    const cat = resolveCategory(searchParams.get("category"));
    setSelectedCategory(cat);

    const sub = searchParams.get("subcategory");
    if (sub && SUBCATEGORIES[cat].includes(sub)) {
      setSubcategory(sub);
    } else {
      setSubcategory(SUBCATEGORIES[cat][0]);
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

  // Update available owner types when subcategory changes
  useEffect(() => {
    const availableTypes = OWNER_TYPES_BY_SUBCATEGORY[subcategory] || ["Single", "Family", "Bank Property"];
    if (!availableTypes.includes(ownerType)) {
      setOwnerType(availableTypes[0]);
    }
  }, [subcategory]);

  // Fetch showcase properties
  useEffect(() => {
    async function loadShowcase() {
      setLoadingShowcase(true);
      try {
        const params = new URLSearchParams({
          category: selectedCategory,
          subcategory,
        });
        const res = await fetch(`/api/selling?${params.toString()}`);
        if (res.ok) {
          const data = await res.json();
          setShowcaseProperties(data.properties || []);
        }
      } catch (err) {
        console.error("Failed to load showcase properties:", err);
      } finally {
        setLoadingShowcase(false);
      }
    }
    loadShowcase();
  }, [selectedCategory, subcategory]);

  // Load user submissions if logged in
  const loadMySubmissions = async () => {
    if (!isLoggedIn) return;
    setLoadingSubmissions(true);
    try {
      const res = await fetch("/api/selling?mySubmissions=true");
      if (res.ok) {
        const data = await res.json();
        setUserSubmissions(data.submissions || []);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingSubmissions(false);
    }
  };

  const handleCategoryChange = (cat: MainCategory) => {
    setSelectedCategory(cat);
    setSubcategory(SUBCATEGORIES[cat][0]);
    setFormErrors({});
  };

  // Open Popup after Step 1 Validation
  const handleOpenSubmissionPopup = () => {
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

  // Validate Popup Form
  const validatePopupForm = (): boolean => {
    const errors: Record<string, string> = {};

    // Price validation
    const numPrice = Number(price);
    if (!price || isNaN(numPrice) || numPrice <= 0) {
      errors.price = "Valid positive Property Price is required";
    }

    // Contact number validation
    const cleanPhone = contactNumber.trim();
    if (!cleanPhone || cleanPhone.length < 10) {
      errors.contactNumber = "Valid contact number (at least 10 digits) is required";
    }

    // Owner type
    if (!ownerType) {
      errors.ownerType = "Owner Type selection is required";
    }

    // Category specifics
    if (selectedCategory === "House") {
      const numCarpet = Number(carpetArea);
      if (!carpetArea || isNaN(numCarpet) || numCarpet <= 0) {
        errors.carpetArea = "Carpet Area must be a positive number";
      }
    }

    if (selectedCategory === "Lands") {
      if (subcategory === "Developer Sites" || subcategory === "Plots") {
        const effSize = siteSize === "Custom" ? customSiteSize : siteSize;
        if (!effSize || !effSize.trim()) {
          errors.siteSize = "Site Size is required";
        }
      } else if (subcategory === "Agriculture Land" || subcategory === "Resort") {
        const numAcres = parseFloat(acres);
        if (!acres || isNaN(numAcres) || numAcres <= 0) {
          errors.acres = "Number of Acres must be a positive number (> 0)";
        }
      }
    }

    if (selectedCategory === "Industrial") {
      if (subcategory === "Industrial Site") {
        const effSize = siteSize === "Custom" ? customSiteSize : siteSize;
        if (!effSize || !effSize.trim()) {
          errors.siteSize = "Site Size is required";
        }
      }
    }

    if (selectedCategory === "Commercial") {
      if (subcategory === "Land") {
        if (!landSize.trim()) {
          errors.landSize = "Land Size is required";
        }
      } else if (subcategory === "Hotel") {
        const numRooms = parseInt(hotelRooms, 10);
        if (!hotelRooms || isNaN(numRooms) || numRooms <= 0) {
          errors.hotelRooms = "Number of Rooms must be a positive whole number (> 0)";
        }
      }
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  // Handle Form Submission
  const handleSubmitProperty = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    if (!validatePopupForm()) {
      return;
    }

    setSubmitting(true);

    try {
      const payload: any = {
        category: selectedCategory,
        subcategory,
        cityName: city.trim(),
        locationName: location.trim(),
        price: Number(price),
        pricePerSqFt: pricePerSqFt ? Number(pricePerSqFt) : undefined,
        currency: "INR",
        ownerType,
        contactNumber: contactNumber.trim(),
        email: email.trim() || null,
        guestName: guestName.trim() || (isLoggedIn ? undefined : "Guest Submitter"),
        description: description.trim() || undefined,
        images,
      };

      // House specifics
      if (selectedCategory === "House") {
        if (subcategory !== "Studio Apartment") {
          payload.bhk = isCustomBhk ? Number(customBhk) : Number(bhk);
          payload.isCustomBhk = isCustomBhk;
          payload.customBhk = isCustomBhk ? Number(customBhk) : null;
        }
        payload.carpetArea = Number(carpetArea);
        if (builtUpArea) payload.builtUpArea = Number(builtUpArea);
        if (superBuiltUpArea) payload.superBuiltUpArea = Number(superBuiltUpArea);
        payload.furnishingStatus = furnishingStatus;
      }

      // Lands specifics
      if (selectedCategory === "Lands") {
        if (subcategory === "Developer Sites" || subcategory === "Plots") {
          payload.siteSize = siteSize === "Custom" ? customSiteSize.trim() : siteSize;
          if (siteFacing) payload.siteFacing = siteFacing;
          if (developerName) payload.developerName = developerName.trim();
          if (layoutName) payload.layoutName = layoutName.trim();
        } else {
          payload.acres = parseFloat(acres);
          if (additionalDetails) payload.additionalDetails = additionalDetails.trim();
        }
      }

      // Industrial specifics
      if (selectedCategory === "Industrial") {
        if (subcategory === "Industrial Site") {
          payload.siteSize = siteSize === "Custom" ? customSiteSize.trim() : siteSize;
          if (siteFacing) payload.siteFacing = siteFacing;
          if (industrialAreaName) payload.industrialAreaName = industrialAreaName.trim();
        } else if (subcategory === "Industrial Building") {
          // Internal confidential field!
          if (whySellingBuilding) payload.whySellingBuilding = whySellingBuilding.trim();
          if (industrialAreaName) payload.industrialAreaName = industrialAreaName.trim();
          if (additionalDetails) payload.additionalDetails = additionalDetails.trim();
        }
      }

      // Commercial specifics
      if (selectedCategory === "Commercial") {
        if (subcategory === "Land") {
          payload.landSize = landSize.trim();
          if (landFacing) payload.landFacing = landFacing;
        } else if (subcategory === "Shops") {
          // Internal confidential field!
          if (whySellingShops) payload.whySellingShops = whySellingShops.trim();
          if (additionalDetails) payload.additionalDetails = additionalDetails.trim();
        } else if (subcategory === "Hotel") {
          payload.hotelRooms = parseInt(hotelRooms, 10);
          if (additionalDetails) payload.additionalDetails = additionalDetails.trim();
        } else if (subcategory === "Complex") {
          // Internal confidential field!
          if (whatAndWhySellingComplex) payload.whatAndWhySellingComplex = whatAndWhySellingComplex.trim();
          if (additionalDetails) payload.additionalDetails = additionalDetails.trim();
        }
      }

      const res = await fetch("/api/selling", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to submit property for sale.");
      }

      setSubmissionSuccess(data);
      if (isLoggedIn) {
        loadMySubmissions();
      }
    } catch (err: any) {
      console.error("Submission error:", err);
      setSubmitError(err.message || "An unexpected error occurred while saving your property.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleAddImage = () => {
    if (imageUrlInput.trim() && !images.includes(imageUrlInput.trim())) {
      setImages([...images, imageUrlInput.trim()]);
      setImageUrlInput("");
    }
  };

  const handleRemoveImage = (index: number) => {
    setImages(images.filter((_, idx) => idx !== index));
  };

  const handleResetForm = () => {
    setSubmissionSuccess(null);
    setIsPopupOpen(false);
    setPrice("");
    setPricePerSqFt("");
    setPricingMode("total");
    setCarpetArea("");
    setBuiltUpArea("");
    setSuperBuiltUpArea("");
    setWhySellingBuilding("");
    setWhySellingShops("");
    setWhatAndWhySellingComplex("");
    setDescription("");
    setAdditionalDetails("");
    setImages([]);
    setFormErrors({});
  };

  const currentAvailableOwnerTypes = OWNER_TYPES_BY_SUBCATEGORY[subcategory] || ["Single", "Family", "Bank Property"];

  if (comingSoonInfo?.isComingSoon) {
    return (
      <ComingSoonView
        pageKey="selling"
        pageName="Selling Desk"
        pageType="RE-Service"
        isHomeOverride={comingSoonInfo.isHomeOverride}
        customMessage={comingSoonInfo.remarks}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#FDFBF7] flex flex-col font-sans">
      <Navbar />

      {/* Hero Header */}
      <div className="bg-gradient-to-r from-slate-950 via-[#0B132B] to-[#0A1128] text-white border-b border-slate-800 py-12 px-5 md:px-8">
        <div className="max-w-6xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-accent/15 border border-accent/30 text-[#D4AF37] text-xs font-mono font-bold tracking-widest uppercase">
            <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" /> RE-Services • Selling Desk
          </div>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-white">
            List Your Property For Sale
          </h1>
          <p className="text-slate-300 text-sm sm:text-base max-w-2xl leading-relaxed font-medium">
            Submit your House, Land, Industrial or Commercial properties with verified buyers, transparent pricing, and comprehensive administrative verification.
          </p>

          {/* Navigation View Switcher */}
          <div className="pt-2 flex flex-wrap items-center gap-3">
            <button
              onClick={() => setActiveTab("form")}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-2 ${
                activeTab === "form"
                  ? "bg-[#D4AF37] text-slate-950 shadow-md"
                  : "bg-white/10 hover:bg-white/15 text-white border border-white/15"
              }`}
            >
              <span>Property Submission Workflow</span>
            </button>

            <button
              onClick={() => setActiveTab("showcase")}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-2 ${
                activeTab === "showcase"
                  ? "bg-[#D4AF37] text-slate-950 shadow-md"
                  : "bg-white/10 hover:bg-white/15 text-white border border-white/15"
              }`}
            >
              <Eye className="w-3.5 h-3.5" />
              <span>Browse Approved Listings</span>
            </button>

            {isLoggedIn && (
              <button
                onClick={() => {
                  setActiveTab("my-submissions");
                  loadMySubmissions();
                }}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-2 ${
                  activeTab === "my-submissions"
                    ? "bg-[#D4AF37] text-slate-950 shadow-md"
                    : "bg-white/10 hover:bg-white/15 text-white border border-white/15"
                }`}
              >
                <UserCheck className="w-3.5 h-3.5" />
                <span>My Submitted Properties</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <main className="flex-1 w-full">
        <InnerDynamicLayout page="inner" maxWidth="max-w-[1440px]" initialAds={initialAds} initialTestMode={initialTestMode}>

        {activeTab === "form" && (
          <div className="space-y-8">
            
            {/* Step 1: Main Category Selection (Exact Order: House, Lands, Industrial, Commercial) */}
            <div className="bg-white border border-line rounded-3xl p-6 sm:p-8 shadow-xs space-y-6">
              <div className="flex items-center justify-between border-b border-line pb-4">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-accent font-bold">
                    STEP 1 OF 3
                  </span>
                  <h2 className="font-serif text-xl sm:text-2xl font-bold text-primary mt-0.5">
                    Select Property Category
                  </h2>
                </div>
                <span className="text-xs text-slate-400 font-mono">15 Subcategories Supported</span>
              </div>

              {/* Exact Categories in Exact Required Order: 1. House, 2. Lands, 3. Industrial, 4. Commercial */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { id: "House" as MainCategory, name: "1. House", icon: Home, desc: "Flats, Villas, Bungalows" },
                  { id: "Lands" as MainCategory, name: "2. Lands", icon: Map, desc: "Plots, Sites, Agriculture" },
                  { id: "Industrial" as MainCategory, name: "3. Industrial", icon: Factory, desc: "Sites & Buildings" },
                  { id: "Commercial" as MainCategory, name: "4. Commercial", icon: Building2, desc: "Hotels, Shops, Complexes" },
                ].map((item) => {
                  const Icon = item.icon;
                  const isSelected = selectedCategory === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleCategoryChange(item.id)}
                      className={`p-4 rounded-2xl border text-left transition-all duration-200 cursor-pointer flex flex-col justify-between ${
                        isSelected
                          ? "bg-[#0B132B] text-white border-accent shadow-md scale-[1.02]"
                          : "bg-paper border-line text-primary hover:border-accent/50 hover:bg-white"
                      }`}
                    >
                      <div className="flex items-center justify-between mb-3">
                        <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                          isSelected ? "bg-accent/20 text-[#D4AF37]" : "bg-white text-slate-600 border border-line"
                        }`}>
                          <Icon className="w-5 h-5" />
                        </div>
                        {isSelected && (
                          <span className="w-2 h-2 rounded-full bg-[#D4AF37] animate-pulse"></span>
                        )}
                      </div>
                      <div>
                        <h3 className={`font-serif text-sm sm:text-base font-bold ${isSelected ? "text-white" : "text-primary"}`}>
                          {item.name}
                        </h3>
                        <p className={`text-[11px] mt-0.5 ${isSelected ? "text-slate-300" : "text-slate-500"}`}>
                          {item.desc}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Subcategory Selection */}
            <div className="bg-white border border-line rounded-3xl p-6 sm:p-8 shadow-xs space-y-6">
              <div className="flex items-center justify-between border-b border-line pb-4">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-accent font-bold">
                    STEP 2 OF 3
                  </span>
                  <h2 className="font-serif text-xl sm:text-2xl font-bold text-primary mt-0.5">
                    Choose {selectedCategory} Subcategory
                  </h2>
                </div>
                <span className="text-xs text-slate-500 font-medium">Selected: <strong className="text-primary">{subcategory}</strong></span>
              </div>

              {/* Subcategories list */}
              <div className="flex flex-wrap gap-2.5">
                {SUBCATEGORIES[selectedCategory].map((sub, idx) => {
                  const isSelected = subcategory === sub;
                  return (
                    <button
                      key={sub}
                      type="button"
                      onClick={() => {
                        setSubcategory(sub);
                        setFormErrors({});
                      }}
                      className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-2 ${
                        isSelected
                          ? "bg-[#D4AF37] text-slate-950 shadow-sm ring-2 ring-[#D4AF37]/30"
                          : "bg-paper text-slate-700 hover:bg-slate-100 border border-line"
                      }`}
                    >
                      <span className="text-[10px] font-mono opacity-60">#{idx + 1}</span>
                      <span>{sub}</span>
                      {isSelected && <Check className="w-3.5 h-3.5 text-slate-950" />}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 3: City, Location & BHK Selection */}
            <div className="bg-white border border-line rounded-3xl p-6 sm:p-8 shadow-xs space-y-6">
              <div className="flex items-center justify-between border-b border-line pb-4">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-accent font-bold">
                    STEP 3 OF 3
                  </span>
                  <h2 className="font-serif text-xl sm:text-2xl font-bold text-primary mt-0.5">
                    Location &amp; Core Specifications
                  </h2>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* City Name */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-primary flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-accent" />
                    <span>City Name <span className="text-red-500">*</span></span>
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Bengaluru, Mumbai, Pune, Delhi"
                    value={city}
                    onChange={(e) => {
                      setCity(e.target.value);
                      if (formErrors.city) setFormErrors({ ...formErrors, city: "" });
                    }}
                    className={`w-full px-4 py-2.5 rounded-xl border text-sm text-primary transition focus:outline-none focus:ring-2 focus:ring-accent ${
                      formErrors.city ? "border-red-500 bg-red-50/20" : "border-line bg-paper"
                    }`}
                  />
                  {formErrors.city && (
                    <p className="text-[11px] text-red-500 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" /> {formErrors.city}
                    </p>
                  )}
                </div>

                {/* Location Name */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-primary flex items-center gap-1.5">
                    <Compass className="w-3.5 h-3.5 text-accent" />
                    <span>Location / Locality <span className="text-red-500">*</span></span>
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Indiranagar, Whitefield, Bandra, HSR Layout"
                    value={location}
                    onChange={(e) => {
                      setLocation(e.target.value);
                      if (formErrors.location) setFormErrors({ ...formErrors, location: "" });
                    }}
                    className={`w-full px-4 py-2.5 rounded-xl border text-sm text-primary transition focus:outline-none focus:ring-2 focus:ring-accent ${
                      formErrors.location ? "border-red-500 bg-red-50/20" : "border-line bg-paper"
                    }`}
                  />
                  {formErrors.location && (
                    <p className="text-[11px] text-red-500 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" /> {formErrors.location}
                    </p>
                  )}
                </div>

                {/* BHK Selection (House subcategories 1-4 only; Studio Apartment has NONE) */}
                {selectedCategory === "House" && subcategory !== "Studio Apartment" && (
                  <div className="md:col-span-2 space-y-3 pt-2 border-t border-line/60">
                    <label className="text-xs font-bold text-primary flex items-center justify-between">
                      <span className="flex items-center gap-1.5">
                        <Home className="w-3.5 h-3.5 text-accent" />
                        <span>BHK Selection <span className="text-red-500">*</span></span>
                      </span>
                      <span className="text-[11px] text-slate-500 font-normal">
                        Select 1, 2, 3 BHK or specify custom whole number (4-9)
                      </span>
                    </label>

                    <div className="flex flex-wrap items-center gap-3">
                      {[1, 2, 3].map((num) => {
                        const isSelected = !isCustomBhk && bhk === String(num);
                        return (
                          <button
                            key={num}
                            type="button"
                            onClick={() => {
                              setBhk(String(num));
                              setIsCustomBhk(false);
                              if (formErrors.customBhk) setFormErrors({ ...formErrors, customBhk: "" });
                            }}
                            className={`px-5 py-2.5 rounded-xl text-xs font-bold transition cursor-pointer flex items-center gap-2 ${
                              isSelected
                                ? "bg-[#0F172A] text-[#D4AF37] border-2 border-[#D4AF37] shadow-sm"
                                : "bg-paper text-slate-700 hover:bg-slate-100 border border-line"
                            }`}
                          >
                            <span>{num} BHK</span>
                            {isSelected && <Check className="w-3.5 h-3.5 text-[#D4AF37]" />}
                          </button>
                        );
                      })}

                      {/* Custom BHK Button */}
                      <button
                        type="button"
                        onClick={() => {
                          setIsCustomBhk(true);
                          if (!customBhk) setCustomBhk("4");
                        }}
                        className={`px-5 py-2.5 rounded-xl text-xs font-bold transition cursor-pointer flex items-center gap-2 ${
                          isCustomBhk
                            ? "bg-[#0F172A] text-[#D4AF37] border-2 border-[#D4AF37] shadow-sm"
                            : "bg-paper text-slate-700 hover:bg-slate-100 border border-line"
                        }`}
                      >
                        <span>Custom BHK (4 to 9)</span>
                        {isCustomBhk && <Check className="w-3.5 h-3.5 text-[#D4AF37]" />}
                      </button>
                    </div>

                    {/* Custom BHK Input (Accepts whole numbers 4 to 9 only) */}
                    {isCustomBhk && (
                      <div className="pt-2 max-w-xs space-y-1">
                        <label className="text-[11px] font-bold text-slate-700">
                          Enter Custom BHK (whole number 4 - 9 only):
                        </label>
                        <input
                          type="number"
                          min="4"
                          max="9"
                          step="1"
                          placeholder="e.g. 4, 5, 6, 7, 8, 9"
                          value={customBhk}
                          onChange={(e) => {
                            const val = e.target.value;
                            setCustomBhk(val);
                            if (formErrors.customBhk) setFormErrors({ ...formErrors, customBhk: "" });
                          }}
                          className={`w-full px-4 py-2 rounded-xl border text-sm text-primary transition focus:outline-none focus:ring-2 focus:ring-accent ${
                            formErrors.customBhk ? "border-red-500 bg-red-50/20" : "border-line bg-paper"
                          }`}
                        />
                        {formErrors.customBhk && (
                          <p className="text-[11px] text-red-500 flex items-center gap-1">
                            <AlertCircle className="w-3 h-3" /> {formErrors.customBhk}
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                )}

                {/* Studio Apartment Note */}
                {selectedCategory === "House" && subcategory === "Studio Apartment" && (
                  <div className="md:col-span-2 bg-paper border border-line rounded-2xl p-4 flex items-center gap-3 text-xs text-slate-600">
                    <Info className="w-4 h-4 text-accent shrink-0" />
                    <span>Studio Apartments are single open-plan living units. No BHK selection is required.</span>
                  </div>
                )}
              </div>

              {/* Continue to Popup Button */}
              <div className="pt-4 border-t border-line flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="text-xs text-slate-500">
                  Ready to proceed? Open the property details popup to specify area, price, and owner details.
                </div>
                <button
                  type="button"
                  onClick={handleOpenSubmissionPopup}
                  className="w-full sm:w-auto px-6 py-3 rounded-xl bg-[#D4AF37] hover:bg-amber-500 text-slate-950 font-bold text-xs transition duration-150 shadow-md flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Open {selectedCategory} Submission Popup</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Seller Information & Security Banner */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div className="bg-white border border-line rounded-2xl p-5 space-y-2">
                <div className="w-9 h-9 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <h4 className="font-bold text-xs text-primary">Pre-Publication Admin Approval</h4>
                <p className="text-[11px] text-slate-500 leading-relaxed">
                  Every submitted property is securely staged in Pending Approval status for administrative review and title checks before going live.
                </p>
              </div>

              <div className="bg-white border border-line rounded-2xl p-5 space-y-2">
                <div className="w-9 h-9 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent">
                  <Lock className="w-5 h-5" />
                </div>
                <h4 className="font-bold text-xs text-primary">Critical Privacy Safeguards</h4>
                <p className="text-[11px] text-slate-500 leading-relaxed">
                  Confidential selling reasons for commercial buildings, shops, and complexes are restricted exclusively to authorized administrators.
                </p>
              </div>

              <div className="bg-white border border-line rounded-2xl p-5 space-y-2">
                <div className="w-9 h-9 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent">
                  <UserCheck className="w-5 h-5" />
                </div>
                <h4 className="font-bold text-xs text-primary">Logged-in Users &amp; Guests</h4>
                <p className="text-[11px] text-slate-500 leading-relaxed">
                  Submit properties seamlessly with your profile or as a guest visitor with valid contact verification. No forced sign-up required.
                </p>
              </div>
            </div>

          </div>
        )}

        {/* Showcase Tab: Active Approved Listings */}
        {activeTab === "showcase" && (
          <div className="space-y-6">
            <div className="bg-white border border-line rounded-3xl p-6 sm:p-8 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-accent font-bold">
                  VERIFIED DIRECT LISTINGS
                </span>
                <h2 className="font-serif text-2xl font-bold text-primary mt-1">
                  Active {subcategory} Properties for Sale
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Displaying approved and published properties in {selectedCategory} → {subcategory}.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setActiveTab("form");
                  setIsPopupOpen(true);
                }}
                className="px-5 py-2.5 rounded-xl bg-[#D4AF37] hover:bg-amber-500 text-slate-950 font-bold text-xs transition shadow-sm self-start md:self-auto flex items-center gap-1.5"
              >
                <span>Submit Your Property</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {loadingShowcase ? (
              <div className="py-20 text-center space-y-3">
                <div className="w-8 h-8 border-3 border-accent border-t-transparent rounded-full animate-spin mx-auto"></div>
                <p className="text-xs text-slate-400 font-mono">Loading active verified properties...</p>
              </div>
            ) : showcaseProperties.length === 0 ? (
              <div className="bg-white border border-line rounded-3xl p-12 text-center max-w-lg mx-auto space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-paper border border-line text-accent grid place-items-center mx-auto">
                  <Building className="w-6 h-6" />
                </div>
                <h3 className="font-serif text-lg font-bold text-primary">No Published Listings Yet</h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Be the first to list a verified {subcategory} property in this category. Submissions are reviewed quickly by our property specialists.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab("form");
                    setIsPopupOpen(true);
                  }}
                  className="px-5 py-2.5 rounded-xl bg-primary hover:bg-slate-800 text-white font-bold text-xs transition"
                >
                  List This Property Now
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {showcaseProperties.map((prop) => (
                  <div key={prop.id} className="bg-white border border-line rounded-2xl overflow-hidden shadow-xs hover:shadow-md transition">
                    <div className="h-44 bg-slate-100 relative">
                      {prop.images && prop.images.length > 0 ? (
                        <img src={prop.images[0].url} alt={prop.title} className="w-full h-full object-cover" />
                      ) : (
                        <div className="w-full h-full grid place-items-center text-slate-400">
                          <ImageIcon className="w-8 h-8" />
                        </div>
                      )}
                      <span className="absolute top-3 left-3 bg-[#0B132B] text-white px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold">
                        {prop.subcategory || selectedCategory}
                      </span>
                    </div>
                    <div className="p-4 space-y-2">
                      <h4 className="font-serif text-sm font-bold text-primary line-clamp-1">{prop.title}</h4>
                      <p className="text-xs text-slate-500 flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-accent" />
                        <span>{prop.locality?.name}, {prop.city?.name}</span>
                      </p>
                      <div className="flex items-center justify-between pt-2 border-t border-line">
                        <span className="text-sm font-bold text-primary">
                          ₹{prop.price?.toLocaleString("en-IN")}
                        </span>
                        <Link
                          href={`/properties/${prop.id}`}
                          className="text-xs font-bold text-accent hover:text-accent-hover flex items-center gap-1"
                        >
                          <span>View Listing</span>
                          <ArrowRight className="w-3 h-3" />
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* My Submissions Tab (Logged-in User) */}
        {activeTab === "my-submissions" && (
          <div className="space-y-6">
            <div className="bg-white border border-line rounded-3xl p-6 sm:p-8 shadow-xs flex items-center justify-between">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-accent font-bold">
                  DASHBOARD TRACKER
                </span>
                <h2 className="font-serif text-2xl font-bold text-primary mt-1">
                  My Property Submissions
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Track verification progress and approval status of properties you submitted for sale.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setActiveTab("form");
                  setIsPopupOpen(true);
                }}
                className="px-4 py-2 rounded-xl bg-[#D4AF37] hover:bg-amber-500 text-slate-950 font-bold text-xs transition"
              >
                Submit New Property
              </button>
            </div>

            {loadingSubmissions ? (
              <div className="py-20 text-center space-y-3">
                <div className="w-8 h-8 border-3 border-accent border-t-transparent rounded-full animate-spin mx-auto"></div>
                <p className="text-xs text-slate-400 font-mono">Loading your submissions...</p>
              </div>
            ) : userSubmissions.length === 0 ? (
              <div className="bg-white border border-line rounded-3xl p-12 text-center max-w-md mx-auto space-y-3">
                <Info className="w-8 h-8 text-slate-400 mx-auto" />
                <h4 className="font-serif text-base font-bold text-primary">No submissions found</h4>
                <p className="text-xs text-slate-500">You haven't submitted any properties for sale yet.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {userSubmissions.map((sub) => (
                  <div key={sub.id} className="bg-white border border-line rounded-2xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-xs">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-700">
                          {sub.subcategory || sub.category || "Property"}
                        </span>
                        <span className={`text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full uppercase ${
                          sub.status === "ACTIVE"
                            ? "bg-emerald-100 text-emerald-800"
                            : sub.status === "REJECTED"
                            ? "bg-red-100 text-red-800"
                            : sub.status === "CHANGES_REQUESTED"
                            ? "bg-blue-100 text-blue-800"
                            : "bg-amber-100 text-amber-800"
                        }`}>
                          {sub.status === "PENDING_VERIFICATION" ? "Pending Approval" : sub.status}
                        </span>
                      </div>
                      <h4 className="font-serif text-base font-bold text-primary">{sub.title}</h4>
                      <p className="text-xs text-slate-500 flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-accent" />
                        <span>{sub.locality?.name}, {sub.city?.name}</span>
                        <span className="mx-1">•</span>
                        <span>₹{sub.price?.toLocaleString("en-IN")}</span>
                        <span className="mx-1">•</span>
                        <span>Owner Type: {sub.ownerType || "Single"}</span>
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      {sub.status === "ACTIVE" ? (
                        <Link
                          href={`/properties/${sub.id}`}
                          className="px-4 py-2 rounded-xl bg-primary text-white font-bold text-xs hover:bg-slate-800 transition"
                        >
                          View Live
                        </Link>
                      ) : (
                        <span className="text-xs text-slate-400 font-mono italic">
                          Awaiting Admin Publication
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        </InnerDynamicLayout>
      </main>

      {/* CATEGORY-SPECIFIC PROPERTY SUBMISSION POPUP */}
      {isPopupOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white border border-[#E5C992]/80 rounded-3xl shadow-2xl max-w-2xl w-full max-h-[92vh] flex flex-col overflow-hidden my-auto animate-in fade-in zoom-in-95 duration-200">
            
            {/* Popup Header */}
            <div className="bg-gradient-to-r from-slate-950 via-[#0B132B] to-[#0A1128] text-white p-5 sm:p-6 border-b border-slate-800 flex items-start justify-between">
              <div className="space-y-1">
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#D4AF37] font-bold">
                  RE-SERVICES • SELLING ONBOARDING
                </span>
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-white">
                  {selectedCategory === "House" ? "Submit House for Sale" : `Submit ${selectedCategory} for Sale`}
                </h3>
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <span className="bg-white/10 px-2.5 py-0.5 rounded-full text-xs font-semibold text-[#D4AF37]">
                    {subcategory}
                  </span>
                  {selectedCategory === "House" && subcategory !== "Studio Apartment" && (
                    <span className="bg-white/10 px-2.5 py-0.5 rounded-full text-xs text-slate-300">
                      {isCustomBhk ? `${customBhk} BHK (Custom)` : `${bhk} BHK`}
                    </span>
                  )}
                  <span className="bg-white/10 px-2.5 py-0.5 rounded-full text-xs text-slate-300 flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-[#D4AF37]" />
                    <span>{location || "Location"}, {city || "City"}</span>
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsPopupOpen(false)}
                className="p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-slate-300 transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Popup Body */}
            <div className="p-5 sm:p-6 overflow-y-auto flex-1 space-y-6">
              
              {/* Submission Error Banner */}
              {submitError && (
                <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-2xl text-xs flex items-start gap-2.5">
                  <AlertCircle className="w-4 h-4 shrink-0 text-red-600 mt-0.5" />
                  <div>
                    <strong className="block font-bold">Submission Failed</strong>
                    <span>{submitError}</span>
                  </div>
                </div>
              )}

              {/* SUCCESS CONFIRMATION MODAL */}
              {submissionSuccess ? (
                <div className="py-8 text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-emerald-50 border-2 border-emerald-500 text-emerald-600 grid place-items-center mx-auto shadow-sm">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="font-serif text-2xl font-bold text-primary">
                    Property Submitted Successfully!
                  </h3>
                  <div className="max-w-md mx-auto space-y-2 text-xs text-slate-600 bg-paper p-4 rounded-2xl border border-line">
                    <p className="font-mono text-slate-500">
                      Property Reference ID: <strong className="text-primary font-bold">{submissionSuccess.propertyId}</strong>
                    </p>
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-800 font-bold font-mono text-[11px] uppercase">
                      <Clock className="w-3.5 h-3.5" /> Status: Pending Approval
                    </div>
                    <p className="text-[11px] text-slate-500 pt-1 leading-relaxed">
                      Your property has been saved to the database. An authorized administrator will review and verify the details before publication on public listings.
                    </p>
                  </div>

                  <div className="pt-4 flex items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={handleResetForm}
                      className="px-5 py-2.5 rounded-xl bg-primary hover:bg-slate-800 text-white font-bold text-xs transition"
                    >
                      Submit Another Property
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsPopupOpen(false)}
                      className="px-5 py-2.5 rounded-xl bg-paper hover:bg-slate-100 border border-line text-slate-700 font-bold text-xs transition"
                    >
                      Close Window
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmitProperty} className="space-y-6">

                  {/* ─────────────────────────────────────────────────────────────
                      CATEGORY-SPECIFIC FIELDS
                     ───────────────────────────────────────────────────────────── */}

                  {/* A. HOUSE CATEGORY FIELDS */}
                  {selectedCategory === "House" && (
                    <div className="space-y-4">
                      <h4 className="font-serif text-sm font-bold text-primary border-b border-line pb-1.5 flex items-center gap-1.5">
                        <Home className="w-4 h-4 text-accent" />
                        <span>Property Area Specifications</span>
                      </h4>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <div className="space-y-1">
                          <label className="text-xs font-bold text-primary">
                            Carpet Area (Sq. Ft.) <span className="text-red-500">*</span>
                          </label>
                          <input
                            type="number"
                            min="1"
                            step="1"
                            placeholder="e.g. 950"
                            value={carpetArea}
                            onChange={(e) => {
                              setCarpetArea(e.target.value);
                              if (formErrors.carpetArea) setFormErrors({ ...formErrors, carpetArea: "" });
                            }}
                            className={`w-full px-3.5 py-2 rounded-xl border text-sm text-primary transition focus:outline-none focus:ring-2 focus:ring-accent ${
                              formErrors.carpetArea ? "border-red-500 bg-red-50/20" : "border-line bg-paper"
                            }`}
                          />
                          {formErrors.carpetArea && (
                            <p className="text-[10px] text-red-500">{formErrors.carpetArea}</p>
                          )}
                        </div>

                        <div className="space-y-1">
                          <label className="text-xs font-bold text-slate-700">Built-up Area (Sq. Ft.)</label>
                          <input
                            type="number"
                            min="1"
                            step="1"
                            placeholder="e.g. 1100"
                            value={builtUpArea}
                            onChange={(e) => setBuiltUpArea(e.target.value)}
                            className="w-full px-3.5 py-2 rounded-xl border border-line bg-paper text-sm text-primary transition focus:outline-none focus:ring-2 focus:ring-accent"
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="text-xs font-bold text-slate-700">Super Built-up Area</label>
                          <input
                            type="number"
                            min="1"
                            step="1"
                            placeholder="e.g. 1350"
                            value={superBuiltUpArea}
                            onChange={(e) => setSuperBuiltUpArea(e.target.value)}
                            className="w-full px-3.5 py-2 rounded-xl border border-line bg-paper text-sm text-primary transition focus:outline-none focus:ring-2 focus:ring-accent"
                          />
                        </div>
                      </div>

                      {/* Furnishing Status Single Select */}
                      <div className="space-y-1.5 pt-2">
                        <label className="text-xs font-bold text-primary">Furnishing Status <span className="text-red-500">*</span></label>
                        <div className="grid grid-cols-3 gap-2">
                          {FURNISHING_OPTIONS.map((f) => {
                            const isSelected = furnishingStatus === f;
                            return (
                              <button
                                key={f}
                                type="button"
                                onClick={() => setFurnishingStatus(f)}
                                className={`px-3 py-2 rounded-xl text-xs font-bold transition cursor-pointer border ${
                                  isSelected
                                    ? "bg-[#0F172A] text-[#D4AF37] border-[#D4AF37]"
                                    : "bg-paper text-slate-700 hover:bg-slate-100 border-line"
                                }`}
                              >
                                {f}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* B. LANDS CATEGORY FIELDS */}
                  {selectedCategory === "Lands" && (
                    <div className="space-y-4">
                      <h4 className="font-serif text-sm font-bold text-primary border-b border-line pb-1.5 flex items-center gap-1.5">
                        <Map className="w-4 h-4 text-accent" />
                        <span>{subcategory} Specifications</span>
                      </h4>

                      {/* Developer Sites & Plots */}
                      {(subcategory === "Developer Sites" || subcategory === "Plots") && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div className="space-y-1">
                            <label className="text-xs font-bold text-primary">
                              Site Size <span className="text-red-500">*</span>
                            </label>
                            <div className="flex gap-2">
                              <select
                                value={siteSize}
                                onChange={(e) => {
                                  setSiteSize(e.target.value);
                                  if (formErrors.siteSize) setFormErrors({ ...formErrors, siteSize: "" });
                                }}
                                className="w-full px-3 py-2 rounded-xl border border-line bg-paper text-sm text-primary"
                              >
                                <option value="30x40">30x40 (1,200 sqft)</option>
                                <option value="30x50">30x50 (1,500 sqft)</option>
                                <option value="40x60">40x60 (2,400 sqft)</option>
                                <option value="50x80">50x80 (4,000 sqft)</option>
                                <option value="Custom">Custom Dimensions</option>
                              </select>
                            </div>
                            {siteSize === "Custom" && (
                              <input
                                type="text"
                                placeholder="Enter custom site size e.g. 60x90 or 4500 sqft"
                                value={customSiteSize}
                                onChange={(e) => setCustomSiteSize(e.target.value)}
                                className="w-full px-3 py-1.5 rounded-xl border border-line bg-paper text-xs mt-1 text-primary"
                              />
                            )}
                            {formErrors.siteSize && (
                              <p className="text-[10px] text-red-500">{formErrors.siteSize}</p>
                            )}
                          </div>

                          <div className="space-y-1">
                            <label className="text-xs font-bold text-slate-700">Site Facing (Optional)</label>
                            <select
                              value={siteFacing}
                              onChange={(e) => setSiteFacing(e.target.value)}
                              className="w-full px-3 py-2 rounded-xl border border-line bg-paper text-sm text-primary"
                            >
                              <option value="">Select Facing (Optional)</option>
                              {FACING_OPTIONS.map((f) => (
                                <option key={f} value={f}>{f}</option>
                              ))}
                            </select>
                          </div>

                          {subcategory === "Developer Sites" && (
                            <div className="space-y-1 sm:col-span-2">
                              <label className="text-xs font-bold text-slate-700">Developer Name</label>
                              <input
                                type="text"
                                placeholder="e.g. Prestige, Sobha, Brigade, Godrej"
                                value={developerName}
                                onChange={(e) => setDeveloperName(e.target.value)}
                                className="w-full px-3.5 py-2 rounded-xl border border-line bg-paper text-sm text-primary"
                              />
                            </div>
                          )}

                          {subcategory === "Plots" && (
                            <div className="space-y-1 sm:col-span-2">
                              <label className="text-xs font-bold text-slate-700">Layout Name (Optional)</label>
                              <input
                                type="text"
                                placeholder="e.g. Greenwood Layout, BDA Approved Enclave"
                                value={layoutName}
                                onChange={(e) => setLayoutName(e.target.value)}
                                className="w-full px-3.5 py-2 rounded-xl border border-line bg-paper text-sm text-primary"
                              />
                            </div>
                          )}
                        </div>
                      )}

                      {/* Agriculture Land & Resort */}
                      {(subcategory === "Agriculture Land" || subcategory === "Resort") && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div className="space-y-1">
                            <label className="text-xs font-bold text-primary">
                              Number of Acres <span className="text-red-500">*</span>
                            </label>
                            <input
                              type="number"
                              min="0.1"
                              step="0.01"
                              placeholder="e.g. 2.5 or 10"
                              value={acres}
                              onChange={(e) => {
                                setAcres(e.target.value);
                                if (formErrors.acres) setFormErrors({ ...formErrors, acres: "" });
                              }}
                              className={`w-full px-3.5 py-2 rounded-xl border text-sm text-primary transition focus:outline-none focus:ring-2 focus:ring-accent ${
                                formErrors.acres ? "border-red-500 bg-red-50/20" : "border-line bg-paper"
                              }`}
                            />
                            {formErrors.acres && (
                              <p className="text-[10px] text-red-500">{formErrors.acres}</p>
                            )}
                          </div>

                          <div className="space-y-1">
                            <label className="text-xs font-bold text-slate-700">Specific Details (Optional)</label>
                            <input
                              type="text"
                              placeholder="e.g. Water source, fencing, road access"
                              value={additionalDetails}
                              onChange={(e) => setAdditionalDetails(e.target.value)}
                              className="w-full px-3.5 py-2 rounded-xl border border-line bg-paper text-sm text-primary"
                            />
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {/* C. INDUSTRIAL CATEGORY FIELDS */}
                  {selectedCategory === "Industrial" && (
                    <div className="space-y-4">
                      <h4 className="font-serif text-sm font-bold text-primary border-b border-line pb-1.5 flex items-center gap-1.5">
                        <Factory className="w-4 h-4 text-accent" />
                        <span>{subcategory} Specifications</span>
                      </h4>

                      {subcategory === "Industrial Site" && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div className="space-y-1">
                            <label className="text-xs font-bold text-primary">
                              Site Size <span className="text-red-500">*</span>
                            </label>
                            <select
                              value={siteSize}
                              onChange={(e) => {
                                setSiteSize(e.target.value);
                                if (formErrors.siteSize) setFormErrors({ ...formErrors, siteSize: "" });
                              }}
                              className="w-full px-3 py-2 rounded-xl border border-line bg-paper text-sm text-primary"
                            >
                              <option value="40x60">40x60 (2,400 sqft)</option>
                              <option value="50x80">50x80 (4,000 sqft)</option>
                              <option value="100x100">100x100 (10,000 sqft)</option>
                              <option value="Custom">Custom Dimensions</option>
                            </select>
                            {siteSize === "Custom" && (
                              <input
                                type="text"
                                placeholder="Enter custom industrial site size"
                                value={customSiteSize}
                                onChange={(e) => setCustomSiteSize(e.target.value)}
                                className="w-full px-3 py-1.5 rounded-xl border border-line bg-paper text-xs mt-1 text-primary"
                              />
                            )}
                            {formErrors.siteSize && (
                              <p className="text-[10px] text-red-500">{formErrors.siteSize}</p>
                            )}
                          </div>

                          <div className="space-y-1">
                            <label className="text-xs font-bold text-slate-700">Site Facing (Optional)</label>
                            <select
                              value={siteFacing}
                              onChange={(e) => setSiteFacing(e.target.value)}
                              className="w-full px-3 py-2 rounded-xl border border-line bg-paper text-sm text-primary"
                            >
                              <option value="">Select Facing (Optional)</option>
                              {FACING_OPTIONS.map((f) => (
                                <option key={f} value={f}>{f}</option>
                              ))}
                            </select>
                          </div>

                          <div className="space-y-1 sm:col-span-2">
                            <label className="text-xs font-bold text-slate-700">Industrial Area Name</label>
                            <input
                              type="text"
                              placeholder="e.g. Peenya Industrial Estate, KIADB, MIDC"
                              value={industrialAreaName}
                              onChange={(e) => setIndustrialAreaName(e.target.value)}
                              className="w-full px-3.5 py-2 rounded-xl border border-line bg-paper text-sm text-primary"
                            />
                          </div>
                        </div>
                      )}

                      {/* Industrial Building: Critical Privacy Field */}
                      {subcategory === "Industrial Building" && (
                        <div className="space-y-3">
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <div className="space-y-1">
                              <label className="text-xs font-bold text-slate-700">Industrial Area Name (Optional)</label>
                              <input
                                type="text"
                                placeholder="e.g. Bommasandra, Sanand, Noida Phase II"
                                value={industrialAreaName}
                                onChange={(e) => setIndustrialAreaName(e.target.value)}
                                className="w-full px-3.5 py-2 rounded-xl border border-line bg-paper text-sm text-primary"
                              />
                            </div>
                            <div className="space-y-1">
                              <label className="text-xs font-bold text-slate-700">Additional Specifications</label>
                              <input
                                type="text"
                                placeholder="e.g. Power sanction, ceiling height, crane capacity"
                                value={additionalDetails}
                                onChange={(e) => setAdditionalDetails(e.target.value)}
                                className="w-full px-3.5 py-2 rounded-xl border border-line bg-paper text-sm text-primary"
                              />
                            </div>
                          </div>

                          {/* Critical Privacy Requirement: Why They Are Selling the Building */}
                          <div className="bg-amber-50/60 border border-amber-200/80 rounded-2xl p-4 space-y-2">
                            <div className="flex items-center gap-2 text-xs font-bold text-amber-900">
                              <Lock className="w-4 h-4 text-amber-700" />
                              <span>Why Are You Selling the Building? (Confidential - Internal Only)</span>
                            </div>
                            <p className="text-[11px] text-amber-800 leading-relaxed font-medium">
                              This confidential note is stored privately for authorized administrators and assigned valuation officers. It is <strong>NEVER</strong> displayed on public property cards or search results.
                            </p>
                            <textarea
                              rows={2}
                              placeholder="Optional internal motivation (e.g. business relocation, liquidation, scaling down)..."
                              value={whySellingBuilding}
                              onChange={(e) => setWhySellingBuilding(e.target.value)}
                              className="w-full px-3.5 py-2 rounded-xl border border-amber-200 bg-white text-xs text-primary focus:outline-none focus:ring-2 focus:ring-accent"
                            />
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {/* D. COMMERCIAL CATEGORY FIELDS */}
                  {selectedCategory === "Commercial" && (
                    <div className="space-y-4">
                      <h4 className="font-serif text-sm font-bold text-primary border-b border-line pb-1.5 flex items-center gap-1.5">
                        <Building2 className="w-4 h-4 text-accent" />
                        <span>Commercial {subcategory} Specifications</span>
                      </h4>

                      {/* Commercial Land */}
                      {subcategory === "Land" && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div className="space-y-1">
                            <label className="text-xs font-bold text-primary">
                              Land Size <span className="text-red-500">*</span>
                            </label>
                            <input
                              type="text"
                              placeholder="e.g. 50x80 or 1.2 Acres or 10,000 sqft"
                              value={landSize}
                              onChange={(e) => {
                                setLandSize(e.target.value);
                                if (formErrors.landSize) setFormErrors({ ...formErrors, landSize: "" });
                              }}
                              className={`w-full px-3.5 py-2 rounded-xl border text-sm text-primary transition focus:outline-none focus:ring-2 focus:ring-accent ${
                                formErrors.landSize ? "border-red-500 bg-red-50/20" : "border-line bg-paper"
                              }`}
                            />
                            {formErrors.landSize && (
                              <p className="text-[10px] text-red-500">{formErrors.landSize}</p>
                            )}
                          </div>

                          <div className="space-y-1">
                            <label className="text-xs font-bold text-slate-700">Land Facing (Optional)</label>
                            <select
                              value={landFacing}
                              onChange={(e) => setLandFacing(e.target.value)}
                              className="w-full px-3 py-2 rounded-xl border border-line bg-paper text-sm text-primary"
                            >
                              <option value="">Select Facing (Optional)</option>
                              {FACING_OPTIONS.map((f) => (
                                <option key={f} value={f}>{f}</option>
                              ))}
                            </select>
                          </div>
                        </div>
                      )}

                      {/* Hotel */}
                      {subcategory === "Hotel" && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div className="space-y-1">
                            <label className="text-xs font-bold text-primary">
                              Number of Rooms Available <span className="text-red-500">*</span>
                            </label>
                            <input
                              type="number"
                              min="1"
                              step="1"
                              placeholder="e.g. 24 or 80"
                              value={hotelRooms}
                              onChange={(e) => {
                                setHotelRooms(e.target.value);
                                if (formErrors.hotelRooms) setFormErrors({ ...formErrors, hotelRooms: "" });
                              }}
                              className={`w-full px-3.5 py-2 rounded-xl border text-sm text-primary transition focus:outline-none focus:ring-2 focus:ring-accent ${
                                formErrors.hotelRooms ? "border-red-500 bg-red-50/20" : "border-line bg-paper"
                              }`}
                            />
                            {formErrors.hotelRooms && (
                              <p className="text-[10px] text-red-500">{formErrors.hotelRooms}</p>
                            )}
                          </div>

                          <div className="space-y-1">
                            <label className="text-xs font-bold text-slate-700">Additional Features</label>
                            <input
                              type="text"
                              placeholder="e.g. Restaurant, banquet hall, liquor license"
                              value={additionalDetails}
                              onChange={(e) => setAdditionalDetails(e.target.value)}
                              className="w-full px-3.5 py-2 rounded-xl border border-line bg-paper text-sm text-primary"
                            />
                          </div>
                        </div>
                      )}

                      {/* Shops: Critical Privacy Field */}
                      {subcategory === "Shops" && (
                        <div className="space-y-3">
                          <div className="space-y-1">
                            <label className="text-xs font-bold text-slate-700">Additional Details (Optional)</label>
                            <input
                              type="text"
                              placeholder="e.g. Main road frontage, corner shop, commercial license"
                              value={additionalDetails}
                              onChange={(e) => setAdditionalDetails(e.target.value)}
                              className="w-full px-3.5 py-2 rounded-xl border border-line bg-paper text-sm text-primary"
                            />
                          </div>

                          {/* Critical Privacy Requirement: Why They Are Selling the Shops */}
                          <div className="bg-amber-50/60 border border-amber-200/80 rounded-2xl p-4 space-y-2">
                            <div className="flex items-center gap-2 text-xs font-bold text-amber-900">
                              <Lock className="w-4 h-4 text-amber-700" />
                              <span>Why Are You Selling the Shops? (Confidential - Internal Only)</span>
                            </div>
                            <p className="text-[11px] text-amber-800 leading-relaxed font-medium">
                              This field is kept strictly confidential. It is accessible only to authorized administrators and will never be exposed in public listings or search queries.
                            </p>
                            <textarea
                              rows={2}
                              placeholder="Optional internal information..."
                              value={whySellingShops}
                              onChange={(e) => setWhySellingShops(e.target.value)}
                              className="w-full px-3.5 py-2 rounded-xl border border-amber-200 bg-white text-xs text-primary focus:outline-none focus:ring-2 focus:ring-accent"
                            />
                          </div>
                        </div>
                      )}

                      {/* Complex: Critical Privacy Field */}
                      {subcategory === "Complex" && (
                        <div className="space-y-3">
                          <div className="space-y-1">
                            <label className="text-xs font-bold text-slate-700">Additional Details (Optional)</label>
                            <input
                              type="text"
                              placeholder="e.g. Mixed retail and office, total floors, anchor tenants"
                              value={additionalDetails}
                              onChange={(e) => setAdditionalDetails(e.target.value)}
                              className="w-full px-3.5 py-2 rounded-xl border border-line bg-paper text-sm text-primary"
                            />
                          </div>

                          {/* Critical Privacy Requirement: What and Why They Are Selling */}
                          <div className="bg-amber-50/60 border border-amber-200/80 rounded-2xl p-4 space-y-2">
                            <div className="flex items-center gap-2 text-xs font-bold text-amber-900">
                              <Lock className="w-4 h-4 text-amber-700" />
                              <span>What and Why Are You Selling? (Confidential - Internal Only)</span>
                            </div>
                            <p className="text-[11px] text-amber-800 leading-relaxed font-medium">
                              Privileged internal data field. Accessible only to assigned administrators for underwriting. Strictly omitted from public property cards and APIs.
                            </p>
                            <textarea
                              rows={2}
                              placeholder="Explain what portions and why you are selling..."
                              value={whatAndWhySellingComplex}
                              onChange={(e) => setWhatAndWhySellingComplex(e.target.value)}
                              className="w-full px-3.5 py-2 rounded-xl border border-amber-200 bg-white text-xs text-primary focus:outline-none focus:ring-2 focus:ring-accent"
                            />
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {/* ─────────────────────────────────────────────────────────────
                      COMMON CORE PRICING, OWNER TYPE & CONTACT INFORMATION
                     ───────────────────────────────────────────────────────────── */}
                  <div className="space-y-4 pt-2 border-t border-line">
                    <h4 className="font-serif text-sm font-bold text-primary flex items-center gap-1.5">
                      <DollarSign className="w-4 h-4 text-accent" />
                      <span>Pricing &amp; Ownership Information</span>
                    </h4>

                    {/* Pricing Mode Box: Total Price vs Per Sq. Ft. */}
                    <div className="bg-slate-50 border border-line rounded-2xl p-4 space-y-4">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-line pb-2.5">
                        <label className="text-xs font-bold text-primary flex items-center gap-2">
                          <DollarSign className="w-4 h-4 text-accent" />
                          <span>Property Pricing Method</span>
                          <span className="text-[10px] font-bold font-mono text-emerald-800 bg-emerald-100 border border-emerald-300 px-2 py-0.5 rounded-full uppercase">
                            No Upper Limit
                          </span>
                        </label>

                        {/* Toggle Mode: Total Price vs Per Sq Ft */}
                        <div className="flex items-center bg-white border border-line rounded-xl p-1 gap-1 shadow-2xs">
                          <button
                            type="button"
                            onClick={() => setPricingMode("total")}
                            className={`px-3 py-1 rounded-lg text-xs font-bold transition cursor-pointer ${
                              pricingMode === "total"
                                ? "bg-[#0F172A] text-white shadow-xs"
                                : "text-slate-600 hover:text-primary"
                            }`}
                          >
                            Total Price (₹)
                          </button>
                          <button
                            type="button"
                            onClick={() => setPricingMode("per_sqft")}
                            className={`px-3 py-1 rounded-lg text-xs font-bold transition cursor-pointer ${
                              pricingMode === "per_sqft"
                                ? "bg-[#0F172A] text-white shadow-xs"
                                : "text-slate-600 hover:text-primary"
                            }`}
                          >
                            Per Sq. Ft. (₹/sqft)
                          </button>
                        </div>
                      </div>

                      {/* Pricing Inputs */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        
                        {/* 1. Property Price (Total Amount) */}
                        <div className="space-y-1">
                          <label className="text-xs font-bold text-primary flex items-center justify-between">
                            <span>Total Property Price (₹ INR) <span className="text-red-500">*</span></span>
                            <span className="text-[10px] text-slate-500 font-mono">No Ceiling Limit</span>
                          </label>
                          <div className="relative">
                            <span className="absolute left-3.5 top-2.5 text-slate-500 font-bold text-sm">₹</span>
                            <input
                              type="number"
                              min="1"
                              step="any"
                              placeholder="e.g. 7500000 (No maximum limit)"
                              value={price}
                              onChange={(e) => handlePriceChange(e.target.value)}
                              className={`w-full pl-8 pr-4 py-2.5 rounded-xl border text-sm text-primary font-semibold transition focus:outline-none focus:ring-2 focus:ring-accent ${
                                formErrors.price ? "border-red-500 bg-red-50/20" : "border-line bg-white"
                              }`}
                            />
                          </div>
                          {formatIndianPricePreview(price) && (
                            <p className="text-[11px] font-bold text-amber-800 bg-amber-50/80 px-2.5 py-1 rounded-lg border border-amber-200 font-mono mt-1">
                              {formatIndianPricePreview(price)}
                            </p>
                          )}
                          {formErrors.price && (
                            <p className="text-[10px] text-red-500 mt-1">{formErrors.price}</p>
                          )}
                        </div>

                        {/* 2. Rate Per Sq. Ft. Option */}
                        <div className="space-y-1">
                          <label className="text-xs font-bold text-primary flex items-center justify-between">
                            <span>Rate Per Sq. Ft. (₹/sqft)</span>
                            <span className="text-[10px] text-slate-500 font-medium">Auto-Calculates</span>
                          </label>
                          <div className="relative">
                            <span className="absolute left-3.5 top-2.5 text-slate-500 font-bold text-sm">₹</span>
                            <input
                              type="number"
                              min="1"
                              step="any"
                              placeholder="e.g. 6500 / sqft"
                              value={pricePerSqFt}
                              onChange={(e) => handlePricePerSqFtChange(e.target.value)}
                              className="w-full pl-8 pr-4 py-2.5 rounded-xl border border-line bg-white text-sm text-primary font-semibold transition focus:outline-none focus:ring-2 focus:ring-accent"
                            />
                          </div>
                          {pricePerSqFt && (
                            <p className="text-[11px] font-mono font-semibold text-slate-700 mt-1">
                              Rate: ₹{parseFloat(pricePerSqFt).toLocaleString("en-IN")} / sq. ft.
                            </p>
                          )}
                        </div>

                      </div>

                      {/* Area Basis Info Banner */}
                      <div className="bg-amber-50/70 border border-amber-200/80 rounded-xl px-3 py-2 flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-[11px] text-amber-950">
                        <div className="flex items-center gap-1.5">
                          <Info className="w-3.5 h-3.5 text-amber-700 shrink-0" />
                          <span>
                            <strong>Area Basis:</strong> {getEffectiveAreaSqFt().label}
                          </span>
                        </div>
                        {getEffectiveAreaSqFt().sqft ? (
                          <span className="font-mono font-bold text-amber-900">
                            {getEffectiveAreaSqFt().sqft?.toLocaleString("en-IN")} sqft
                          </span>
                        ) : (
                          <span className="text-[10px] text-amber-800 italic">
                            (Enter area / site size above to auto-link ₹/sqft and Total Price)
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Owner Type Selection */}
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-primary">
                        Owner Type <span className="text-red-500">*</span>
                      </label>
                      <select
                        value={ownerType}
                        onChange={(e) => {
                          setOwnerType(e.target.value);
                          if (formErrors.ownerType) setFormErrors({ ...formErrors, ownerType: "" });
                        }}
                        className={`w-full px-3.5 py-2.5 rounded-xl border text-sm text-primary transition focus:outline-none focus:ring-2 focus:ring-accent ${
                          formErrors.ownerType ? "border-red-500 bg-red-50/20" : "border-line bg-paper"
                        }`}
                      >
                        {currentAvailableOwnerTypes.map((type) => (
                          <option key={type} value={type}>{type}</option>
                        ))}
                      </select>
                      {formErrors.ownerType && (
                        <p className="text-[10px] text-red-500">{formErrors.ownerType}</p>
                      )}
                    </div>
                  </div>

                  {/* Contact Details */}
                  <div className="space-y-4 pt-2 border-t border-line">
                    <h4 className="font-serif text-sm font-bold text-primary flex items-center justify-between">
                      <span className="flex items-center gap-1.5">
                        <Phone className="w-4 h-4 text-accent" />
                        <span>Seller Contact Details</span>
                      </span>
                      {isLoggedIn ? (
                        <span className="text-[11px] font-mono text-emerald-600 font-bold bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                          ✓ Logged In Profile
                        </span>
                      ) : (
                        <span className="text-[11px] font-mono text-slate-500 bg-slate-100 px-2.5 py-0.5 rounded-full">
                          Guest Visitor Submission
                        </span>
                      )}
                    </h4>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      
                      {/* Name if guest */}
                      <div className="space-y-1">
                        <label className="text-xs font-bold text-slate-700">Full Name</label>
                        <input
                          type="text"
                          placeholder="Your Name"
                          value={guestName}
                          onChange={(e) => setGuestName(e.target.value)}
                          className="w-full px-3.5 py-2 rounded-xl border border-line bg-paper text-sm text-primary"
                        />
                      </div>

                      {/* Contact Number (Required) */}
                      <div className="space-y-1">
                        <label className="text-xs font-bold text-primary">
                          Contact Number <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="tel"
                          placeholder="e.g. 9876543210"
                          value={contactNumber}
                          onChange={(e) => {
                            setContactNumber(e.target.value);
                            if (formErrors.contactNumber) setFormErrors({ ...formErrors, contactNumber: "" });
                          }}
                          className={`w-full px-3.5 py-2 rounded-xl border text-sm text-primary transition focus:outline-none focus:ring-2 focus:ring-accent ${
                            formErrors.contactNumber ? "border-red-500 bg-red-50/20" : "border-line bg-paper"
                          }`}
                        />
                        {formErrors.contactNumber && (
                          <p className="text-[10px] text-red-500">{formErrors.contactNumber}</p>
                        )}
                      </div>

                      {/* Email Address (Optional) */}
                      <div className="space-y-1 sm:col-span-2">
                        <label className="text-xs font-bold text-slate-700">
                          Email Address (Optional)
                        </label>
                        <input
                          type="email"
                          placeholder="e.g. owner@example.com"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="w-full px-3.5 py-2 rounded-xl border border-line bg-paper text-sm text-primary"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Public Description & Images */}
                  <div className="space-y-4 pt-2 border-t border-line">
                    <h4 className="font-serif text-sm font-bold text-primary flex items-center gap-1.5">
                      <FileText className="w-4 h-4 text-accent" />
                      <span>Property Description &amp; Images</span>
                    </h4>

                    <div className="space-y-1">
                      <label className="text-xs font-bold text-slate-700">Public Property Description</label>
                      <textarea
                        rows={2}
                        placeholder="Highlight key advantages, proximity to transit, road width, amenities..."
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        className="w-full px-3.5 py-2 rounded-xl border border-line bg-paper text-xs text-primary"
                      />
                    </div>

                    {/* Image URL input */}
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-700">Add Property Images (Optional URL)</label>
                      <div className="flex gap-2">
                        <input
                          type="url"
                          placeholder="Paste public image URL (https://...)"
                          value={imageUrlInput}
                          onChange={(e) => setImageUrlInput(e.target.value)}
                          className="flex-1 px-3.5 py-2 rounded-xl border border-line bg-paper text-xs text-primary"
                        />
                        <button
                          type="button"
                          onClick={handleAddImage}
                          className="px-4 py-2 rounded-xl bg-slate-900 text-white font-bold text-xs hover:bg-slate-800 transition"
                        >
                          Add Image
                        </button>
                      </div>

                      {images.length > 0 && (
                        <div className="flex flex-wrap gap-2 pt-1">
                          {images.map((img, idx) => (
                            <div key={idx} className="relative group w-16 h-16 rounded-xl overflow-hidden border border-line">
                              <img src={img} alt={`Uploaded ${idx + 1}`} className="w-full h-full object-cover" />
                              <button
                                type="button"
                                onClick={() => handleRemoveImage(idx)}
                                className="absolute inset-0 bg-red-950/60 text-white opacity-0 group-hover:opacity-100 flex items-center justify-center transition"
                              >
                                <X className="w-4 h-4" />
                              </button>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Submission Notice & Buttons */}
                  <div className="pt-4 border-t border-line space-y-3">
                    <div className="bg-paper p-3 rounded-xl border border-line text-[11px] text-slate-500 leading-relaxed flex items-center gap-2">
                      <Info className="w-4 h-4 text-accent shrink-0" />
                      <span>
                        By submitting, you confirm you are the authorized owner or representative. The property will undergo administrative verification before publication.
                      </span>
                    </div>

                    <div className="flex items-center justify-end gap-3">
                      <button
                        type="button"
                        onClick={() => setIsPopupOpen(false)}
                        className="px-5 py-2.5 rounded-xl border border-line text-slate-600 font-bold text-xs hover:bg-slate-100 transition"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        disabled={submitting}
                        className="px-6 py-2.5 rounded-xl bg-[#D4AF37] hover:bg-amber-500 text-slate-950 font-bold text-xs transition duration-150 shadow-md flex items-center gap-2 cursor-pointer disabled:opacity-50"
                      >
                        {submitting ? (
                          <>
                            <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                            <span>Persisting to Database...</span>
                          </>
                        ) : (
                          <>
                            <span>Submit Property for Approval</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                </form>
              )}

            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}

export default function SellingWorkflowView(props: SellingWorkflowViewProps) {
  return <SellingWorkflowContent {...props} />;
}
