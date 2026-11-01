"use client";

import React, { useState, useEffect, useMemo } from "react";
import { 
  X, User, Mail, Phone, Calendar, ShieldCheck, ShieldAlert, 
  UserX, UserCheck, Edit3, Save, Copy, Check, Lock, Building, 
  Award, FileText, Star, Eye, EyeOff, AlertCircle, CheckCircle2, 
  Clock, Hash, Sparkles, RefreshCw
} from "lucide-react";

export interface FullUserDetails {
  id: string;
  customId: string | null;
  name: string;
  email: string;
  phone: string | null;
  role: string;
  avatar?: string | null;
  isEmailVerified: boolean;
  isApproved: boolean;
  isSuspended: boolean;
  createdAt: string;
  updatedAt?: string;
  plainPassword?: string;
  properties?: {
    id?: string;
    title?: string;
    price?: number;
    city?: { name: string };
    locality?: { name: string };
  }[];
  agentProfile?: {
    id?: string;
    companyName?: string | null;
    experienceYears?: number | null;
    licenseNumber?: string | null;
    bio?: string | null;
    ratingAverage?: number;
    isFeatured?: boolean;
  } | null;
  _count?: {
    properties: number;
    enquiries?: number;
    visits?: number;
  };
}

interface UserDetailsModalProps {
  user: FullUserDetails;
  isOpen: boolean;
  onClose: () => void;
  onSaveSuccess: (updatedUser: FullUserDetails) => void;
  onOpenProperties?: (user: FullUserDetails) => void;
}

export default function UserDetailsModal({
  user,
  isOpen,
  onClose,
  onSaveSuccess,
  onOpenProperties,
}: UserDetailsModalProps) {
  // Mode: "view" or "edit"
  const [mode, setMode] = useState<"view" | "edit">("view");

  // Detailed user record state (fetched or initially passed)
  const [currentUser, setCurrentUser] = useState<FullUserDetails>(user);
  const [fetchingDetails, setFetchingDetails] = useState<boolean>(false);

  // Form edit states
  const [formData, setFormData] = useState({
    name: user.name || "",
    email: user.email || "",
    phone: user.phone || "",
    role: user.role || "USER",
    isApproved: user.isApproved ?? true,
    isSuspended: user.isSuspended ?? false,
    isEmailVerified: user.isEmailVerified ?? false,
    companyName: user.agentProfile?.companyName || "",
    experienceYears: user.agentProfile?.experienceYears?.toString() || "0",
    licenseNumber: user.agentProfile?.licenseNumber || "",
    bio: user.agentProfile?.bio || "",
    isAgentFeatured: user.agentProfile?.isFeatured ?? false,
    newPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [saving, setSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [copiedField, setCopiedField] = useState<string | null>(null);

  // Reset form data when target user changes
  useEffect(() => {
    setCurrentUser(user);
    setFormData({
      name: user.name || "",
      email: user.email || "",
      phone: user.phone || "",
      role: user.role || "USER",
      isApproved: user.isApproved ?? true,
      isSuspended: user.isSuspended ?? false,
      isEmailVerified: user.isEmailVerified ?? false,
      companyName: user.agentProfile?.companyName || "",
      experienceYears: user.agentProfile?.experienceYears?.toString() || "0",
      licenseNumber: user.agentProfile?.licenseNumber || "",
      bio: user.agentProfile?.bio || "",
      isAgentFeatured: user.agentProfile?.isFeatured ?? false,
      newPassword: "",
    });
    setMode("view");
    setErrorMsg(null);
    setFieldErrors({});
    setSuccessMsg(null);

    // Fetch freshest single-user record with full counts and agent profile
    if (user.id && isOpen) {
      let isMounted = true;
      setFetchingDetails(true);
      fetch(`/api/admin/users?id=${user.id}`)
        .then((res) => (res.ok ? res.json() : null))
        .then((data) => {
          if (isMounted && data?.user) {
            setCurrentUser(data.user);
            setFormData({
              name: data.user.name || "",
              email: data.user.email || "",
              phone: data.user.phone || "",
              role: data.user.role || "USER",
              isApproved: data.user.isApproved ?? true,
              isSuspended: data.user.isSuspended ?? false,
              isEmailVerified: data.user.isEmailVerified ?? false,
              companyName: data.user.agentProfile?.companyName || "",
              experienceYears: data.user.agentProfile?.experienceYears?.toString() || "0",
              licenseNumber: data.user.agentProfile?.licenseNumber || "",
              bio: data.user.agentProfile?.bio || "",
              isAgentFeatured: data.user.agentProfile?.isFeatured ?? false,
              newPassword: "",
            });
          }
        })
        .catch((err) => console.error("Error fetching full user details:", err))
        .finally(() => {
          if (isMounted) setFetchingDetails(false);
        });

      return () => {
        isMounted = false;
      };
    }
  }, [user.id, isOpen]);

  // Check if form has unsaved modifications
  const isDirty = useMemo(() => {
    if (mode !== "edit") return false;
    return (
      formData.name !== (currentUser.name || "") ||
      formData.email !== (currentUser.email || "") ||
      formData.phone !== (currentUser.phone || "") ||
      formData.role !== (currentUser.role || "USER") ||
      formData.isApproved !== (currentUser.isApproved ?? true) ||
      formData.isSuspended !== (currentUser.isSuspended ?? false) ||
      formData.isEmailVerified !== (currentUser.isEmailVerified ?? false) ||
      formData.companyName !== (currentUser.agentProfile?.companyName || "") ||
      formData.experienceYears !== (currentUser.agentProfile?.experienceYears?.toString() || "0") ||
      formData.licenseNumber !== (currentUser.agentProfile?.licenseNumber || "") ||
      formData.bio !== (currentUser.agentProfile?.bio || "") ||
      formData.isAgentFeatured !== (currentUser.agentProfile?.isFeatured ?? false) ||
      formData.newPassword.trim().length > 0
    );
  }, [formData, currentUser, mode]);

  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(label);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const handleClose = () => {
    if (isDirty) {
      if (!confirm("You have unsaved changes. Are you sure you want to discard them and close?")) {
        return;
      }
    }
    setErrorMsg(null);
    setFieldErrors({});
    setSuccessMsg(null);
    onClose();
  };

  const handleCancelEdit = () => {
    if (isDirty) {
      if (!confirm("Discard all unsaved edits?")) {
        return;
      }
    }
    // Revert form data to currentUser
    setFormData({
      name: currentUser.name || "",
      email: currentUser.email || "",
      phone: currentUser.phone || "",
      role: currentUser.role || "USER",
      isApproved: currentUser.isApproved ?? true,
      isSuspended: currentUser.isSuspended ?? false,
      isEmailVerified: currentUser.isEmailVerified ?? false,
      companyName: currentUser.agentProfile?.companyName || "",
      experienceYears: currentUser.agentProfile?.experienceYears?.toString() || "0",
      licenseNumber: currentUser.agentProfile?.licenseNumber || "",
      bio: currentUser.agentProfile?.bio || "",
      isAgentFeatured: currentUser.agentProfile?.isFeatured ?? false,
      newPassword: "",
    });
    setFieldErrors({});
    setErrorMsg(null);
    setMode("view");
  };

  const validateForm = () => {
    const errors: Record<string, string> = {};

    if (!formData.name.trim() || formData.name.trim().length < 2) {
      errors.name = "Full name must be at least 2 characters.";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      errors.email = "Email address is required.";
    } else if (!emailRegex.test(formData.email.trim())) {
      errors.email = "Please enter a valid email address.";
    }

    if (formData.phone && formData.phone.trim()) {
      const phoneDigits = formData.phone.trim();
      const phoneRegex = /^[6-9]\d{9}$/;
      if (!phoneRegex.test(phoneDigits) && phoneDigits.length !== 10) {
        errors.phone = "Please enter a valid 10-digit Indian phone number.";
      }
    }

    if (formData.newPassword && formData.newPassword.trim().length > 0) {
      if (formData.newPassword.trim().length < 8) {
        errors.newPassword = "New password must be at least 8 characters.";
      }
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSaveChanges = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);

    if (!validateForm()) {
      setErrorMsg("Please correct the highlighted fields before saving.");
      return;
    }

    setSaving(true);
    try {
      const payload: any = {
        targetUserId: currentUser.id,
        name: formData.name.trim(),
        email: formData.email.trim().toLowerCase(),
        phone: formData.phone.trim() || null,
        role: formData.role,
        isApproved: formData.isApproved,
        isSuspended: formData.isSuspended,
        isEmailVerified: formData.isEmailVerified,
      };

      if (formData.role === "AGENT" || currentUser.role === "AGENT" || formData.companyName) {
        payload.companyName = formData.companyName.trim() || null;
        payload.experienceYears = parseInt(formData.experienceYears, 10) || 0;
        payload.licenseNumber = formData.licenseNumber.trim() || null;
        payload.bio = formData.bio.trim() || null;
        payload.isAgentFeatured = formData.isAgentFeatured;
      }

      if (formData.newPassword.trim().length >= 8) {
        payload.password = formData.newPassword.trim();
      }

      const res = await fetch("/api/admin/users", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to update user details");
      }

      const updatedUser: FullUserDetails = data.user || {
        ...currentUser,
        ...payload,
      };

      setCurrentUser(updatedUser);
      setFormData(prev => ({ ...prev, newPassword: "" }));
      setSuccessMsg("User details updated successfully.");
      setMode("view");
      setFieldErrors({});

      // Immediately notify parent component to refresh User Directory list
      onSaveSuccess(updatedUser);
    } catch (err: any) {
      console.error("Save user error:", err);
      setErrorMsg(err.message || "An unexpected error occurred while saving.");
    } finally {
      setSaving(false);
    }
  };

  if (!isOpen) return null;

  const formattedJoinDate = new Date(currentUser.createdAt).toLocaleDateString("en-IN", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const formattedUpdateDate = currentUser.updatedAt 
    ? new Date(currentUser.updatedAt).toLocaleDateString("en-IN", {
        year: "numeric",
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      })
    : null;

  const roleColors: Record<string, { bg: string; text: string; border: string; label: string }> = {
    USER: { bg: "bg-slate-100", text: "text-slate-800", border: "border-slate-300", label: "Seeker (User)" },
    OWNER: { bg: "bg-blue-50", text: "text-blue-800", border: "border-blue-200", label: "Property Owner" },
    AGENT: { bg: "bg-amber-50", text: "text-amber-800", border: "border-amber-200", label: "Real Estate Agent" },
    ADMIN: { bg: "bg-purple-50", text: "text-purple-800", border: "border-purple-200", label: "Platform Admin" },
  };

  const currentRoleStyle = roleColors[currentUser.role] || roleColors.USER;
  const propertyCount = currentUser._count?.properties ?? currentUser.properties?.length ?? 0;
  const enquiryCount = currentUser._count?.enquiries ?? 0;
  const visitCount = currentUser._count?.visits ?? 0;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto" role="dialog" aria-modal="true" aria-labelledby="user-details-title">
      {/* Blurred Backdrop */}
      <div 
        className="fixed inset-0 bg-[#0F172A]/60 backdrop-blur-xs transition-opacity duration-200" 
        onClick={handleClose}
      />

      {/* Modal Dialog Card */}
      <div className="relative bg-white border border-slate-200 rounded-3xl shadow-2xl max-w-2xl w-full my-auto text-xs overflow-hidden flex flex-col max-h-[92vh] z-10 animate-in fade-in zoom-in-95 duration-150">
        
        {/* Top Header Bar */}
        <div className="px-6 py-4.5 bg-gradient-to-r from-[#0F172A] to-[#1E293B] text-white flex items-center justify-between border-b border-slate-800 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#D4AF37]/20 border border-[#D4AF37]/40 grid place-items-center text-[#D4AF37] shadow-inner shrink-0">
              <User className="w-5 h-5 text-[#D4AF37]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 id="user-details-title" className="font-serif font-bold text-white text-base tracking-tight">
                  User Details
                </h3>
                {fetchingDetails && (
                  <span className="flex items-center gap-1 text-[10px] font-mono text-[#D4AF37] bg-white/10 px-2 py-0.5 rounded-full">
                    <RefreshCw className="w-2.5 h-2.5 animate-spin" /> Syncing
                  </span>
                )}
              </div>
              <p className="text-[11px] text-slate-300 font-medium truncate max-w-sm">
                {currentUser.name} • <span className="font-mono text-[#D4AF37]">{currentUser.customId || currentUser.id.substring(0, 8)}</span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {mode === "view" ? (
              <button
                type="button"
                onClick={() => setMode("edit")}
                className="px-3 py-1.5 rounded-xl bg-[#D4AF37] hover:bg-[#c59f2e] text-[#0F172A] font-bold text-xs flex items-center gap-1.5 shadow-sm transition cursor-pointer"
                title="Edit user details"
              >
                <Edit3 className="w-3.5 h-3.5" />
                <span>Edit Details</span>
              </button>
            ) : (
              <span className="px-3 py-1 rounded-xl bg-white/10 text-amber-300 font-semibold text-[11px] flex items-center gap-1 border border-amber-300/30">
                <Edit3 className="w-3 h-3" /> Editing Mode
              </span>
            )}

            <button
              type="button"
              onClick={handleClose}
              className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-slate-300 hover:text-white grid place-items-center transition cursor-pointer"
              aria-label="Close dialog"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Alerts Strip */}
        {successMsg && (
          <div className="bg-emerald-50 border-b border-emerald-200 px-6 py-2.5 text-emerald-800 text-xs flex items-center justify-between">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span className="font-medium">{successMsg}</span>
            </div>
            <button 
              type="button" 
              onClick={() => setSuccessMsg(null)}
              className="text-emerald-600 hover:text-emerald-800 text-xs font-bold"
            >
              Dismiss
            </button>
          </div>
        )}

        {errorMsg && (
          <div className="bg-red-50 border-b border-red-200 px-6 py-2.5 text-red-800 text-xs flex items-center justify-between">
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
        <div className="flex-1 overflow-y-auto p-6 space-y-5 custom-scrollbar text-slate-700">
          
          {/* VIEW MODE */}
          {mode === "view" ? (
            <div className="space-y-5">
              {/* Profile Card Banner */}
              <div className="p-4.5 bg-gradient-to-br from-slate-50 to-slate-100/70 border border-slate-200/90 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <div className="w-13 h-13 rounded-2xl bg-[#0F172A] text-[#D4AF37] font-serif text-lg font-bold grid place-items-center shadow-md border-2 border-[#D4AF37]/50 shrink-0">
                    {currentUser.name ? currentUser.name.charAt(0).toUpperCase() : "U"}
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h4 className="font-serif text-base font-bold text-slate-900">
                        {currentUser.name}
                      </h4>
                      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border uppercase tracking-wider ${currentRoleStyle.bg} ${currentRoleStyle.text} ${currentRoleStyle.border}`}>
                        {currentUser.role}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5 mt-1.5 text-slate-600 text-[11px]">
                      <span className="flex items-center gap-1">
                        <Mail className="w-3.5 h-3.5 text-slate-400" />
                        <span className="font-medium">{currentUser.email}</span>
                      </span>
                      {currentUser.phone && (
                        <span className="flex items-center gap-1 font-mono">
                          <Phone className="w-3.5 h-3.5 text-slate-400" />
                          <span>{currentUser.phone}</span>
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Status Badges */}
                <div className="flex flex-wrap sm:flex-col items-start sm:items-end gap-1.5 shrink-0">
                  {currentUser.isSuspended ? (
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold text-amber-700 bg-amber-50 px-2.5 py-1 rounded-lg border border-amber-200">
                      <UserX className="w-3 h-3 text-amber-600" /> Suspended
                    </span>
                  ) : currentUser.isApproved ? (
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200">
                      <ShieldCheck className="w-3 h-3 text-emerald-600" /> Approved
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold text-red-700 bg-red-50 px-2.5 py-1 rounded-lg border border-red-200">
                      <ShieldAlert className="w-3 h-3 text-red-600" /> Pending Approval
                    </span>
                  )}

                  {currentUser.isEmailVerified ? (
                    <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-600 bg-white px-2 py-0.5 rounded border border-emerald-200">
                      <Check className="w-2.5 h-2.5" /> Email Verified
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-slate-500 bg-white px-2 py-0.5 rounded border border-slate-200">
                      Unverified Email
                    </span>
                  )}
                </div>
              </div>

              {/* Account Credentials & Identifiers */}
              <div className="space-y-2">
                <h5 className="font-serif text-xs font-bold text-slate-900 uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                  <Hash className="w-3.5 h-3.5 text-[#D4AF37]" /> Account & System Identifiers
                </h5>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <div className="p-3 bg-white border border-slate-200 rounded-xl flex items-center justify-between">
                    <div>
                      <p className="text-[10px] text-slate-400 font-semibold uppercase">System Display ID</p>
                      <p className="font-mono font-bold text-slate-800 text-xs mt-0.5">
                        {currentUser.customId || "Generated automatically"}
                      </p>
                    </div>
                    {currentUser.customId && (
                      <button
                        type="button"
                        onClick={() => handleCopy(currentUser.customId!, "customId")}
                        className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition"
                        title="Copy System ID"
                      >
                        {copiedField === "customId" ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                      </button>
                    )}
                  </div>

                  <div className="p-3 bg-white border border-slate-200 rounded-xl flex items-center justify-between">
                    <div>
                      <p className="text-[10px] text-slate-400 font-semibold uppercase">Database UUID</p>
                      <p className="font-mono text-slate-600 text-[11px] mt-0.5 truncate max-w-[170px]" title={currentUser.id}>
                        {currentUser.id}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopy(currentUser.id, "id")}
                      className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition"
                      title="Copy Database UUID"
                    >
                      {copiedField === "id" ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                  </div>

                  <div className="p-3 bg-white border border-slate-200 rounded-xl">
                    <p className="text-[10px] text-slate-400 font-semibold uppercase">Joining Date</p>
                    <p className="font-medium text-slate-800 text-xs mt-0.5 flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-slate-400" /> {formattedJoinDate}
                    </p>
                  </div>

                  <div className="p-3 bg-white border border-slate-200 rounded-xl">
                    <p className="text-[10px] text-slate-400 font-semibold uppercase">Last Updated</p>
                    <p className="font-medium text-slate-800 text-xs mt-0.5 flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-slate-400" /> {formattedUpdateDate || formattedJoinDate}
                    </p>
                  </div>
                </div>
              </div>

              {/* Agent Profile Details (if Agent) */}
              {(currentUser.role === "AGENT" || currentUser.agentProfile) && (
                <div className="space-y-2 pt-1 border-t border-slate-100">
                  <div className="flex items-center justify-between">
                    <h5 className="font-serif text-xs font-bold text-slate-900 uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                      <Award className="w-3.5 h-3.5 text-amber-500" /> Professional Agent Profile
                    </h5>
                    {currentUser.agentProfile?.isFeatured && (
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                        <Star className="w-3 h-3 fill-amber-400 text-amber-500" /> Featured Agent
                      </span>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    <div className="p-3 bg-white border border-slate-200 rounded-xl sm:col-span-2">
                      <p className="text-[10px] text-slate-400 font-semibold uppercase">Agency / Company Name</p>
                      <p className="font-semibold text-slate-800 text-xs mt-0.5">
                        {currentUser.agentProfile?.companyName || "Independent Real Estate Consultant"}
                      </p>
                    </div>

                    <div className="p-3 bg-white border border-slate-200 rounded-xl">
                      <p className="text-[10px] text-slate-400 font-semibold uppercase">Experience</p>
                      <p className="font-semibold text-slate-800 text-xs mt-0.5">
                        {currentUser.agentProfile?.experienceYears ? `${currentUser.agentProfile.experienceYears} Years` : "Not specified"}
                      </p>
                    </div>
                  </div>

                  {currentUser.agentProfile?.licenseNumber && (
                    <div className="p-3 bg-white border border-slate-200 rounded-xl">
                      <p className="text-[10px] text-slate-400 font-semibold uppercase">RERA / License Number</p>
                      <p className="font-mono text-slate-800 text-xs mt-0.5">
                        {currentUser.agentProfile.licenseNumber}
                      </p>
                    </div>
                  )}

                  {currentUser.agentProfile?.bio && (
                    <div className="p-3 bg-white border border-slate-200 rounded-xl">
                      <p className="text-[10px] text-slate-400 font-semibold uppercase">Professional Bio</p>
                      <p className="text-slate-700 text-xs mt-1 leading-relaxed">
                        {currentUser.agentProfile.bio}
                      </p>
                    </div>
                  )}
                </div>
              )}

              {/* Activity Summary & Listings */}
              <div className="space-y-2 pt-1 border-t border-slate-100">
                <h5 className="font-serif text-xs font-bold text-slate-900 uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                  <Building className="w-3.5 h-3.5 text-[#D4AF37]" /> Platform Activity & Listings
                </h5>

                <div className="grid grid-cols-3 gap-2.5">
                  <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-center">
                    <p className="font-serif text-lg font-bold text-slate-900">{propertyCount}</p>
                    <p className="text-[10px] font-semibold text-slate-500 uppercase mt-0.5">Properties Listed</p>
                  </div>
                  <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-center">
                    <p className="font-serif text-lg font-bold text-slate-900">{enquiryCount}</p>
                    <p className="text-[10px] font-semibold text-slate-500 uppercase mt-0.5">Inquiries Received</p>
                  </div>
                  <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-center">
                    <p className="font-serif text-lg font-bold text-slate-900">{visitCount}</p>
                    <p className="text-[10px] font-semibold text-slate-500 uppercase mt-0.5">Visits Scheduled</p>
                  </div>
                </div>

                {onOpenProperties && (
                  <div className="pt-1 flex justify-start">
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onOpenProperties(currentUser);
                      }}
                      className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs flex items-center gap-1.5 border border-slate-200 transition cursor-pointer"
                    >
                      <Building className="w-3.5 h-3.5 text-[#D4AF37]" />
                      <span>View Listings by this User ({propertyCount})</span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          ) : (
            /* EDIT MODE */
            <form id="edit-user-form" onSubmit={handleSaveChanges} className="space-y-4">
              
              {/* Note / Tip Banner */}
              <div className="bg-amber-50/70 border border-amber-200 rounded-2xl p-3 flex items-start gap-2.5 text-[11px] text-amber-900">
                <Sparkles className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold">Admin Data Synchronization</p>
                  <p className="text-amber-800/90 mt-0.5 leading-relaxed">
                    Changes saved here persist directly to the database and will immediately reflect across the user&apos;s logged-in dashboard and public listings.
                  </p>
                </div>
              </div>

              {/* Section 1: Basic Info */}
              <div className="space-y-3">
                <h5 className="font-serif text-xs font-bold text-slate-900 uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-[#D4AF37]" /> Basic Account Information
                </h5>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-slate-700 font-bold mb-1">
                      Full Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => {
                        setFormData({ ...formData, name: e.target.value });
                        if (fieldErrors.name) setFieldErrors({ ...fieldErrors, name: "" });
                      }}
                      placeholder="e.g. Vikram Singh"
                      className={`w-full bg-slate-50 border rounded-xl px-3 py-2 text-xs text-slate-900 focus:outline-none focus:border-[#D4AF37] font-medium transition ${
                        fieldErrors.name ? "border-red-400 bg-red-50/30" : "border-slate-200"
                      }`}
                      required
                    />
                    {fieldErrors.name && (
                      <p className="text-[10px] text-red-600 mt-1">{fieldErrors.name}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-slate-700 font-bold mb-1">
                      Registered Email <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => {
                        setFormData({ ...formData, email: e.target.value });
                        if (fieldErrors.email) setFieldErrors({ ...fieldErrors, email: "" });
                      }}
                      placeholder="e.g. user@rentahouse.in"
                      className={`w-full bg-slate-50 border rounded-xl px-3 py-2 text-xs text-slate-900 focus:outline-none focus:border-[#D4AF37] font-medium transition ${
                        fieldErrors.email ? "border-red-400 bg-red-50/30" : "border-slate-200"
                      }`}
                      required
                    />
                    {fieldErrors.email && (
                      <p className="text-[10px] text-red-600 mt-1">{fieldErrors.email}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-slate-700 font-bold mb-1">
                      Mobile Number
                    </label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => {
                        setFormData({ ...formData, phone: e.target.value });
                        if (fieldErrors.phone) setFieldErrors({ ...fieldErrors, phone: "" });
                      }}
                      placeholder="10-digit mobile number"
                      className={`w-full bg-slate-50 border rounded-xl px-3 py-2 text-xs text-slate-900 focus:outline-none focus:border-[#D4AF37] font-mono font-medium transition ${
                        fieldErrors.phone ? "border-red-400 bg-red-50/30" : "border-slate-200"
                      }`}
                    />
                    {fieldErrors.phone && (
                      <p className="text-[10px] text-red-600 mt-1">{fieldErrors.phone}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-slate-700 font-bold mb-1">
                      Assigned Role <span className="text-red-500">*</span>
                    </label>
                    <select
                      value={formData.role}
                      onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-900 focus:outline-none focus:border-[#D4AF37] font-semibold transition cursor-pointer"
                    >
                      <option value="USER">User (Seeker)</option>
                      <option value="OWNER">Owner</option>
                      <option value="AGENT">Agent</option>
                      <option value="ADMIN">Admin</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Section 2: Account Status & Permissions */}
              <div className="space-y-3 pt-2 border-t border-slate-100">
                <h5 className="font-serif text-xs font-bold text-slate-900 uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#D4AF37]" /> Permissions & Status Controls
                </h5>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-slate-700 font-bold mb-1">
                      Approval Status
                    </label>
                    <select
                      value={formData.isApproved ? "true" : "false"}
                      onChange={(e) => setFormData({ ...formData, isApproved: e.target.value === "true" })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-900 focus:outline-none focus:border-[#D4AF37] font-medium transition cursor-pointer"
                    >
                      <option value="true">Approved</option>
                      <option value="false">Pending Approval</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-slate-700 font-bold mb-1">
                      Account Suspension
                    </label>
                    <select
                      value={formData.isSuspended ? "true" : "false"}
                      onChange={(e) => setFormData({ ...formData, isSuspended: e.target.value === "true" })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-900 focus:outline-none focus:border-[#D4AF37] font-medium transition cursor-pointer"
                    >
                      <option value="false">Active (Normal)</option>
                      <option value="true">Suspended</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-slate-700 font-bold mb-1">
                      Email Verification
                    </label>
                    <select
                      value={formData.isEmailVerified ? "true" : "false"}
                      onChange={(e) => setFormData({ ...formData, isEmailVerified: e.target.value === "true" })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-900 focus:outline-none focus:border-[#D4AF37] font-medium transition cursor-pointer"
                    >
                      <option value="true">Verified</option>
                      <option value="false">Unverified</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Section 3: Agent Profile Fields (if Agent or has profile) */}
              {(formData.role === "AGENT" || currentUser.role === "AGENT") && (
                <div className="space-y-3 pt-2 border-t border-slate-100">
                  <h5 className="font-serif text-xs font-bold text-slate-900 uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                    <Award className="w-3.5 h-3.5 text-amber-500" /> Agent Professional Details
                  </h5>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-slate-700 font-bold mb-1">
                        Agency / Company Name
                      </label>
                      <input
                        type="text"
                        value={formData.companyName}
                        onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                        placeholder="e.g. Prime Realty Group"
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-900 focus:outline-none focus:border-[#D4AF37] font-medium transition"
                      />
                    </div>

                    <div>
                      <label className="block text-slate-700 font-bold mb-1">
                        Experience (Years)
                      </label>
                      <input
                        type="number"
                        min="0"
                        max="50"
                        value={formData.experienceYears}
                        onChange={(e) => setFormData({ ...formData, experienceYears: e.target.value })}
                        placeholder="e.g. 5"
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-900 focus:outline-none focus:border-[#D4AF37] font-medium transition"
                      />
                    </div>

                    <div>
                      <label className="block text-slate-700 font-bold mb-1">
                        RERA / License Number
                      </label>
                      <input
                        type="text"
                        value={formData.licenseNumber}
                        onChange={(e) => setFormData({ ...formData, licenseNumber: e.target.value })}
                        placeholder="e.g. PRM/KA/RERA/1251/..."
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-900 focus:outline-none focus:border-[#D4AF37] font-medium transition"
                      />
                    </div>

                    <div className="flex items-center gap-2 pt-5">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={formData.isAgentFeatured}
                          onChange={(e) => setFormData({ ...formData, isAgentFeatured: e.target.checked })}
                          className="w-4 h-4 rounded text-[#D4AF37] focus:ring-[#D4AF37] accent-[#D4AF37]"
                        />
                        <span className="font-bold text-slate-800 text-xs">Feature as Top Agent on Home Page</span>
                      </label>
                    </div>

                    <div className="sm:col-span-2">
                      <label className="block text-slate-700 font-bold mb-1">
                        Professional Bio / Summary
                      </label>
                      <textarea
                        rows={3}
                        value={formData.bio}
                        onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                        placeholder="Brief summary of professional experience, specialties, etc."
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-900 focus:outline-none focus:border-[#D4AF37] font-medium transition resize-none"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Section 4: Password Reset (Optional) */}
              <div className="space-y-3 pt-2 border-t border-slate-100">
                <h5 className="font-serif text-xs font-bold text-slate-900 uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                  <Lock className="w-3.5 h-3.5 text-slate-400" /> Security & Password Override (Optional)
                </h5>

                <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl">
                  <label className="block text-slate-700 font-bold mb-1">
                    Set New Password
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? "text" : "password"}
                      value={formData.newPassword}
                      onChange={(e) => {
                        setFormData({ ...formData, newPassword: e.target.value });
                        if (fieldErrors.newPassword) setFieldErrors({ ...fieldErrors, newPassword: "" });
                      }}
                      placeholder="Leave blank to retain current password"
                      className={`w-full bg-white border rounded-xl pl-3 pr-10 py-2 text-xs text-slate-900 focus:outline-none focus:border-[#D4AF37] font-medium transition ${
                        fieldErrors.newPassword ? "border-red-400" : "border-slate-200"
                      }`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer p-0.5"
                      title={showPassword ? "Hide password" : "Show password"}
                    >
                      {showPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                  {fieldErrors.newPassword && (
                    <p className="text-[10px] text-red-600 mt-1">{fieldErrors.newPassword}</p>
                  )}
                  <p className="text-[10px] text-slate-400 mt-1">
                    Leave blank to preserve existing password. Minimum 8 characters if resetting.
                  </p>
                </div>
              </div>
            </form>
          )}

        </div>

        {/* Modal Bottom Actions Bar */}
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3 shrink-0">
          <div className="text-[11px] text-slate-400 font-medium">
            {mode === "edit" && isDirty && (
              <span className="text-amber-600 font-semibold flex items-center gap-1">
                ● Unsaved modifications present
              </span>
            )}
          </div>

          <div className="flex items-center gap-2.5 w-full sm:w-auto justify-end">
            {mode === "view" ? (
              <>
                <button
                  type="button"
                  onClick={handleClose}
                  className="px-4 py-2 rounded-xl border border-slate-200 hover:bg-white text-slate-600 font-bold transition cursor-pointer"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => setMode("edit")}
                  className="px-4 py-2 rounded-xl bg-[#D4AF37] hover:bg-[#c59f2e] text-[#0F172A] font-bold transition flex items-center gap-1.5 shadow-sm cursor-pointer"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  <span>Edit Details</span>
                </button>
              </>
            ) : (
              <>
                <button
                  type="button"
                  onClick={handleCancelEdit}
                  disabled={saving}
                  className="px-4 py-2 rounded-xl border border-slate-200 hover:bg-white text-slate-600 font-bold transition cursor-pointer disabled:opacity-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  form="edit-user-form"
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
              </>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
