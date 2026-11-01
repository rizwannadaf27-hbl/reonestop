"use client";

import React, { useState, useEffect, useMemo } from "react";
import { 
  X, Save, Building, MapPin, DollarSign, Layers, Check, 
  AlertCircle, CheckCircle2, Star, Image as ImageIcon, Plus, 
  Trash2, ShieldCheck, ShieldAlert, Sparkles, RefreshCw, Eye,
  User, UserCheck, ArrowRightLeft, Search, UserCog, Phone, Compass, Lock
} from "lucide-react";

interface City {
  id: string;
  name: string;
  state?: string;
}

interface Locality {
  id: string;
  name: string;
}

interface Amenity {
  id: string;
  name: string;
  icon?: string | null;
}

interface PropertyOwner {
  id: string;
  name: string | null;
  email: string;
  phone?: string | null;
  role: string;
  customId?: string | null;
  _count?: { properties?: number };
}

interface PropertyImage {
  url: string;
  category?: string;
  isPrimary?: boolean;
  sortOrder?: number;
}

interface AdminPropertyEditModalProps {
  propertyId: string;
  isOpen?: boolean;
  onClose: () => void;
  onSaveSuccess?: (updatedProperty: any) => void;
  onSaved?: (updatedProperty: any) => void;
}

export default function AdminPropertyEditModal({
  propertyId,
  isOpen = true,
  onClose,
  onSaveSuccess,
  onSaved,
}: AdminPropertyEditModalProps) {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  // Dropdown options
  const [cities, setCities] = useState<City[]>([]);
  const [localities, setLocalities] = useState<Locality[]>([]);
  const [allAmenities, setAllAmenities] = useState<Amenity[]>([]);

  // Owner & User Management (Admin Only)
  const [currentOwner, setCurrentOwner] = useState<PropertyOwner | null>(null);
  const [originalOwner, setOriginalOwner] = useState<PropertyOwner | null>(null);
  const [allUsers, setAllUsers] = useState<PropertyOwner[]>([]);
  const [loadingUsers, setLoadingUsers] = useState(false);
  const [showOwnerPicker, setShowOwnerPicker] = useState(false);
  const [ownerSearch, setOwnerSearch] = useState("");

  // Original data for dirty check
  const [initialData, setInitialData] = useState<any>(null);

  // Form state
  const [formData, setFormData] = useState({
    ownerId: "",
    ownerName: "",
    title: "",
    description: "",
    transactionType: "RENT",
    propertyType: "APARTMENT",
    price: "",
    pricePerSqFt: "",
    monthlyRent: "",
    securityDeposit: "",
    maintenanceCharges: "",
    leaseDuration: "",
    priceNegotiable: false,
    bhk: "",
    bedrooms: "",
    bathrooms: "",
    balconies: "",
    totalRooms: "",
    carpetArea: "",
    builtUpArea: "",
    superBuiltUpArea: "",
    plotArea: "",
    areaUnit: "SQFT",
    possessionStatus: "READY_TO_MOVE",
    facing: "EAST",
    furnishingStatus: "SEMI_FURNISHED",
    coveredParking: 0,
    openParking: 0,
    ownershipType: "FREEHOLD",
    tenantPreference: "ANY",
    state: "Karnataka",
    cityId: "",
    localityId: "",
    fullAddress: "",
    landmark: "",
    pincode: "",
    reraId: "",
    isReraApproved: false,
    isFeatured: false,
    status: "ACTIVE",
    rejectionReason: "",
    images: [] as PropertyImage[],
    amenities: [] as string[],
    // Category-specific selling fields
    category: "",
    subcategory: "",
    ownerType: "Single",
    customBhk: "",
    siteSize: "",
    landSize: "",
    siteFacing: "",
    acres: "",
    developerName: "",
    layoutName: "",
    industrialAreaName: "",
    hotelRooms: "",
    additionalDetails: "",
    privateSellingReason: "",
    contactNumber: "",
    contactEmail: "",
    isGuestSubmission: false,
    guestName: "",
    changesRequestedNotes: "",
  });

  const [newImageUrl, setNewImageUrl] = useState("");
  const [activeSection, setActiveSection] = useState<"general" | "location" | "details" | "selling" | "images" | "amenities">("general");

  // Load cities & amenities on open
  useEffect(() => {
    if (!isOpen) return;

    fetch("/api/cities")
      .then(res => res.ok ? res.json() : null)
      .then(data => {
        if (data?.cities) setCities(data.cities);
      })
      .catch(err => console.error("Error loading cities:", err));

    fetch("/api/amenities")
      .then(res => res.ok ? res.json() : null)
      .then(data => {
        if (data?.amenities) setAllAmenities(data.amenities);
      })
      .catch(err => console.error("Error loading amenities:", err));
  }, [isOpen]);

  // Load target property full details
  useEffect(() => {
    if (!propertyId || !isOpen) return;

    setLoading(true);
    setErrorMsg(null);
    setFieldErrors({});

    fetch(`/api/admin/properties?id=${propertyId}`)
      .then(res => {
        if (!res.ok) throw new Error("Failed to load property details");
        return res.json();
      })
      .then(data => {
        const p = data.property;
        if (!p) throw new Error("Property record not found");

        const loadedForm = {
          ownerId: p.ownerId || p.owner?.id || "",
          ownerName: p.owner?.name || "",
          title: p.title || "",
          description: p.description || "",
          transactionType: p.transactionType || "RENT",
          propertyType: p.propertyType || "APARTMENT",
          price: p.price ? p.price.toString() : "",
          pricePerSqFt: p.pricePerSqFt ? p.pricePerSqFt.toString() : "",
          monthlyRent: p.monthlyRent ? p.monthlyRent.toString() : "",
          securityDeposit: p.securityDeposit ? p.securityDeposit.toString() : "",
          maintenanceCharges: p.maintenanceCharges ? p.maintenanceCharges.toString() : "",
          leaseDuration: p.leaseDuration ? p.leaseDuration.toString() : "",
          priceNegotiable: Boolean(p.priceNegotiable),
          bhk: p.bhk !== null && p.bhk !== undefined ? p.bhk.toString() : "",
          bedrooms: p.bedrooms !== null && p.bedrooms !== undefined ? p.bedrooms.toString() : "",
          bathrooms: p.bathrooms !== null && p.bathrooms !== undefined ? p.bathrooms.toString() : "",
          balconies: p.balconies !== null && p.balconies !== undefined ? p.balconies.toString() : "",
          totalRooms: p.totalRooms !== null && p.totalRooms !== undefined ? p.totalRooms.toString() : "",
          carpetArea: p.carpetArea ? p.carpetArea.toString() : "",
          builtUpArea: p.builtUpArea ? p.builtUpArea.toString() : "",
          superBuiltUpArea: p.superBuiltUpArea ? p.superBuiltUpArea.toString() : "",
          plotArea: p.plotArea ? p.plotArea.toString() : "",
          areaUnit: p.areaUnit || "SQFT",
          possessionStatus: p.possessionStatus || "READY_TO_MOVE",
          facing: p.facing || "EAST",
          furnishingStatus: p.furnishingStatus || "SEMI_FURNISHED",
          coveredParking: p.coveredParking || 0,
          openParking: p.openParking || 0,
          ownershipType: p.ownershipType || "FREEHOLD",
          tenantPreference: p.tenantPreference || "ANY",
          state: p.state || "Karnataka",
          cityId: p.cityId || "",
          localityId: p.localityId || "",
          fullAddress: p.fullAddress || "",
          landmark: p.landmark || "",
          pincode: p.pincode || "",
          reraId: p.reraId || "",
          isReraApproved: Boolean(p.isReraApproved),
          isFeatured: Boolean(p.isFeatured),
          status: p.status || "ACTIVE",
          rejectionReason: p.rejectionReason || "",
          images: Array.isArray(p.images) ? p.images.map((img: any) => ({
            url: img.url,
            category: img.category || "EXTERIOR",
            isPrimary: Boolean(img.isPrimary),
            sortOrder: img.sortOrder || 0,
          })) : [],
          amenities: Array.isArray(p.amenities) ? p.amenities.map((a: any) => a.amenityId || a.id) : [],
          category: p.category || "",
          subcategory: p.subcategory || "",
          ownerType: p.ownerType || "Single",
          customBhk: p.customBhk !== null && p.customBhk !== undefined ? p.customBhk.toString() : "",
          siteSize: p.siteSize || "",
          landSize: p.landSize || "",
          siteFacing: p.siteFacing || "",
          acres: p.acres !== null && p.acres !== undefined ? p.acres.toString() : "",
          developerName: p.developerName || "",
          layoutName: p.layoutName || "",
          industrialAreaName: p.industrialAreaName || "",
          hotelRooms: p.hotelRooms !== null && p.hotelRooms !== undefined ? p.hotelRooms.toString() : "",
          additionalDetails: p.additionalDetails || "",
          privateSellingReason: p.privateSellingReason || "",
          contactNumber: p.contactNumber || "",
          contactEmail: p.contactEmail || "",
          isGuestSubmission: Boolean(p.isGuestSubmission),
          guestName: p.guestName || "",
          changesRequestedNotes: p.changesRequestedNotes || "",
        };

        if (p.owner) {
          setCurrentOwner(p.owner);
          setOriginalOwner(p.owner);
        }

        setFormData(loadedForm);
        setInitialData(loadedForm);

        // Fetch localities for this property's city
        if (p.cityId) {
          fetch(`/api/localities?cityId=${p.cityId}`)
            .then(res => res.ok ? res.json() : null)
            .then(lData => {
              if (lData?.localities) setLocalities(lData.localities);
            })
            .catch(err => console.error("Error loading localities:", err));
        }
      })
      .catch(err => {
        console.error("Fetch property error:", err);
        setErrorMsg(err.message || "Failed to retrieve property information");
      })
      .finally(() => {
        setLoading(false);
      });
  }, [propertyId, isOpen]);

  // When city changes in form, reload localities
  const handleCityChange = async (newCityId: string) => {
    setFormData(prev => ({ ...prev, cityId: newCityId, localityId: "" }));
    if (!newCityId) {
      setLocalities([]);
      return;
    }
    try {
      const res = await fetch(`/api/localities?cityId=${newCityId}`);
      if (res.ok) {
        const data = await res.json();
        setLocalities(data.localities || []);
      }
    } catch (err) {
      console.error("Localities load error:", err);
    }
  };

  // Owner Picker handlers
  const handleOpenOwnerPicker = async () => {
    setShowOwnerPicker(true);
    setOwnerSearch("");
    if (allUsers.length === 0) {
      setLoadingUsers(true);
      try {
        const res = await fetch("/api/admin/users");
        if (res.ok) {
          const data = await res.json();
          setAllUsers(data.users || []);
        }
      } catch (err) {
        console.error("Failed to load users for owner picker:", err);
      } finally {
        setLoadingUsers(false);
      }
    }
  };

  const handleSelectNewOwner = (user: PropertyOwner) => {
    setFormData(prev => ({
      ...prev,
      ownerId: user.id,
      ownerName: user.name || "",
    }));
    setCurrentOwner(user);
    setShowOwnerPicker(false);
    if (fieldErrors.ownerName) {
      setFieldErrors(prev => ({ ...prev, ownerName: "" }));
    }
  };

  const filteredUsers = useMemo(() => {
    if (!ownerSearch.trim()) return allUsers;
    const q = ownerSearch.toLowerCase();
    return allUsers.filter(u =>
      (u.name || "").toLowerCase().includes(q) ||
      (u.email || "").toLowerCase().includes(q) ||
      (u.customId || "").toLowerCase().includes(q) ||
      (u.phone || "").toLowerCase().includes(q) ||
      (u.role || "").toLowerCase().includes(q)
    );
  }, [allUsers, ownerSearch]);

  // Check unsaved changes
  const isDirty = useMemo(() => {
    if (!initialData) return false;
    return JSON.stringify(formData) !== JSON.stringify(initialData);
  }, [formData, initialData]);

  const handleCloseModal = () => {
    if (isDirty) {
      if (!confirm("You have unsaved changes. Are you sure you want to discard them and close?")) {
        return;
      }
    }
    onClose();
  };

  const handleAddImage = () => {
    if (!newImageUrl.trim()) return;
    setFormData(prev => ({
      ...prev,
      images: [
        ...prev.images,
        {
          url: newImageUrl.trim(),
          category: "EXTERIOR",
          isPrimary: prev.images.length === 0,
          sortOrder: prev.images.length,
        },
      ],
    }));
    setNewImageUrl("");
  };

  const handleRemoveImage = (indexToRemove: number) => {
    setFormData(prev => {
      const updated = prev.images.filter((_, idx) => idx !== indexToRemove);
      if (updated.length > 0 && !updated.some(img => img.isPrimary)) {
        updated[0].isPrimary = true;
      }
      return { ...prev, images: updated };
    });
  };

  const handleSetPrimaryImage = (indexToSet: number) => {
    setFormData(prev => ({
      ...prev,
      images: prev.images.map((img, idx) => ({
        ...img,
        isPrimary: idx === indexToSet,
      })),
    }));
  };

  const toggleAmenity = (amenityId: string) => {
    setFormData(prev => {
      const exists = prev.amenities.includes(amenityId);
      return {
        ...prev,
        amenities: exists 
          ? prev.amenities.filter(id => id !== amenityId)
          : [...prev.amenities, amenityId],
      };
    });
  };

  const validateForm = () => {
    const errors: Record<string, string> = {};

    if (!formData.ownerName.trim()) {
      errors.ownerName = "User Name / Owner Name is required.";
    }

    if (!formData.title.trim() || formData.title.trim().length < 5) {
      errors.title = "Property title must be at least 5 characters.";
    }

    if (!formData.description.trim() || formData.description.trim().length < 10) {
      errors.description = "Description must be at least 10 characters.";
    }

    const priceNum = parseFloat(formData.price);
    if (!formData.price || isNaN(priceNum) || priceNum <= 0) {
      errors.price = "Price must be a valid positive number.";
    }

    const areaNum = parseInt(formData.carpetArea, 10);
    if (!formData.carpetArea || isNaN(areaNum) || areaNum <= 0) {
      errors.carpetArea = "Carpet area must be a valid positive number.";
    }

    if (!formData.cityId) {
      errors.cityId = "City selection is required.";
    }

    if (!formData.localityId) {
      errors.localityId = "Locality selection is required.";
    }

    if (!formData.fullAddress.trim() || formData.fullAddress.trim().length < 5) {
      errors.fullAddress = "Full street address is required.";
    }

    if (!formData.pincode.trim() || !/^[1-9]\d{5}$/.test(formData.pincode.trim())) {
      errors.pincode = "Please enter a valid 6-digit Indian PIN code.";
    }

    if (formData.images.length === 0) {
      errors.images = "At least one property image is required.";
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleQuickAction = async (action: "approve" | "publish" | "requestChanges" | "reject", reasonOrNotes?: string) => {
    setSaving(true);
    setErrorMsg(null);
    try {
      const res = await fetch("/api/admin/properties", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: propertyId,
          action,
          reason: reasonOrNotes,
          notes: reasonOrNotes,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Action failed");

      const newStatus = action === "publish" ? "ACTIVE" : action === "approve" ? "APPROVED" : action === "requestChanges" ? "CHANGES_REQUESTED" : "REJECTED";
      setFormData(prev => ({ 
        ...prev, 
        status: newStatus,
        rejectionReason: action === "reject" ? (reasonOrNotes || "") : prev.rejectionReason,
        changesRequestedNotes: action === "requestChanges" ? (reasonOrNotes || "") : prev.changesRequestedNotes,
      }));
      onSaveSuccess?.(data.property || { id: propertyId, status: newStatus });
      onSaved?.(data.property || { id: propertyId, status: newStatus });
    } catch (err: any) {
      setErrorMsg(err.message || "Failed to update status");
    } finally {
      setSaving(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!validateForm()) {
      setErrorMsg("Please fix the highlighted validation errors before saving.");
      return;
    }

    setSaving(true);
    try {
      const payload: any = {
        id: propertyId,
        ownerId: formData.ownerId,
        ownerName: formData.ownerName.trim(),
        title: formData.title.trim(),
        description: formData.description.trim(),
        transactionType: formData.transactionType,
        propertyType: formData.propertyType,
        price: parseFloat(formData.price),
        monthlyRent: formData.monthlyRent ? parseFloat(formData.monthlyRent) : null,
        securityDeposit: formData.securityDeposit ? parseFloat(formData.securityDeposit) : null,
        maintenanceCharges: formData.maintenanceCharges ? parseFloat(formData.maintenanceCharges) : null,
        leaseDuration: formData.leaseDuration ? parseInt(formData.leaseDuration, 10) : null,
        priceNegotiable: formData.priceNegotiable,
        bhk: formData.bhk ? parseInt(formData.bhk, 10) : null,
        bedrooms: formData.bedrooms ? parseInt(formData.bedrooms, 10) : null,
        bathrooms: formData.bathrooms ? parseInt(formData.bathrooms, 10) : null,
        balconies: formData.balconies ? parseInt(formData.balconies, 10) : null,
        totalRooms: formData.totalRooms ? parseInt(formData.totalRooms, 10) : null,
        carpetArea: parseInt(formData.carpetArea, 10),
        builtUpArea: formData.builtUpArea ? parseInt(formData.builtUpArea, 10) : null,
        superBuiltUpArea: formData.superBuiltUpArea ? parseInt(formData.superBuiltUpArea, 10) : null,
        plotArea: formData.plotArea ? parseInt(formData.plotArea, 10) : null,
        areaUnit: formData.areaUnit,
        possessionStatus: formData.possessionStatus,
        facing: formData.facing,
        furnishingStatus: formData.furnishingStatus,
        coveredParking: Number(formData.coveredParking) || 0,
        openParking: Number(formData.openParking) || 0,
        ownershipType: formData.ownershipType,
        tenantPreference: formData.tenantPreference,
        state: formData.state.trim(),
        cityId: formData.cityId,
        localityId: formData.localityId,
        fullAddress: formData.fullAddress.trim(),
        landmark: formData.landmark ? formData.landmark.trim() : null,
        pincode: formData.pincode.trim(),
        reraId: formData.reraId ? formData.reraId.trim() : null,
        isReraApproved: formData.isReraApproved,
        isFeatured: formData.isFeatured,
        status: formData.status,
        rejectionReason: formData.status === "SUSPENDED" ? (formData.rejectionReason || "Suspended by Administrator") : null,
        images: formData.images,
        amenities: formData.amenities,
        category: formData.category || null,
        subcategory: formData.subcategory || null,
        ownerType: formData.ownerType || null,
        customBhk: formData.customBhk ? Number(formData.customBhk) : null,
        siteSize: formData.siteSize || null,
        landSize: formData.landSize || null,
        siteFacing: formData.siteFacing || null,
        acres: formData.acres ? parseFloat(formData.acres) : null,
        developerName: formData.developerName || null,
        layoutName: formData.layoutName || null,
        industrialAreaName: formData.industrialAreaName || null,
        hotelRooms: formData.hotelRooms ? parseInt(formData.hotelRooms, 10) : null,
        additionalDetails: formData.additionalDetails || null,
        privateSellingReason: formData.privateSellingReason || null,
        contactNumber: formData.contactNumber || null,
        contactEmail: formData.contactEmail || null,
        changesRequestedNotes: formData.changesRequestedNotes || null,
      };

      const res = await fetch("/api/admin/properties", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to update property details");
      }

      if (onSaveSuccess) onSaveSuccess(data.property);
      if (onSaved) onSaved(data.property);
      onClose();
    } catch (err: any) {
      console.error("Save property error:", err);
      setErrorMsg(err.message || "Failed to save property changes");
    } finally {
      setSaving(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto" role="dialog" aria-modal="true">
      {/* Blurred Backdrop */}
      <div 
        className="fixed inset-0 bg-[#0F172A]/60 backdrop-blur-xs transition-opacity duration-200" 
        onClick={handleCloseModal}
      />

      {/* Modal Dialog Card */}
      <div className="relative bg-white border border-slate-200 rounded-3xl shadow-2xl max-w-3xl w-full my-auto text-xs overflow-hidden flex flex-col max-h-[92vh] z-10 animate-in fade-in zoom-in-95 duration-150">
        
        {/* Top Header Bar */}
        <div className="px-6 py-4.5 bg-gradient-to-r from-[#0F172A] to-[#1E293B] text-white flex items-center justify-between border-b border-slate-800 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#D4AF37]/20 border border-[#D4AF37]/40 grid place-items-center text-[#D4AF37] shadow-inner shrink-0">
              <Building className="w-5 h-5 text-[#D4AF37]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-serif font-bold text-white text-base tracking-tight">
                  Edit Property Listing
                </h3>
                {formData.status === "ACTIVE" ? (
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold font-mono tracking-wider bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 uppercase">
                    Active
                  </span>
                ) : formData.status === "SUSPENDED" ? (
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold font-mono tracking-wider bg-amber-500/20 text-amber-300 border border-amber-400/30 uppercase">
                    Suspended
                  </span>
                ) : (
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold font-mono tracking-wider bg-red-500/20 text-red-300 border border-red-400/30 uppercase">
                    {formData.status}
                  </span>
                )}
              </div>
              <p className="text-[11px] text-slate-300 font-medium truncate max-w-sm">
                ID: <span className="font-mono text-[#D4AF37]">{propertyId}</span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCloseModal}
              className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-slate-300 hover:text-white grid place-items-center transition cursor-pointer"
              aria-label="Close dialog"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Section Tabs */}
        <div className="px-6 py-2 bg-slate-100 border-b border-slate-200 flex items-center gap-1.5 overflow-x-auto no-scrollbar shrink-0 text-xs font-bold">
          <button
            type="button"
            onClick={() => setActiveSection("general")}
            className={`px-3 py-1.5 rounded-xl transition cursor-pointer whitespace-nowrap ${
              activeSection === "general" ? "bg-[#0F172A] text-white shadow-xs" : "text-slate-600 hover:bg-white/60"
            }`}
          >
            General & Pricing
          </button>
          <button
            type="button"
            onClick={() => setActiveSection("location")}
            className={`px-3 py-1.5 rounded-xl transition cursor-pointer whitespace-nowrap ${
              activeSection === "location" ? "bg-[#0F172A] text-white shadow-xs" : "text-slate-600 hover:bg-white/60"
            }`}
          >
            Location & Address
          </button>
          <button
            type="button"
            onClick={() => setActiveSection("details")}
            className={`px-3 py-1.5 rounded-xl transition cursor-pointer whitespace-nowrap ${
              activeSection === "details" ? "bg-[#0F172A] text-white shadow-xs" : "text-slate-600 hover:bg-white/60"
            }`}
          >
            Specs & Areas
          </button>
          <button
            type="button"
            onClick={() => setActiveSection("selling")}
            className={`px-3 py-1.5 rounded-xl transition cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
              activeSection === "selling" ? "bg-[#0F172A] text-[#D4AF37] shadow-xs" : "text-slate-600 hover:bg-white/60"
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>Selling Review &amp; Confidential</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveSection("images")}
            className={`px-3 py-1.5 rounded-xl transition cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
              activeSection === "images" ? "bg-[#0F172A] text-white shadow-xs" : "text-slate-600 hover:bg-white/60"
            }`}
          >
            <span>Images Gallery</span>
            <span className="text-[10px] px-1.5 py-0.2 rounded-full font-mono bg-[#D4AF37] text-[#0F172A]">
              {formData.images.length}
            </span>
          </button>
          <button
            type="button"
            onClick={() => setActiveSection("amenities")}
            className={`px-3 py-1.5 rounded-xl transition cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
              activeSection === "amenities" ? "bg-[#0F172A] text-white shadow-xs" : "text-slate-600 hover:bg-white/60"
            }`}
          >
            <span>Amenities</span>
            <span className="text-[10px] px-1.5 py-0.2 rounded-full font-mono bg-slate-200 text-slate-800">
              {formData.amenities.length}
            </span>
          </button>
        </div>

        {/* Error Alert Banner */}
        {errorMsg && (
          <div className="bg-red-50 border-b border-red-200 px-6 py-2.5 text-red-800 text-xs flex items-center justify-between shrink-0">
            <div className="flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
              <span className="font-medium">{errorMsg}</span>
            </div>
            <button 
              type="button" 
              onClick={() => setErrorMsg(null)}
              className="text-red-600 hover:text-red-800 text-xs font-bold"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Modal Scrollable Body */}
        <div className="flex-1 overflow-y-auto p-6 custom-scrollbar text-slate-700">
          {loading ? (
            <div className="flex flex-col items-center gap-3 py-16 justify-center">
              <div className="w-8 h-8 border-3 border-[#D4AF37] border-t-transparent rounded-full animate-spin"></div>
              <p className="text-xs text-slate-500 font-mono">Loading property details...</p>
            </div>
          ) : (
            <form id="edit-property-form" onSubmit={handleSubmit} className="space-y-5">
              
              {/* SECTION 1: General & Pricing */}
              {activeSection === "general" && (
                <div className="space-y-4">
                  
                  {/* Property Owner & User Assignment (Admin Only) */}
                  <div className="bg-gradient-to-r from-amber-50/70 via-slate-50 to-amber-50/40 border border-amber-200/90 rounded-2xl p-4 space-y-3 shadow-2xs">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-amber-200/60 pb-2.5">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-xl bg-[#D4AF37]/20 border border-[#D4AF37]/40 grid place-items-center text-[#D4AF37] shrink-0">
                          <User className="w-4 h-4 text-amber-700" />
                        </div>
                        <div>
                          <h4 className="font-bold text-[#0F172A] text-xs flex items-center gap-2">
                            <span>Property Owner &amp; User Assignment</span>
                            <span className="text-[9px] font-mono font-bold bg-[#D4AF37] text-[#0F172A] px-2 py-0.5 rounded-full uppercase tracking-wider">
                              Admin Only
                            </span>
                          </h4>
                          <p className="text-[11px] text-slate-500">
                            Edit the assigned user name or transfer ownership of this property to another account.
                          </p>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={handleOpenOwnerPicker}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#0F172A] hover:bg-slate-800 text-white font-bold text-xs rounded-xl shadow-xs transition cursor-pointer shrink-0"
                      >
                        <ArrowRightLeft className="w-3.5 h-3.5 text-[#D4AF37]" />
                        <span>Change Owner</span>
                      </button>
                    </div>

                    {/* Editable User Name & Account Info */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-0.5">
                      <div>
                        <label className="block text-slate-700 font-bold mb-1">
                          User Name (Owner Name) <span className="text-red-500">*</span>
                        </label>
                        <div className="relative">
                          <input
                            type="text"
                            value={formData.ownerName}
                            onChange={(e) => {
                              setFormData({ ...formData, ownerName: e.target.value });
                              if (fieldErrors.ownerName) setFieldErrors({ ...fieldErrors, ownerName: "" });
                            }}
                            placeholder="Enter owner user name"
                            className={`w-full bg-white border rounded-xl pl-3 pr-8 py-2 text-xs text-slate-900 focus:outline-none focus:border-[#D4AF37] font-semibold transition ${
                              fieldErrors.ownerName ? "border-red-400 bg-red-50/30" : "border-slate-300"
                            }`}
                            required
                          />
                          <UserCog className="w-3.5 h-3.5 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2" />
                        </div>
                        {fieldErrors.ownerName && <p className="text-[10px] text-red-600 mt-1">{fieldErrors.ownerName}</p>}
                        <p className="text-[10px] text-slate-500 mt-1">
                          Administrator can edit the user&apos;s full name directly here.
                        </p>
                      </div>

                      <div>
                        <label className="block text-slate-700 font-bold mb-1">
                          Assigned User Account Details
                        </label>
                        <div className="bg-white/90 border border-slate-200 rounded-xl px-3 py-2 text-xs space-y-1">
                          <div className="flex items-center justify-between">
                            <span className="text-slate-500 font-medium text-[11px]">User ID:</span>
                            <span className="font-mono font-bold text-[#0F172A] text-[11px]">
                              {currentOwner?.customId || (currentOwner?.id ? `${currentOwner.id.slice(0, 10)}...` : "N/A")}
                            </span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-slate-500 font-medium text-[11px]">Email:</span>
                            <span className="text-slate-700 truncate max-w-[170px] text-[11px] font-mono">
                              {currentOwner?.email || "N/A"}
                            </span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-slate-500 font-medium text-[11px]">Role:</span>
                            <span className="text-[9px] font-bold font-mono px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 uppercase">
                              {currentOwner?.role || "USER"}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Reassignment Notice if changed */}
                    {originalOwner && formData.ownerId !== originalOwner.id && (
                      <div className="bg-amber-100/80 border border-amber-300 rounded-xl p-2.5 flex items-center justify-between text-xs text-amber-950">
                        <div className="flex items-center gap-2">
                          <AlertCircle className="w-4 h-4 text-amber-700 shrink-0" />
                          <span>
                            Reassigning property from <strong>{originalOwner.name || originalOwner.email}</strong> to{" "}
                            <strong>{currentOwner?.name || currentOwner?.email}</strong>.
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            setFormData(prev => ({ ...prev, ownerId: originalOwner.id, ownerName: originalOwner.name || "" }));
                            setCurrentOwner(originalOwner);
                          }}
                          className="text-[11px] font-bold text-amber-900 underline hover:text-amber-950 cursor-pointer ml-2 shrink-0"
                        >
                          Revert
                        </button>
                      </div>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="sm:col-span-2">
                      <label className="block text-slate-700 font-bold mb-1">
                        Property Title <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        value={formData.title}
                        onChange={(e) => {
                          setFormData({ ...formData, title: e.target.value });
                          if (fieldErrors.title) setFieldErrors({ ...fieldErrors, title: "" });
                        }}
                        placeholder="e.g. 3 BHK Luxury Villa in Whitefield"
                        className={`w-full bg-slate-50 border rounded-xl px-3 py-2 text-xs text-slate-900 focus:outline-none focus:border-[#D4AF37] font-semibold transition ${
                          fieldErrors.title ? "border-red-400 bg-red-50/30" : "border-slate-200"
                        }`}
                        required
                      />
                      {fieldErrors.title && <p className="text-[10px] text-red-600 mt-1">{fieldErrors.title}</p>}
                    </div>

                    <div>
                      <label className="block text-slate-700 font-bold mb-1">
                        Transaction Type <span className="text-red-500">*</span>
                      </label>
                      <select
                        value={formData.transactionType}
                        onChange={(e) => setFormData({ ...formData, transactionType: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-900 focus:outline-none focus:border-[#D4AF37] font-medium transition cursor-pointer"
                      >
                        <option value="RENT">Rent</option>
                        <option value="SALE">Sale</option>
                        <option value="LEASE">Lease</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-slate-700 font-bold mb-1">
                        Property Type <span className="text-red-500">*</span>
                      </label>
                      <select
                        value={formData.propertyType}
                        onChange={(e) => setFormData({ ...formData, propertyType: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-900 focus:outline-none focus:border-[#D4AF37] font-medium transition cursor-pointer"
                      >
                        <optgroup label="Residential">
                          <option value="APARTMENT">Apartment</option>
                          <option value="INDEPENDENT_HOUSE">Independent House</option>
                          <option value="VILLA">Villa</option>
                          <option value="STUDIO_APARTMENT">Studio Apartment</option>
                          <option value="PENTHOUSE">Penthouse</option>
                          <option value="BUILDER_FLOOR">Builder Floor</option>
                          <option value="RESIDENTIAL_PLOT">Residential Plot</option>
                          <option value="FARM_HOUSE">Farm House</option>
                          <option value="PG">PG</option>
                          <option value="CO_LIVING">Co-Living</option>
                        </optgroup>
                        <optgroup label="Commercial & Industrial">
                          <option value="OFFICE_SPACE">Office Space</option>
                          <option value="COWORKING_SPACE">Coworking Space</option>
                          <option value="SHOP">Shop</option>
                          <option value="SHOWROOM">Showroom</option>
                          <option value="WAREHOUSE">Warehouse</option>
                          <option value="INDUSTRIAL_PROPERTY">Industrial Property</option>
                          <option value="COMMERCIAL_LAND">Commercial Land</option>
                        </optgroup>
                      </select>
                    </div>

                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <label className="text-slate-700 font-bold">
                          Total Price (₹) <span className="text-red-500">*</span>
                        </label>
                        {formData.price && Number(formData.price) > 0 && (
                          <span className="text-[10px] text-amber-700 font-bold font-mono bg-amber-50 px-1.5 py-0.5 rounded border border-amber-200">
                            {Number(formData.price) >= 10000000
                              ? `₹ ${(Number(formData.price) / 10000000).toFixed(2)} Cr`
                              : Number(formData.price) >= 100000
                              ? `₹ ${(Number(formData.price) / 100000).toFixed(2)} L`
                              : `₹ ${Number(formData.price).toLocaleString("en-IN")}`}
                          </span>
                        )}
                      </div>
                      <input
                        type="number"
                        min="1"
                        step="any"
                        value={formData.price}
                        onChange={(e) => {
                          const val = e.target.value;
                          const num = parseFloat(val);
                          const area = parseFloat(formData.superBuiltUpArea || formData.builtUpArea || formData.carpetArea);
                          const autoSqFt = (!isNaN(num) && num > 0 && !isNaN(area) && area > 0) ? Math.round(num / area).toString() : formData.pricePerSqFt;
                          setFormData({ ...formData, price: val, pricePerSqFt: autoSqFt });
                          if (fieldErrors.price) setFieldErrors({ ...fieldErrors, price: "" });
                        }}
                        placeholder="e.g. 7500000 (No upper limit)"
                        className={`w-full bg-slate-50 border rounded-xl px-3 py-2 text-xs text-slate-900 focus:outline-none focus:border-[#D4AF37] font-mono font-medium transition ${
                          fieldErrors.price ? "border-red-400 bg-red-50/30" : "border-slate-200"
                        }`}
                        required
                      />
                      {fieldErrors.price && <p className="text-[10px] text-red-600 mt-1">{fieldErrors.price}</p>}
                    </div>

                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <label className="text-slate-700 font-bold">
                          Price Per Sq. Ft. (₹/sqft)
                        </label>
                        <span className="text-[10px] text-slate-400 font-mono">Auto-Calculates</span>
                      </div>
                      <input
                        type="number"
                        min="1"
                        step="any"
                        value={formData.pricePerSqFt}
                        onChange={(e) => {
                          const val = e.target.value;
                          const rate = parseFloat(val);
                          const area = parseFloat(formData.superBuiltUpArea || formData.builtUpArea || formData.carpetArea);
                          const autoPrice = (!isNaN(rate) && rate > 0 && !isNaN(area) && area > 0) ? Math.round(rate * area).toString() : formData.price;
                          setFormData({ ...formData, pricePerSqFt: val, price: autoPrice });
                        }}
                        placeholder="e.g. 6500"
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-900 focus:outline-none focus:border-[#D4AF37] font-mono font-medium transition"
                      />
                    </div>

                    <div>
                      <label className="block text-slate-700 font-bold mb-1">
                        Listing Status <span className="text-red-500">*</span>
                      </label>
                      <select
                        value={formData.status}
                        onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-900 focus:outline-none focus:border-[#D4AF37] font-bold transition cursor-pointer"
                      >
                        <option value="ACTIVE">Active (Live on Website)</option>
                        <option value="SUSPENDED">Suspended (Temporarily Hidden)</option>
                        <option value="PENDING_VERIFICATION">Pending Verification</option>
                        <option value="ARCHIVED">Deleted / Archived</option>
                      </select>
                    </div>

                    {formData.status === "SUSPENDED" && (
                      <div className="sm:col-span-2">
                        <label className="block text-amber-800 font-bold mb-1">
                          Suspension Reason (Optional note)
                        </label>
                        <input
                          type="text"
                          value={formData.rejectionReason}
                          onChange={(e) => setFormData({ ...formData, rejectionReason: e.target.value })}
                          placeholder="e.g. Pending documentation review or owner request"
                          className="w-full bg-amber-50/60 border border-amber-300 rounded-xl px-3 py-2 text-xs text-slate-900 focus:outline-none focus:border-amber-500"
                        />
                      </div>
                    )}

                    <div className="flex items-center gap-3 pt-2">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={formData.isFeatured}
                          onChange={(e) => setFormData({ ...formData, isFeatured: e.target.checked })}
                          className="w-4 h-4 rounded text-[#D4AF37] focus:ring-[#D4AF37] accent-[#D4AF37]"
                        />
                        <span className="font-bold text-slate-800 text-xs flex items-center gap-1">
                          <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500" /> Feature on Homepage
                        </span>
                      </label>
                    </div>

                    <div className="flex items-center gap-3 pt-2">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={formData.priceNegotiable}
                          onChange={(e) => setFormData({ ...formData, priceNegotiable: e.target.checked })}
                          className="w-4 h-4 rounded text-[#D4AF37] focus:ring-[#D4AF37] accent-[#D4AF37]"
                        />
                        <span className="font-bold text-slate-800 text-xs">Price is Negotiable</span>
                      </label>
                    </div>

                    <div className="sm:col-span-2">
                      <label className="block text-slate-700 font-bold mb-1">
                        Detailed Description <span className="text-red-500">*</span>
                      </label>
                      <textarea
                        rows={4}
                        value={formData.description}
                        onChange={(e) => {
                          setFormData({ ...formData, description: e.target.value });
                          if (fieldErrors.description) setFieldErrors({ ...fieldErrors, description: "" });
                        }}
                        placeholder="Comprehensive details about the property..."
                        className={`w-full bg-slate-50 border rounded-xl p-3 text-xs text-slate-900 focus:outline-none focus:border-[#D4AF37] font-medium transition resize-none ${
                          fieldErrors.description ? "border-red-400 bg-red-50/30" : "border-slate-200"
                        }`}
                        required
                      />
                      {fieldErrors.description && <p className="text-[10px] text-red-600 mt-1">{fieldErrors.description}</p>}
                    </div>
                  </div>
                </div>
              )}

              {/* SECTION 2: Location & Address */}
              {activeSection === "location" && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-slate-700 font-bold mb-1">
                        City <span className="text-red-500">*</span>
                      </label>
                      <select
                        value={formData.cityId}
                        onChange={(e) => handleCityChange(e.target.value)}
                        className={`w-full bg-slate-50 border rounded-xl px-3 py-2 text-xs text-slate-900 focus:outline-none focus:border-[#D4AF37] font-medium transition cursor-pointer ${
                          fieldErrors.cityId ? "border-red-400" : "border-slate-200"
                        }`}
                        required
                      >
                        <option value="">Select City</option>
                        {cities.map((c) => (
                          <option key={c.id} value={c.id}>{c.name}</option>
                        ))}
                      </select>
                      {fieldErrors.cityId && <p className="text-[10px] text-red-600 mt-1">{fieldErrors.cityId}</p>}
                    </div>

                    <div>
                      <label className="block text-slate-700 font-bold mb-1">
                        Locality / Area <span className="text-red-500">*</span>
                      </label>
                      <select
                        value={formData.localityId}
                        onChange={(e) => {
                          setFormData({ ...formData, localityId: e.target.value });
                          if (fieldErrors.localityId) setFieldErrors({ ...fieldErrors, localityId: "" });
                        }}
                        disabled={!formData.cityId}
                        className={`w-full bg-slate-50 border rounded-xl px-3 py-2 text-xs text-slate-900 focus:outline-none focus:border-[#D4AF37] font-medium transition cursor-pointer disabled:opacity-50 ${
                          fieldErrors.localityId ? "border-red-400" : "border-slate-200"
                        }`}
                        required
                      >
                        <option value="">{formData.cityId ? "Select Locality" : "Select City First"}</option>
                        {localities.map((l) => (
                          <option key={l.id} value={l.id}>{l.name}</option>
                        ))}
                      </select>
                      {fieldErrors.localityId && <p className="text-[10px] text-red-600 mt-1">{fieldErrors.localityId}</p>}
                    </div>

                    <div className="sm:col-span-2">
                      <label className="block text-slate-700 font-bold mb-1">
                        Full Street Address <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        value={formData.fullAddress}
                        onChange={(e) => {
                          setFormData({ ...formData, fullAddress: e.target.value });
                          if (fieldErrors.fullAddress) setFieldErrors({ ...fieldErrors, fullAddress: "" });
                        }}
                        placeholder="House / Flat No., Building, Street Name..."
                        className={`w-full bg-slate-50 border rounded-xl px-3 py-2 text-xs text-slate-900 focus:outline-none focus:border-[#D4AF37] font-medium transition ${
                          fieldErrors.fullAddress ? "border-red-400" : "border-slate-200"
                        }`}
                        required
                      />
                      {fieldErrors.fullAddress && <p className="text-[10px] text-red-600 mt-1">{fieldErrors.fullAddress}</p>}
                    </div>

                    <div>
                      <label className="block text-slate-700 font-bold mb-1">
                        Landmark (Optional)
                      </label>
                      <input
                        type="text"
                        value={formData.landmark}
                        onChange={(e) => setFormData({ ...formData, landmark: e.target.value })}
                        placeholder="e.g. Near Metro Station"
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-900 focus:outline-none focus:border-[#D4AF37] font-medium transition"
                      />
                    </div>

                    <div>
                      <label className="block text-slate-700 font-bold mb-1">
                        PIN Code <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        maxLength={6}
                        value={formData.pincode}
                        onChange={(e) => {
                          setFormData({ ...formData, pincode: e.target.value });
                          if (fieldErrors.pincode) setFieldErrors({ ...fieldErrors, pincode: "" });
                        }}
                        placeholder="e.g. 560001"
                        className={`w-full bg-slate-50 border rounded-xl px-3 py-2 text-xs text-slate-900 focus:outline-none focus:border-[#D4AF37] font-mono font-medium transition ${
                          fieldErrors.pincode ? "border-red-400" : "border-slate-200"
                        }`}
                        required
                      />
                      {fieldErrors.pincode && <p className="text-[10px] text-red-600 mt-1">{fieldErrors.pincode}</p>}
                    </div>
                  </div>
                </div>
              )}

              {/* SECTION 3: Specs & Areas */}
              {activeSection === "details" && (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    <div>
                      <label className="block text-slate-700 font-bold mb-1">
                        Carpet Area (sqft) <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="number"
                        min="1"
                        value={formData.carpetArea}
                        onChange={(e) => {
                          setFormData({ ...formData, carpetArea: e.target.value });
                          if (fieldErrors.carpetArea) setFieldErrors({ ...fieldErrors, carpetArea: "" });
                        }}
                        placeholder="e.g. 1200"
                        className={`w-full bg-slate-50 border rounded-xl px-3 py-2 text-xs text-slate-900 focus:outline-none focus:border-[#D4AF37] font-mono font-medium transition ${
                          fieldErrors.carpetArea ? "border-red-400" : "border-slate-200"
                        }`}
                        required
                      />
                      {fieldErrors.carpetArea && <p className="text-[10px] text-red-600 mt-1">{fieldErrors.carpetArea}</p>}
                    </div>

                    <div>
                      <label className="block text-slate-700 font-bold mb-1">
                        BHK (Bedrooms)
                      </label>
                      <input
                        type="number"
                        min="0"
                        max="20"
                        value={formData.bhk}
                        onChange={(e) => setFormData({ ...formData, bhk: e.target.value, bedrooms: e.target.value })}
                        placeholder="e.g. 2"
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-900 focus:outline-none focus:border-[#D4AF37] font-medium transition"
                      />
                    </div>

                    <div>
                      <label className="block text-slate-700 font-bold mb-1">
                        Bathrooms
                      </label>
                      <input
                        type="number"
                        min="0"
                        max="20"
                        value={formData.bathrooms}
                        onChange={(e) => setFormData({ ...formData, bathrooms: e.target.value })}
                        placeholder="e.g. 2"
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-900 focus:outline-none focus:border-[#D4AF37] font-medium transition"
                      />
                    </div>

                    <div>
                      <label className="block text-slate-700 font-bold mb-1">
                        Balconies
                      </label>
                      <input
                        type="number"
                        min="0"
                        max="10"
                        value={formData.balconies}
                        onChange={(e) => setFormData({ ...formData, balconies: e.target.value })}
                        placeholder="e.g. 1"
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-900 focus:outline-none focus:border-[#D4AF37] font-medium transition"
                      />
                    </div>

                    <div>
                      <label className="block text-slate-700 font-bold mb-1">
                        Built-up Area (sqft)
                      </label>
                      <input
                        type="number"
                        min="0"
                        value={formData.builtUpArea}
                        onChange={(e) => setFormData({ ...formData, builtUpArea: e.target.value })}
                        placeholder="e.g. 1400"
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-900 focus:outline-none focus:border-[#D4AF37] font-mono font-medium transition"
                      />
                    </div>

                    <div>
                      <label className="block text-slate-700 font-bold mb-1">
                        Super Built-up Area (sqft)
                      </label>
                      <input
                        type="number"
                        min="0"
                        value={formData.superBuiltUpArea}
                        onChange={(e) => setFormData({ ...formData, superBuiltUpArea: e.target.value })}
                        placeholder="e.g. 1650"
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-900 focus:outline-none focus:border-[#D4AF37] font-mono font-medium transition"
                      />
                    </div>

                    <div>
                      <label className="block text-slate-700 font-bold mb-1">
                        Plot Area (sqft)
                      </label>
                      <input
                        type="number"
                        min="0"
                        value={formData.plotArea}
                        onChange={(e) => setFormData({ ...formData, plotArea: e.target.value })}
                        placeholder="e.g. 2400"
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-900 focus:outline-none focus:border-[#D4AF37] font-mono font-medium transition"
                      />
                    </div>

                    <div>
                      <label className="block text-slate-700 font-bold mb-1">
                        Total Rooms
                      </label>
                      <input
                        type="number"
                        min="0"
                        value={formData.totalRooms}
                        onChange={(e) => setFormData({ ...formData, totalRooms: e.target.value })}
                        placeholder="e.g. 5"
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-900 focus:outline-none focus:border-[#D4AF37] font-medium transition"
                      />
                    </div>

                    <div>
                      <label className="block text-slate-700 font-bold mb-1">
                        Furnishing Status
                      </label>
                      <select
                        value={formData.furnishingStatus}
                        onChange={(e) => setFormData({ ...formData, furnishingStatus: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-900 focus:outline-none focus:border-[#D4AF37] font-medium"
                      >
                        <option value="FULLY_FURNISHED">Fully Furnished</option>
                        <option value="SEMI_FURNISHED">Semi Furnished</option>
                        <option value="UNFURNISHED">Unfurnished</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-slate-700 font-bold mb-1">
                        Facing Direction
                      </label>
                      <select
                        value={formData.facing}
                        onChange={(e) => setFormData({ ...formData, facing: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-900 focus:outline-none focus:border-[#D4AF37] font-medium"
                      >
                        <option value="EAST">East</option>
                        <option value="WEST">West</option>
                        <option value="NORTH">North</option>
                        <option value="SOUTH">South</option>
                        <option value="NORTHEAST">North-East</option>
                        <option value="NORTHWEST">North-West</option>
                        <option value="SOUTHEAST">South-East</option>
                        <option value="SOUTHWEST">South-West</option>
                      </select>
                    </div>
                  </div>
                </div>
              )}

              {/* SECTION: Selling Review & Confidential */}
              {activeSection === "selling" && (
                <div className="space-y-6">
                  {/* Status & Quick Action Bar */}
                  <div className="bg-gradient-to-r from-slate-900 via-[#0B132B] to-[#0A1128] text-white p-5 rounded-2xl border border-slate-800 space-y-3">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-3">
                      <div>
                        <span className="text-[10px] font-mono uppercase text-[#D4AF37] font-bold tracking-widest">
                          APPROVAL WORKFLOW CONTROLS
                        </span>
                        <h4 className="font-serif text-sm font-bold text-white mt-0.5">
                          Current Status: <span className="font-mono text-[#D4AF37] uppercase">{formData.status}</span>
                        </h4>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        {formData.status !== "APPROVED" && formData.status !== "ACTIVE" && (
                          <button
                            type="button"
                            onClick={() => handleQuickAction("approve")}
                            className="px-3.5 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs transition flex items-center gap-1.5"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span>Approve Listing</span>
                          </button>
                        )}

                        {formData.status !== "ACTIVE" && (
                          <button
                            type="button"
                            onClick={() => handleQuickAction("publish")}
                            className="px-3.5 py-1.5 rounded-xl bg-[#D4AF37] hover:bg-amber-500 text-slate-950 font-bold text-xs transition flex items-center gap-1.5 shadow-sm"
                          >
                            <Sparkles className="w-3.5 h-3.5" />
                            <span>Publish Live to Website</span>
                          </button>
                        )}

                        {formData.status !== "CHANGES_REQUESTED" && (
                          <button
                            type="button"
                            onClick={() => {
                              const notes = prompt("Enter modifications or changes requested for this listing:", formData.changesRequestedNotes || "");
                              if (notes) handleQuickAction("requestChanges", notes);
                            }}
                            className="px-3.5 py-1.5 rounded-xl bg-amber-600/90 hover:bg-amber-700 text-white font-bold text-xs transition flex items-center gap-1.5"
                          >
                            <AlertCircle className="w-3.5 h-3.5" />
                            <span>Request Changes</span>
                          </button>
                        )}

                        {formData.status !== "REJECTED" && (
                          <button
                            type="button"
                            onClick={() => {
                              const reason = prompt("Enter reason for rejecting this property listing:", formData.rejectionReason || "");
                              if (reason) handleQuickAction("reject", reason);
                            }}
                            className="px-3.5 py-1.5 rounded-xl bg-red-600/90 hover:bg-red-700 text-white font-bold text-xs transition flex items-center gap-1.5"
                          >
                            <X className="w-3.5 h-3.5" />
                            <span>Reject</span>
                          </button>
                        )}
                      </div>
                    </div>

                    {formData.changesRequestedNotes && (
                      <p className="text-xs text-amber-200 bg-amber-950/50 p-2.5 rounded-xl border border-amber-800">
                        <strong>Changes Requested Note:</strong> {formData.changesRequestedNotes}
                      </p>
                    )}
                    {formData.rejectionReason && (
                      <p className="text-xs text-red-200 bg-red-950/50 p-2.5 rounded-xl border border-red-800">
                        <strong>Rejection Reason:</strong> {formData.rejectionReason}
                      </p>
                    )}
                  </div>

                  {/* Category & Subcategory Details */}
                  <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-4">
                    <h5 className="font-bold text-xs text-slate-900 uppercase tracking-wider flex items-center gap-1.5 border-b border-slate-200 pb-2">
                      <Layers className="w-3.5 h-3.5 text-[#D4AF37]" />
                      <span>Selling Categorization &amp; Owner Type</span>
                    </h5>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div>
                        <label className="block text-slate-700 font-bold mb-1">Category</label>
                        <select
                          value={formData.category}
                          onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                          className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-900"
                        >
                          <option value="">(None)</option>
                          <option value="House">House</option>
                          <option value="Lands">Lands</option>
                          <option value="Industrial">Industrial</option>
                          <option value="Commercial">Commercial</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-slate-700 font-bold mb-1">Subcategory</label>
                        <input
                          type="text"
                          value={formData.subcategory}
                          onChange={(e) => setFormData({ ...formData, subcategory: e.target.value })}
                          placeholder="e.g. Apartment Flat, Plots, Hotel"
                          className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-900"
                        />
                      </div>

                      <div>
                        <label className="block text-slate-700 font-bold mb-1">Owner Type</label>
                        <select
                          value={formData.ownerType}
                          onChange={(e) => setFormData({ ...formData, ownerType: e.target.value })}
                          className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-900"
                        >
                          <option value="Single">Single</option>
                          <option value="Family">Family</option>
                          <option value="Builder">Builder</option>
                          <option value="Bank Property">Bank Property</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Submitter & Guest Contact Info */}
                  <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-3">
                    <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                      <h5 className="font-bold text-xs text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
                        <Phone className="w-3.5 h-3.5 text-[#D4AF37]" />
                        <span>Submitter &amp; Direct Contact Details</span>
                      </h5>
                      {formData.isGuestSubmission ? (
                        <span className="text-[10px] font-mono font-bold bg-amber-100 text-amber-800 px-2 py-0.5 rounded-full">
                          Guest Visitor Listing
                        </span>
                      ) : (
                        <span className="text-[10px] font-mono font-bold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full">
                          Registered User Listing
                        </span>
                      )}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div>
                        <label className="block text-slate-700 font-bold mb-1">Contact Phone</label>
                        <input
                          type="text"
                          value={formData.contactNumber}
                          onChange={(e) => setFormData({ ...formData, contactNumber: e.target.value })}
                          placeholder="e.g. 9876543210"
                          className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-900"
                        />
                      </div>

                      <div>
                        <label className="block text-slate-700 font-bold mb-1">Contact Email</label>
                        <input
                          type="email"
                          value={formData.contactEmail}
                          onChange={(e) => setFormData({ ...formData, contactEmail: e.target.value })}
                          placeholder="e.g. owner@gmail.com"
                          className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-900"
                        />
                      </div>

                      <div>
                        <label className="block text-slate-700 font-bold mb-1">Guest Name / Submitter</label>
                        <input
                          type="text"
                          value={formData.guestName}
                          onChange={(e) => setFormData({ ...formData, guestName: e.target.value })}
                          placeholder="Name of submitter"
                          className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-900"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Category-Specific Specifications */}
                  <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-3">
                    <h5 className="font-bold text-xs text-slate-900 uppercase tracking-wider flex items-center gap-1.5 border-b border-slate-200 pb-2">
                      <Compass className="w-3.5 h-3.5 text-[#D4AF37]" />
                      <span>Category Specific Dimensions &amp; Entities</span>
                    </h5>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div>
                        <label className="block text-slate-700 font-bold mb-1">Custom BHK (4-9)</label>
                        <input
                          type="number"
                          min="4"
                          max="9"
                          value={formData.customBhk}
                          onChange={(e) => setFormData({ ...formData, customBhk: e.target.value })}
                          placeholder="e.g. 5"
                          className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-900"
                        />
                      </div>

                      <div>
                        <label className="block text-slate-700 font-bold mb-1">Site Size / Land Size</label>
                        <input
                          type="text"
                          value={formData.siteSize || formData.landSize}
                          onChange={(e) => setFormData({ ...formData, siteSize: e.target.value, landSize: e.target.value })}
                          placeholder="e.g. 30x40, 50x80"
                          className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-900"
                        />
                      </div>

                      <div>
                        <label className="block text-slate-700 font-bold mb-1">Acres (Agri / Resort)</label>
                        <input
                          type="number"
                          step="0.01"
                          value={formData.acres}
                          onChange={(e) => setFormData({ ...formData, acres: e.target.value })}
                          placeholder="e.g. 3.5"
                          className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-900"
                        />
                      </div>

                      <div>
                        <label className="block text-slate-700 font-bold mb-1">Hotel Rooms Available</label>
                        <input
                          type="number"
                          value={formData.hotelRooms}
                          onChange={(e) => setFormData({ ...formData, hotelRooms: e.target.value })}
                          placeholder="e.g. 32"
                          className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-900"
                        />
                      </div>

                      <div>
                        <label className="block text-slate-700 font-bold mb-1">Developer Name</label>
                        <input
                          type="text"
                          value={formData.developerName}
                          onChange={(e) => setFormData({ ...formData, developerName: e.target.value })}
                          placeholder="e.g. Brigade, Prestige"
                          className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-900"
                        />
                      </div>

                      <div>
                        <label className="block text-slate-700 font-bold mb-1">Layout Name</label>
                        <input
                          type="text"
                          value={formData.layoutName}
                          onChange={(e) => setFormData({ ...formData, layoutName: e.target.value })}
                          placeholder="e.g. Green Glen Layout"
                          className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-900"
                        />
                      </div>

                      <div className="sm:col-span-2">
                        <label className="block text-slate-700 font-bold mb-1">Industrial Area Name</label>
                        <input
                          type="text"
                          value={formData.industrialAreaName}
                          onChange={(e) => setFormData({ ...formData, industrialAreaName: e.target.value })}
                          placeholder="e.g. Peenya, Bommasandra, Sanand"
                          className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-900"
                        />
                      </div>

                      <div>
                        <label className="block text-slate-700 font-bold mb-1">Site / Land Facing</label>
                        <input
                          type="text"
                          value={formData.siteFacing}
                          onChange={(e) => setFormData({ ...formData, siteFacing: e.target.value })}
                          placeholder="e.g. North-East"
                          className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-900"
                        />
                      </div>
                    </div>
                  </div>

                  {/* CRITICAL PRIVACY REQUIREMENT: Internal Confidential Selling Reason */}
                  <div className="bg-amber-50/80 border-2 border-amber-300 rounded-2xl p-5 space-y-3">
                    <div className="flex items-center gap-2 text-amber-900">
                      <Lock className="w-5 h-5 text-amber-800" />
                      <div>
                        <h5 className="font-bold text-xs uppercase tracking-wider">
                          Internal Selling Reason (STRICTLY CONFIDENTIAL - ADMIN ONLY)
                        </h5>
                        <p className="text-[11px] text-amber-800 leading-relaxed font-medium">
                          Critical Privacy Requirement: This field stores confidential seller motivations (e.g. "Why They Are Selling the Building", "Why They Are Selling the Shops", "What and Why They Are Selling"). It is <strong>NEVER</strong> exposed in public property cards, public search results, or public APIs.
                        </p>
                      </div>
                    </div>

                    <textarea
                      rows={3}
                      value={formData.privateSellingReason}
                      onChange={(e) => setFormData({ ...formData, privateSellingReason: e.target.value })}
                      placeholder="No internal confidential reason specified by submitter."
                      className="w-full bg-white border border-amber-300 rounded-xl p-3 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500 font-medium"
                    />
                  </div>
                </div>
              )}

              {/* SECTION 4: Images Gallery */}
              {activeSection === "images" && (
                <div className="space-y-4">
                  {/* Add New Image Input */}
                  <div className="flex gap-2">
                    <input
                      type="url"
                      value={newImageUrl}
                      onChange={(e) => setNewImageUrl(e.target.value)}
                      placeholder="Paste image URL (https://...)"
                      className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-900 focus:outline-none focus:border-[#D4AF37]"
                    />
                    <button
                      type="button"
                      onClick={handleAddImage}
                      className="px-4 py-2 rounded-xl bg-[#0F172A] text-white font-bold hover:bg-slate-800 transition flex items-center gap-1.5 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add</span>
                    </button>
                  </div>

                  {fieldErrors.images && <p className="text-[10px] text-red-600">{fieldErrors.images}</p>}

                  {/* Images Grid */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                    {formData.images.map((img, idx) => (
                      <div key={idx} className="relative group rounded-xl border border-slate-200 overflow-hidden bg-slate-50 flex flex-col">
                        <div className="aspect-[4/3] w-full relative">
                          <img src={img.url} alt={`Property image ${idx + 1}`} className="w-full h-full object-cover" />
                          {img.isPrimary && (
                            <span className="absolute top-1.5 left-1.5 bg-[#D4AF37] text-[#0F172A] text-[9px] font-bold px-1.5 py-0.5 rounded shadow-xs">
                              Primary
                            </span>
                          )}
                        </div>

                        <div className="p-2 flex items-center justify-between bg-white border-t border-slate-100">
                          <button
                            type="button"
                            onClick={() => handleSetPrimaryImage(idx)}
                            disabled={img.isPrimary}
                            className={`text-[10px] font-semibold cursor-pointer ${
                              img.isPrimary ? "text-[#D4AF37]" : "text-slate-400 hover:text-slate-700"
                            }`}
                          >
                            {img.isPrimary ? "★ Primary" : "Set Primary"}
                          </button>
                          <button
                            type="button"
                            onClick={() => handleRemoveImage(idx)}
                            className="text-red-500 hover:text-red-700 p-1 cursor-pointer"
                            title="Remove image"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* SECTION 5: Amenities Checkbox Grid */}
              {activeSection === "amenities" && (
                <div className="space-y-4">
                  <p className="text-[11px] text-slate-500 font-medium">
                    Select features and amenities available at this property:
                  </p>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 max-h-[350px] overflow-y-auto pr-1">
                    {allAmenities.map((amenity) => {
                      const isSelected = formData.amenities.includes(amenity.id);
                      return (
                        <button
                          key={amenity.id}
                          type="button"
                          onClick={() => toggleAmenity(amenity.id)}
                          className={`p-2.5 rounded-xl border text-left transition flex items-center justify-between cursor-pointer ${
                            isSelected 
                              ? "bg-[#0F172A] text-white border-[#0F172A] shadow-xs" 
                              : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
                          }`}
                        >
                          <span className="text-xs font-semibold">{amenity.name}</span>
                          {isSelected && <Check className="w-3.5 h-3.5 text-[#D4AF37]" />}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

            </form>
          )}
        </div>

        {/* Modal Bottom Actions Bar */}
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3 shrink-0">
          <div className="text-[11px] text-slate-400 font-medium">
            {isDirty && (
              <span className="text-amber-600 font-semibold flex items-center gap-1">
                ● Unsaved modifications present
              </span>
            )}
          </div>

          <div className="flex items-center gap-2.5 w-full sm:w-auto justify-end">
            <button
              type="button"
              onClick={handleCloseModal}
              disabled={saving}
              className="px-4 py-2 rounded-xl border border-slate-200 hover:bg-white text-slate-600 font-bold transition cursor-pointer disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              form="edit-property-form"
              disabled={saving}
              className="px-5 py-2 rounded-xl bg-[#D4AF37] hover:bg-[#c59f2e] text-[#0F172A] font-bold transition flex items-center gap-1.5 shadow-sm cursor-pointer disabled:opacity-50"
            >
              {saving ? (
                <>
                  <div className="w-3.5 h-3.5 border-2 border-[#0F172A] border-t-transparent rounded-full animate-spin" />
                  <span>Saving Changes...</span>
                </>
              ) : (
                <>
                  <Save className="w-3.5 h-3.5" />
                  <span>Save Changes</span>
                </>
              )}
            </button>
          </div>
        </div>

      </div>

      {/* Change Owner User Selection Modal */}
      {showOwnerPicker && (
        <div className="fixed inset-0 z-60 flex items-center justify-center p-3 sm:p-6 bg-black/60 backdrop-blur-xs animate-in fade-in duration-150">
          <div className="bg-white border border-slate-200 rounded-3xl shadow-2xl max-w-lg w-full max-h-[85vh] flex flex-col overflow-hidden animate-in zoom-in-95 duration-150">
            
            {/* Header */}
            <div className="px-6 py-4 bg-[#0F172A] text-white flex items-center justify-between shrink-0 border-b border-slate-800">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#D4AF37]/20 border border-[#D4AF37]/40 grid place-items-center text-[#D4AF37] shrink-0">
                  <UserCheck className="w-5 h-5 text-[#D4AF37]" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-white">Select New Property Owner</h4>
                  <p className="text-[11px] text-slate-400">Reassign this property listing to any registered user or agent</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowOwnerPicker(false)}
                className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 text-slate-300 hover:text-white grid place-items-center transition cursor-pointer"
                aria-label="Close user selector"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Instant Search Bar */}
            <div className="p-4 border-b border-slate-200 bg-slate-50 shrink-0">
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={ownerSearch}
                  onChange={(e) => setOwnerSearch(e.target.value)}
                  placeholder="Search by name, email, Custom ID (USR-...), or phone..."
                  className="w-full bg-white border border-slate-200 rounded-xl pl-10 pr-4 py-2 text-xs text-slate-900 focus:outline-none focus:border-[#D4AF37] font-medium transition"
                  autoFocus
                />
              </div>
            </div>

            {/* Users List */}
            <div className="flex-1 overflow-y-auto p-4 space-y-2 custom-scrollbar">
              {loadingUsers ? (
                <div className="py-12 text-center space-y-2">
                  <div className="w-6 h-6 border-2 border-[#D4AF37] border-t-transparent rounded-full animate-spin mx-auto" />
                  <p className="text-xs text-slate-500 font-mono">Loading user directory...</p>
                </div>
              ) : filteredUsers.length === 0 ? (
                <div className="py-12 text-center text-slate-400 text-xs font-mono">
                  No registered users match &quot;{ownerSearch}&quot;.
                </div>
              ) : (
                filteredUsers.map((u) => {
                  const isSelected = u.id === formData.ownerId;
                  return (
                    <div
                      key={u.id}
                      onClick={() => handleSelectNewOwner(u)}
                      className={`p-3 rounded-2xl border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                        isSelected
                          ? "bg-amber-50/80 border-[#D4AF37] shadow-xs"
                          : "bg-white hover:bg-slate-50 border-slate-200"
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className={`w-9 h-9 rounded-xl grid place-items-center text-xs font-bold uppercase shrink-0 ${
                          isSelected ? "bg-[#D4AF37] text-[#0F172A]" : "bg-slate-100 text-slate-700"
                        }`}>
                          {(u.name || u.email || "U").charAt(0)}
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-slate-900 text-xs truncate">
                              {u.name || "Unnamed User"}
                            </span>
                            {u.customId && (
                              <span className="text-[10px] font-mono px-1.5 py-0.5 rounded-md bg-slate-100 text-slate-600 font-bold">
                                {u.customId}
                              </span>
                            )}
                            <span className="text-[9px] font-mono px-1.5 py-0.5 rounded-full bg-slate-100 text-slate-700 uppercase font-semibold">
                              {u.role}
                            </span>
                          </div>
                          <div className="text-[11px] text-slate-500 truncate flex items-center gap-2 mt-0.5 font-mono">
                            <span>{u.email}</span>
                            {u.phone && <span>• {u.phone}</span>}
                          </div>
                        </div>
                      </div>

                      <div className="shrink-0 flex items-center gap-2">
                        {isSelected ? (
                          <span className="px-2.5 py-1 rounded-xl bg-[#0F172A] text-white text-[11px] font-bold flex items-center gap-1 shadow-2xs">
                            <Check className="w-3 h-3 text-[#D4AF37]" /> Current
                          </span>
                        ) : (
                          <button
                            type="button"
                            className="px-2.5 py-1 rounded-xl border border-slate-200 hover:border-[#D4AF37] hover:bg-amber-50 text-slate-700 text-[11px] font-bold transition cursor-pointer"
                          >
                            Assign
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {/* Modal Footer */}
            <div className="p-3 bg-slate-50 border-t border-slate-200 flex justify-end shrink-0">
              <button
                type="button"
                onClick={() => setShowOwnerPicker(false)}
                className="px-4 py-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-100 text-slate-700 font-bold text-xs transition cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
