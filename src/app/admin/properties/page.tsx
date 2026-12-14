"use client";

import React, { useState, useEffect } from "react";
import { 
  LayoutGrid, Trash2, RotateCcw, Star, Plus, Archive, Search, 
  CheckCircle2, AlertCircle, Eye, Pencil, PauseCircle, PlayCircle,
  Clock, Check, X, Sparkles, Phone, UserCheck, ShieldCheck, FileText
} from "lucide-react";
import Link from "next/link";
import AdminPropertyEditModal from "@/components/admin/AdminPropertyEditModal";
import ServiceFilterBar from "@/components/common/ServiceFilterBar";
import { matchesServiceFilter, matchesCategoryFilter } from "@/lib/serviceFilter";
import { isDemoProperty } from "@/lib/dataMode";

interface Property {
  id: string;
  title: string;
  transactionType?: string;
  propertyType?: string | null;
  price: number;
  monthlyRent?: number | null;
  securityDeposit?: number | null;
  status: string;
  ownerId?: string | null;
  owner?: { customId: string | null; name?: string | null; role?: string | null; email?: string | null; phone?: string | null };
  city?: { name: string; state?: string };
  locality?: { name: string };
  isFeatured: boolean;
  rejectionReason?: string | null;
  changesRequestedNotes?: string | null;
  images: Array<{ url: string }>;
  category?: string | null;
  subcategory?: string | null;
  bhk?: number | null;
  customBhk?: number | null;
  ownerType?: string | null;
  contactNumber?: string | null;
  contactEmail?: string | null;
  isGuestSubmission?: boolean;
  guestName?: string | null;
  acres?: number | null;
  siteSize?: string | null;
  hotelRooms?: number | null;
  createdAt: string;
}

export default function AdminListedProperties() {
  const [activeProperties, setActiveProperties] = useState<Property[]>([]);
  const [pendingProperties, setPendingProperties] = useState<Property[]>([]);
  const [changesRequestedProperties, setChangesRequestedProperties] = useState<Property[]>([]);
  const [approvedProperties, setApprovedProperties] = useState<Property[]>([]);
  const [rejectedProperties, setRejectedProperties] = useState<Property[]>([]);
  const [suspendedProperties, setSuspendedProperties] = useState<Property[]>([]);
  const [archivedProperties, setArchivedProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [selectedService, setSelectedService] = useState("all");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [dataSourceFilter, setDataSourceFilter] = useState<"ALL" | "ACTUAL" | "DEMO">("ALL");
  const [platformMode, setPlatformMode] = useState<"DEMO" | "ACTUAL">("DEMO");
  const [activeTab, setActiveTab] = useState<"pending" | "active" | "changes" | "approved" | "suspended" | "rejected" | "archived">("pending");
  const [editingPropertyId, setEditingPropertyId] = useState<string | null>(null);
  const [toast, setToast] = useState<{ message: string; type: "success" | "error" } | null>(null);

  const showToast = (message: string, type: "success" | "error" = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 4000);
  };

  const fetchProperties = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/properties");
      if (res.ok) {
        const data = await res.json();
        setActiveProperties(data.active || []);
        setPendingProperties(data.pending || []);
        setChangesRequestedProperties(data.changesRequested || []);
        setApprovedProperties(data.approved || []);
        setRejectedProperties(data.rejected || []);
        setSuspendedProperties(data.suspended || []);
        setArchivedProperties(data.archived || []);

        // Default tab: if pending has items, show pending; otherwise active
        if ((data.pending || []).length > 0) {
          setActiveTab("pending");
        } else if ((data.active || []).length > 0) {
          setActiveTab("active");
        }
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProperties();
    fetch("/api/data-mode", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (d?.mode === "ACTUAL" || d?.mode === "DEMO") setPlatformMode(d.mode);
      })
      .catch(() => {});
  }, []);

  const handleApproveProperty = async (prop: Property) => {
    try {
      const res = await fetch("/api/admin/properties", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: prop.id, action: "approve" }),
      });
      if (res.ok) {
        setPendingProperties(prev => prev.filter(p => p.id !== prop.id));
        setApprovedProperties(prev => [{ ...prop, status: "APPROVED" }, ...prev]);
        showToast(`✓ Listing "${prop.title}" APPROVED successfully.`);
      } else {
        const d = await res.json().catch(() => ({}));
        showToast(d.error || "Failed to approve property", "error");
      }
    } catch (err) {
      showToast("Error approving property", "error");
    }
  };

  const handlePublishProperty = async (prop: Property) => {
    try {
      const res = await fetch("/api/admin/properties", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: prop.id, action: "publish" }),
      });
      if (res.ok) {
        setPendingProperties(prev => prev.filter(p => p.id !== prop.id));
        setApprovedProperties(prev => prev.filter(p => p.id !== prop.id));
        setActiveProperties(prev => [{ ...prop, status: "ACTIVE" }, ...prev]);
        showToast(`✓ Listing "${prop.title}" is now PUBLISHED and LIVE on the website.`);
      } else {
        const d = await res.json().catch(() => ({}));
        showToast(d.error || "Failed to publish property", "error");
      }
    } catch (err) {
      showToast("Error publishing property", "error");
    }
  };

  const handleRequestChanges = async (prop: Property) => {
    const notes = prompt(`Enter correction notes / changes requested for "${prop.title}":`);
    if (!notes || !notes.trim()) return;

    try {
      const res = await fetch("/api/admin/properties", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: prop.id, action: "requestChanges", notes: notes.trim() }),
      });
      if (res.ok) {
        setPendingProperties(prev => prev.filter(p => p.id !== prop.id));
        setChangesRequestedProperties(prev => [{ ...prop, status: "CHANGES_REQUESTED", changesRequestedNotes: notes.trim() }, ...prev]);
        showToast(`✓ Changes requested for "${prop.title}".`);
      } else {
        const d = await res.json().catch(() => ({}));
        showToast(d.error || "Failed to request changes", "error");
      }
    } catch (err) {
      showToast("Error requesting changes", "error");
    }
  };

  const handleRejectProperty = async (prop: Property) => {
    const reason = prompt(`Enter reason for rejecting "${prop.title}":`);
    if (!reason || !reason.trim()) return;

    try {
      const res = await fetch("/api/admin/properties", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: prop.id, action: "reject", reason: reason.trim() }),
      });
      if (res.ok) {
        setPendingProperties(prev => prev.filter(p => p.id !== prop.id));
        setApprovedProperties(prev => prev.filter(p => p.id !== prop.id));
        setRejectedProperties(prev => [{ ...prop, status: "REJECTED", rejectionReason: reason.trim() }, ...prev]);
        showToast(`Listing "${prop.title}" rejected.`);
      } else {
        const d = await res.json().catch(() => ({}));
        showToast(d.error || "Failed to reject property", "error");
      }
    } catch (err) {
      showToast("Error rejecting property", "error");
    }
  };

  const handleToggleFeatured = async (id: string) => {
    try {
      const res = await fetch("/api/admin/properties", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id,
          action: "toggleFeatured",
        }),
      });

      if (res.ok) {
        const updater = (props: Property[]) =>
          props.map(p => (p.id === id ? { ...p, isFeatured: !p.isFeatured } : p));
        setActiveProperties(updater);
        setSuspendedProperties(updater);
        setArchivedProperties(updater);
        showToast("Property featured status updated.");
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleToggleStatus = async (prop: Property, newStatus: "ACTIVE" | "SUSPENDED") => {
    try {
      const res = await fetch("/api/admin/properties", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: prop.id,
          action: "toggleStatus",
          status: newStatus,
        }),
      });

      if (res.ok) {
        if (newStatus === "SUSPENDED") {
          setActiveProperties(prev => prev.filter(p => p.id !== prop.id));
          setSuspendedProperties(prev => [{ ...prop, status: "SUSPENDED" }, ...prev]);
          showToast(`✓ Listing "${prop.title}" is now SUSPENDED and hidden from public search.`);
        } else {
          setSuspendedProperties(prev => prev.filter(p => p.id !== prop.id));
          setActiveProperties(prev => [{ ...prop, status: "ACTIVE" }, ...prev]);
          showToast(`✓ Listing "${prop.title}" is now ACTIVE and visible on the website.`);
        }
      } else {
        const data = await res.json().catch(() => ({}));
        showToast(data.error || "Failed to update status", "error");
      }
    } catch (err) {
      console.error(err);
      showToast("Error toggling property status", "error");
    }
  };

  const handleDeleteProperty = async (prop: Property) => {
    if (!confirm(`Are you sure you want to delete "${prop.title}"? It will be moved to Deleted / Archived list where you can restore it anytime.`)) {
      return;
    }

    try {
      const res = await fetch("/api/admin/properties", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: prop.id,
          action: "archive",
          reason: "Deleted by Administrator",
        }),
      });

      if (res.ok) {
        const deletedProp = { ...prop, status: "ARCHIVED" };
        setActiveProperties(prev => prev.filter(p => p.id !== prop.id));
        setSuspendedProperties(prev => prev.filter(p => p.id !== prop.id));
        setArchivedProperties(prev => [deletedProp, ...prev]);
        showToast(`✓ Property "${prop.title}" deleted and moved to archive.`);
      } else {
        showToast("Failed to delete property.", "error");
      }
    } catch (err) {
      console.error(err);
      showToast("Error deleting property.", "error");
    }
  };

  const handleRestoreProperty = async (prop: Property) => {
    try {
      const res = await fetch("/api/admin/properties", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: prop.id,
          action: "restore",
        }),
      });

      if (res.ok) {
        const restoredProp = { ...prop, status: "ACTIVE" };
        setArchivedProperties(prev => prev.filter(p => p.id !== prop.id));
        setActiveProperties(prev => [restoredProp, ...prev]);
        showToast(`✓ Property "${prop.title}" restored successfully.`);
      } else {
        showToast("Failed to restore property.", "error");
      }
    } catch (err) {
      console.error(err);
      showToast("Error restoring property.", "error");
    }
  };

  const handleHardDeleteProperty = async (prop: Property) => {
    if (!confirm(`PERMANENT DELETE WARNING: Are you sure you want to PERMANENTLY delete "${prop.title}"? This will delete the listing from the database forever!`)) {
      return;
    }

    try {
      const res = await fetch("/api/admin/properties", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: prop.id,
          action: "delete",
        }),
      });

      if (res.ok) {
        setArchivedProperties(prev => prev.filter(p => p.id !== prop.id));
        showToast(`✓ Property "${prop.title}" permanently deleted.`);
      } else {
        showToast("Failed to permanently delete property.", "error");
      }
    } catch (err) {
      console.error(err);
      showToast("Error deleting property.", "error");
    }
  };

  const filterProperty = (p: Property) => {
    const isDemo = isDemoProperty(p);
    if (dataSourceFilter === "DEMO" && !isDemo) return false;
    if (dataSourceFilter === "ACTUAL" && isDemo) return false;
    if (!matchesServiceFilter(p, selectedService)) return false;
    if (!matchesCategoryFilter(p, selectedCategory)) return false;
    const q = search.toLowerCase();
    return (
      p.title.toLowerCase().includes(q) ||
      (p.id || "").toLowerCase().includes(q) ||
      (p.city?.name || "").toLowerCase().includes(q) ||
      (p.locality?.name || "").toLowerCase().includes(q) ||
      (p.owner?.name || "").toLowerCase().includes(q) ||
      (p.guestName || "").toLowerCase().includes(q) ||
      (p.contactNumber || "").toLowerCase().includes(q) ||
      (p.category || "").toLowerCase().includes(q) ||
      (p.subcategory || "").toLowerCase().includes(q) ||
      (p.ownerType || "").toLowerCase().includes(q) ||
      (p.ownerId || "").toLowerCase().includes(q)
    );
  };

  const filteredPending = pendingProperties.filter(filterProperty);
  const filteredChanges = changesRequestedProperties.filter(filterProperty);
  const filteredApproved = approvedProperties.filter(filterProperty);
  const filteredRejected = rejectedProperties.filter(filterProperty);
  const filteredActive = activeProperties.filter(filterProperty);
  const filteredSuspended = suspendedProperties.filter(filterProperty);
  const filteredArchived = archivedProperties.filter(filterProperty);

  const formatIndianCurrency = (num?: number | null) => {
    if (!num) return "₹0";
    if (num >= 10000000) {
      return `₹${(num / 10000000).toFixed(2)} Cr`;
    } else if (num >= 100000) {
      return `₹${(num / 100000).toFixed(2)} Lakh`;
    } else {
      return `₹${num.toLocaleString("en-IN")}`;
    }
  };

  const formatPropertyPrice = (prop: Property) => {
    if (prop.transactionType === "RENT") {
      const rent = prop.monthlyRent || prop.price || 0;
      const basis = (prop as any).saleType ? ` (${(prop as any).saleType})` : "";
      return `₹${rent.toLocaleString("en-IN")}/mo${basis}`;
    }
    if (prop.transactionType === "LEASE") {
      return `Lease: ${formatIndianCurrency(prop.price)}`;
    }
    return formatIndianCurrency(prop.price);
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center gap-3 py-16 justify-center flex-1">
        <div className="w-8 h-8 border-3 border-[#D4AF37] border-t-transparent rounded-full animate-spin"></div>
        <p className="text-xs text-slate-500 font-mono">Loading listed properties...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6 text-left relative pb-8">

      {/* Toast Notice */}
      {toast && (
        <div className={`fixed top-5 right-5 z-50 flex items-center gap-2.5 px-4.5 py-3 rounded-2xl shadow-xl text-xs font-semibold text-white transition animate-in fade-in duration-200 ${
          toast.type === "success" ? "bg-[#0F172A] border border-[#D4AF37]/50" : "bg-red-900 border border-red-500"
        }`}>
          {toast.type === "success" ? <CheckCircle2 className="w-4 h-4 text-[#D4AF37]" /> : <AlertCircle className="w-4 h-4 text-red-400" />}
          <span>{toast.message}</span>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-xl sm:text-2xl text-[#0F172A] font-bold flex items-center gap-2">
            <LayoutGrid className="w-6 h-6 text-[#D4AF37]" /> Listed Properties
          </h2>
          <p className="text-xs text-slate-500 mt-1">Manage, verify, feature, or soft delete/restore active property listings worldwide.</p>
        </div>
        <Link
          href="/properties/add?from=admin"
          className="inline-flex items-center gap-1.5 bg-[#D4AF37] hover:bg-amber-500 text-[#0F172A] font-bold px-4 py-2 rounded-xl text-xs transition duration-150 shadow-sm shrink-0"
        >
          <Plus className="w-4 h-4" /> Add New Property
        </Link>
      </div>

      {/* Tab Controls & Search Bar */}
      <div className="flex flex-col xl:flex-row items-stretch xl:items-center justify-between gap-4 bg-white p-3.5 rounded-2xl border border-slate-200 shadow-xs">
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          {/* Pending Approval Tab */}
          <button
            onClick={() => setActiveTab("pending")}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition cursor-pointer flex items-center gap-2 ${
              activeTab === "pending"
                ? "bg-[#0F172A] text-white shadow-xs"
                : "bg-amber-50/70 text-amber-900 hover:bg-amber-100/70 border border-amber-200/80"
            }`}
          >
            <Clock className="w-3.5 h-3.5 text-amber-500 animate-spin-slow" />
            <span>Pending Approval</span>
            <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-mono font-bold ${
              activeTab === "pending" ? "bg-[#D4AF37] text-[#0F172A]" : "bg-amber-200 text-amber-900"
            }`}>
              {pendingProperties.length}
            </span>
          </button>

          {/* Active Listings Tab */}
          <button
            onClick={() => setActiveTab("active")}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition cursor-pointer flex items-center gap-2 ${
              activeTab === "active"
                ? "bg-[#0F172A] text-white shadow-xs"
                : "bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-200"
            }`}
          >
            <span>Active Listings</span>
            <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-mono font-bold ${
              activeTab === "active" ? "bg-[#D4AF37] text-[#0F172A]" : "bg-slate-200 text-slate-700"
            }`}>
              {activeProperties.length}
            </span>
          </button>

          {/* Approved Tab */}
          <button
            onClick={() => setActiveTab("approved")}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition cursor-pointer flex items-center gap-2 ${
              activeTab === "approved"
                ? "bg-[#0F172A] text-white shadow-xs"
                : "bg-emerald-50/70 text-emerald-800 hover:bg-emerald-100/70 border border-emerald-200"
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
            <span>Approved</span>
            <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-mono font-bold ${
              activeTab === "approved" ? "bg-[#D4AF37] text-[#0F172A]" : "bg-emerald-200 text-emerald-900"
            }`}>
              {approvedProperties.length}
            </span>
          </button>

          {/* Changes Requested Tab */}
          <button
            onClick={() => setActiveTab("changes")}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition cursor-pointer flex items-center gap-2 ${
              activeTab === "changes"
                ? "bg-[#0F172A] text-white shadow-xs"
                : "bg-blue-50/70 text-blue-800 hover:bg-blue-100/70 border border-blue-200"
            }`}
          >
            <AlertCircle className="w-3.5 h-3.5 text-blue-600" />
            <span>Changes Req.</span>
            <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-mono font-bold ${
              activeTab === "changes" ? "bg-[#D4AF37] text-[#0F172A]" : "bg-blue-200 text-blue-900"
            }`}>
              {changesRequestedProperties.length}
            </span>
          </button>

          {/* Rejected Tab */}
          <button
            onClick={() => setActiveTab("rejected")}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition cursor-pointer flex items-center gap-2 ${
              activeTab === "rejected"
                ? "bg-[#0F172A] text-white shadow-xs"
                : "bg-rose-50/70 text-rose-800 hover:bg-rose-100/70 border border-rose-200"
            }`}
          >
            <X className="w-3.5 h-3.5 text-rose-600" />
            <span>Rejected</span>
            <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-mono font-bold ${
              activeTab === "rejected" ? "bg-[#D4AF37] text-[#0F172A]" : "bg-rose-200 text-rose-900"
            }`}>
              {rejectedProperties.length}
            </span>
          </button>

          {/* Suspended Tab */}
          <button
            onClick={() => setActiveTab("suspended")}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition cursor-pointer flex items-center gap-2 ${
              activeTab === "suspended"
                ? "bg-[#0F172A] text-white shadow-xs"
                : "bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-200"
            }`}
          >
            <PauseCircle className="w-3.5 h-3.5 text-amber-500" />
            <span>Suspended</span>
            <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-mono font-bold ${
              activeTab === "suspended" ? "bg-[#D4AF37] text-[#0F172A]" : "bg-amber-100 text-amber-800"
            }`}>
              {suspendedProperties.length}
            </span>
          </button>

          {/* Deleted / Archived Tab */}
          <button
            onClick={() => setActiveTab("archived")}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition cursor-pointer flex items-center gap-2 ${
              activeTab === "archived"
                ? "bg-[#0F172A] text-white shadow-xs"
                : "bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-200"
            }`}
          >
            <Archive className="w-3.5 h-3.5 text-slate-400" />
            <span>Archived</span>
            <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-mono font-bold ${
              activeTab === "archived" ? "bg-[#D4AF37] text-[#0F172A]" : "bg-slate-200 text-slate-700"
            }`}>
              {archivedProperties.length}
            </span>
          </button>
        </div>

        {/* Instant Search Bar */}
        <div className="relative max-w-sm w-full">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search by ID, name, location, submitter..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-2 text-xs focus:outline-none focus:border-[#D4AF37] text-[#0F172A] transition font-medium"
          />
        </div>
      </div>

      {/* RE-Service & Category Filter Bar */}
      <ServiceFilterBar
        selectedService={selectedService}
        onSelectService={setSelectedService}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
        showCategoryFilter={true}
      />

      {/* Demo vs Actual Data Separation Bar */}
      <div className="bg-white border border-slate-200 rounded-2xl p-3.5 flex flex-col md:flex-row items-start md:items-center justify-between gap-3 shadow-xs">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-500 mr-1">
            Data Separation:
          </span>
          {[
            { id: "ALL", label: "All Properties" },
            { id: "ACTUAL", label: "Actual Updated Data" },
            { id: "DEMO", label: "Demo Data" },
          ].map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setDataSourceFilter(opt.id as any)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                dataSourceFilter === opt.id
                  ? "bg-[#0F172A] text-white shadow-xs"
                  : "bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-200"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        <Link
          href="/admin/data-mode"
          className="text-[11px] font-bold px-3 py-1.5 rounded-xl bg-amber-50 text-amber-800 border border-amber-200 hover:bg-amber-100 transition shrink-0"
        >
          Mode: {platformMode === "DEMO" ? "Demo Active (Actual Saved/Disabled)" : "Actual Active (Demo Disabled)"} &rarr;
        </Link>
      </div>

      {/* 0. PENDING APPROVAL TABLE */}
      {activeTab === "pending" && (
        filteredPending.length === 0 ? (
          <div className="border border-slate-200 rounded-2xl p-12 text-center bg-white shadow-xs">
            <CheckCircle2 className="w-10 h-10 text-emerald-500 mx-auto mb-3" />
            <p className="text-xs font-bold text-slate-700 mb-1">All Caught Up!</p>
            <p className="text-xs text-slate-400 font-mono">No pending property submissions awaiting administrative review.</p>
          </div>
        ) : (
          <div className="border border-slate-200 rounded-2xl overflow-hidden bg-white shadow-xs">
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left">
                <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 font-bold">
                  <tr>
                    <th className="px-5 py-4">Image / ID</th>
                    <th className="px-5 py-4">Property & Category</th>
                    <th className="px-5 py-4">Submitter & Contact</th>
                    <th className="px-5 py-4">Price & Location</th>
                    <th className="px-5 py-4 text-center">Status</th>
                    <th className="px-5 py-4 text-right">Review Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredPending.map((prop) => {
                    const coverUrl = prop.images && prop.images.length > 0
                      ? prop.images[0].url
                      : "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=400&q=80";

                    const locationStr = prop.locality?.name 
                      ? `${prop.locality.name}, ${prop.city?.name || "India"}` 
                      : (prop.city?.name || "India");

                    return (
                      <tr key={prop.id} className="hover:bg-amber-50/20 transition-colors border-b border-slate-100">
                        <td className="px-5 py-4">
                          <div className="flex flex-col gap-1.5">
                            <img src={coverUrl} alt={prop.title} className="w-16 h-12 object-cover rounded-xl border border-slate-200 shadow-2xs" />
                            <span className="text-[10px] font-mono text-slate-400 truncate max-w-[70px]">{prop.id.slice(0, 8)}...</span>
                          </div>
                        </td>
                        <td className="px-5 py-4 max-w-xs">
                          <div className="font-bold text-[#0F172A] text-sm hover:text-[#D4AF37] transition">
                            {prop.title}
                          </div>
                          <div className="flex flex-wrap items-center gap-1.5 mt-1.5">
                            {(prop as any).listedBy === "PG / Sharing" && (
                              <span className="text-[10px] font-bold px-2 py-0.5 rounded-md border bg-purple-50 text-purple-800 border-purple-300">
                                PG / Sharing
                              </span>
                            )}
                            {prop.transactionType && (
                              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md border ${
                                prop.transactionType === "RENT"
                                  ? "bg-emerald-50 text-emerald-800 border-emerald-300"
                                  : prop.transactionType === "LEASE"
                                  ? "bg-blue-50 text-blue-800 border-blue-300"
                                  : "bg-amber-50 text-amber-800 border-amber-300"
                              }`}>
                                {prop.transactionType}
                              </span>
                            )}
                            {prop.category && (
                              <span className="bg-slate-100 text-slate-800 text-[10px] font-bold px-2 py-0.5 rounded-md border border-slate-200">
                                {prop.category}
                              </span>
                            )}
                            {prop.subcategory && (
                              <span className="bg-amber-50 text-amber-900 text-[10px] font-semibold px-2 py-0.5 rounded-md border border-amber-200">
                                {prop.subcategory}
                              </span>
                            )}
                            {prop.bhk && (
                              <span className="bg-blue-50 text-blue-800 text-[10px] font-semibold px-1.5 py-0.5 rounded-md border border-blue-200">
                                {prop.bhk} BHK
                              </span>
                            )}
                            {prop.customBhk && (
                              <span className="bg-blue-50 text-blue-800 text-[10px] font-semibold px-1.5 py-0.5 rounded-md border border-blue-200">
                                {prop.customBhk} BHK
                              </span>
                            )}
                            {prop.acres && (
                              <span className="bg-emerald-50 text-emerald-800 text-[10px] font-semibold px-1.5 py-0.5 rounded-md border border-emerald-200">
                                {prop.acres} Acres
                              </span>
                            )}
                            {prop.siteSize && (
                              <span className="bg-purple-50 text-purple-800 text-[10px] font-semibold px-1.5 py-0.5 rounded-md border border-purple-200">
                                {prop.siteSize}
                              </span>
                            )}
                            {prop.hotelRooms && (
                              <span className="bg-rose-50 text-rose-800 text-[10px] font-semibold px-1.5 py-0.5 rounded-md border border-rose-200">
                                {prop.hotelRooms} Rooms
                              </span>
                            )}
                            {prop.ownerType && (
                              <span className="bg-slate-900 text-[#D4AF37] text-[10px] font-bold px-2 py-0.5 rounded-md">
                                {prop.ownerType}
                              </span>
                            )}
                          </div>
                        </td>
                        <td className="px-5 py-4">
                          <div className="space-y-1">
                            <div className="flex items-center gap-1.5 font-semibold text-slate-800">
                              {prop.isGuestSubmission ? (
                                <span className="bg-amber-100 text-amber-900 font-bold px-1.5 py-0.2 rounded text-[10px]">Guest</span>
                              ) : (
                                <UserCheck className="w-3.5 h-3.5 text-emerald-600" />
                              )}
                              <span>{prop.guestName || prop.owner?.name || "Anonymous Submitter"}</span>
                            </div>
                            {(prop.contactNumber || prop.owner?.phone) && (
                              <div className="flex items-center gap-1 text-[11px] text-slate-600 font-mono">
                                <Phone className="w-3 h-3 text-slate-400" />
                                <span>{prop.contactNumber || prop.owner?.phone}</span>
                              </div>
                            )}
                            {(prop.contactEmail || prop.owner?.email) && (
                              <div className="text-[11px] text-slate-400 truncate max-w-[150px]">
                                {prop.contactEmail || prop.owner?.email}
                              </div>
                            )}
                          </div>
                        </td>
                        <td className="px-5 py-4">
                          <div className="font-bold text-slate-900 text-sm">
                            {formatPropertyPrice(prop)}
                          </div>
                          {prop.transactionType === "RENT" && prop.securityDeposit ? (
                            <div className="text-[10px] text-slate-500 font-medium">
                              Dep: ₹{prop.securityDeposit.toLocaleString("en-IN")}
                            </div>
                          ) : null}
                          <div className="text-[11px] text-slate-500 font-medium mt-0.5">
                            {locationStr}
                          </div>
                          <div className="text-[10px] text-slate-400 mt-0.5">
                            Submitted: {new Date(prop.createdAt).toLocaleDateString()}
                          </div>
                        </td>
                        <td className="px-5 py-4 text-center">
                          <div className="inline-flex items-center gap-1.5 bg-amber-50 border border-amber-300 rounded-full px-2.5 py-1">
                            <Clock className="w-3 h-3 text-amber-600 animate-spin-slow" />
                            <span className="text-[10px] font-bold font-mono tracking-wide text-amber-800 uppercase">
                              Pending Review
                            </span>
                          </div>
                        </td>
                        <td className="px-5 py-4 text-right">
                          <div className="flex flex-col items-end gap-1.5">
                            <div className="flex items-center gap-1.5">
                              <button
                                onClick={() => handleApproveProperty(prop)}
                                className="px-2.5 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg transition cursor-pointer flex items-center gap-1 text-[11px] font-bold shadow-2xs"
                                title="Approve Listing"
                              >
                                <Check className="w-3.5 h-3.5" />
                                <span>Approve</span>
                              </button>

                              <button
                                onClick={() => handlePublishProperty(prop)}
                                className="px-2.5 py-1.5 bg-[#D4AF37] hover:bg-amber-500 text-[#0F172A] rounded-lg transition cursor-pointer flex items-center gap-1 text-[11px] font-bold shadow-2xs"
                                title="Publish Directly Live"
                              >
                                <Sparkles className="w-3.5 h-3.5" />
                                <span>Publish</span>
                              </button>
                            </div>

                            <div className="flex items-center gap-1.5">
                              <button
                                onClick={() => setEditingPropertyId(prop.id)}
                                className="px-2 py-1 border border-slate-200 hover:border-[#D4AF37] hover:bg-amber-50/60 text-slate-700 rounded-lg transition cursor-pointer flex items-center gap-1 text-[10px] font-semibold"
                                title="Edit Form Details & View Confidential Notes"
                              >
                                <Pencil className="w-3 h-3 text-[#D4AF37]" />
                                <span>Edit & Review</span>
                              </button>

                              <button
                                onClick={() => handleRequestChanges(prop)}
                                className="px-2 py-1 border border-blue-200 bg-blue-50/70 hover:bg-blue-100 text-blue-700 rounded-lg transition cursor-pointer flex items-center gap-1 text-[10px] font-semibold"
                                title="Request Revisions from Submitter"
                              >
                                <AlertCircle className="w-3 h-3 text-blue-600" />
                                <span>Changes</span>
                              </button>

                              <button
                                onClick={() => handleRejectProperty(prop)}
                                className="px-2 py-1 border border-rose-200 bg-rose-50/70 hover:bg-rose-100 text-rose-700 rounded-lg transition cursor-pointer flex items-center gap-1 text-[10px] font-semibold"
                                title="Reject Submission"
                              >
                                <X className="w-3 h-3 text-rose-600" />
                                <span>Reject</span>
                              </button>
                            </div>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )
      )}

      {/* 0.5 APPROVED (READY TO PUBLISH) TABLE */}
      {activeTab === "approved" && (
        filteredApproved.length === 0 ? (
          <div className="border border-slate-200 rounded-2xl p-12 text-center bg-white shadow-xs">
            <p className="text-xs text-slate-400 leading-relaxed font-mono">No approved properties waiting for publication.</p>
          </div>
        ) : (
          <div className="border border-slate-200 rounded-2xl overflow-hidden bg-white shadow-xs">
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left">
                <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 font-bold">
                  <tr>
                    <th className="px-5 py-4">Image / ID</th>
                    <th className="px-5 py-4">Property & Category</th>
                    <th className="px-5 py-4">Contact</th>
                    <th className="px-5 py-4">Price & Location</th>
                    <th className="px-5 py-4 text-center">Status</th>
                    <th className="px-5 py-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredApproved.map((prop) => {
                    const coverUrl = prop.images && prop.images.length > 0
                      ? prop.images[0].url
                      : "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=400&q=80";

                    const locationStr = prop.locality?.name 
                      ? `${prop.locality.name}, ${prop.city?.name || "India"}` 
                      : (prop.city?.name || "India");

                    return (
                      <tr key={prop.id} className="hover:bg-emerald-50/20 transition-colors border-b border-slate-100">
                        <td className="px-5 py-4">
                          <img src={coverUrl} alt={prop.title} className="w-14 h-11 object-cover rounded-xl border border-slate-200 shadow-2xs" />
                        </td>
                        <td className="px-5 py-4 max-w-xs">
                          <div className="font-bold text-[#0F172A] text-sm">{prop.title}</div>
                          <div className="flex flex-wrap gap-1 mt-1">
                            {prop.category && <span className="bg-slate-100 text-slate-800 text-[10px] font-bold px-1.5 py-0.5 rounded">{prop.category}</span>}
                            {prop.subcategory && <span className="bg-amber-50 text-amber-900 text-[10px] font-semibold px-1.5 py-0.5 rounded">{prop.subcategory}</span>}
                          </div>
                        </td>
                        <td className="px-5 py-4 text-slate-600">
                          <div>{prop.guestName || prop.owner?.name || "N/A"}</div>
                          <div className="text-[11px] font-mono text-slate-500">{prop.contactNumber || prop.owner?.phone}</div>
                        </td>
                        <td className="px-5 py-4">
                          <div className="font-bold text-slate-900">{formatPropertyPrice(prop)}</div>
                          <div className="text-[11px] text-slate-500">{locationStr}</div>
                        </td>
                        <td className="px-5 py-4 text-center">
                          <div className="inline-flex items-center gap-1.5 bg-emerald-50 border border-emerald-300 rounded-full px-2.5 py-1">
                            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                            <span className="text-[10px] font-bold font-mono tracking-wide text-emerald-800 uppercase">
                              Approved
                            </span>
                          </div>
                        </td>
                        <td className="px-5 py-4 text-right">
                          <div className="flex items-center justify-end gap-2">
                            <button
                              onClick={() => handlePublishProperty(prop)}
                              className="px-3 py-1.5 bg-[#D4AF37] hover:bg-amber-500 text-[#0F172A] rounded-xl transition cursor-pointer flex items-center gap-1.5 text-xs font-bold shadow-2xs"
                            >
                              <Sparkles className="w-3.5 h-3.5" />
                              <span>Publish Live</span>
                            </button>
                            <button
                              onClick={() => setEditingPropertyId(prop.id)}
                              className="px-2.5 py-1.5 border border-slate-200 hover:border-[#D4AF37] hover:bg-amber-50 text-slate-700 rounded-xl transition cursor-pointer flex items-center gap-1 text-xs font-semibold"
                            >
                              <Pencil className="w-3.5 h-3.5 text-[#D4AF37]" />
                              <span>Edit</span>
                            </button>
                            <button
                              onClick={() => handleRejectProperty(prop)}
                              className="p-1.5 border border-rose-200 text-rose-600 hover:bg-rose-50 rounded-xl transition cursor-pointer"
                              title="Reject"
                            >
                              <X className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )
      )}

      {/* 0.6 CHANGES REQUESTED TABLE */}
      {activeTab === "changes" && (
        filteredChanges.length === 0 ? (
          <div className="border border-slate-200 rounded-2xl p-12 text-center bg-white shadow-xs">
            <p className="text-xs text-slate-400 leading-relaxed font-mono">No properties currently have revision requests pending.</p>
          </div>
        ) : (
          <div className="border border-slate-200 rounded-2xl overflow-hidden bg-white shadow-xs">
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left">
                <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 font-bold">
                  <tr>
                    <th className="px-5 py-4">Image / ID</th>
                    <th className="px-5 py-4">Property & Category</th>
                    <th className="px-5 py-4">Requested Corrections</th>
                    <th className="px-5 py-4">Contact</th>
                    <th className="px-5 py-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredChanges.map((prop) => {
                    const coverUrl = prop.images && prop.images.length > 0
                      ? prop.images[0].url
                      : "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=400&q=80";

                    return (
                      <tr key={prop.id} className="hover:bg-blue-50/20 transition-colors border-b border-slate-100">
                        <td className="px-5 py-4">
                          <img src={coverUrl} alt={prop.title} className="w-14 h-11 object-cover rounded-xl border border-slate-200 shadow-2xs" />
                        </td>
                        <td className="px-5 py-4 max-w-xs">
                          <div className="font-bold text-[#0F172A] text-sm">{prop.title}</div>
                          <div className="text-[11px] text-slate-500">{prop.category} &bull; {prop.subcategory}</div>
                        </td>
                        <td className="px-5 py-4 max-w-md">
                          <div className="bg-blue-50 border border-blue-200 rounded-xl p-2.5 text-blue-900 text-xs">
                            <span className="font-bold block text-[10px] text-blue-700 uppercase mb-0.5">Admin Note:</span>
                            {prop.changesRequestedNotes || "No specific note recorded."}
                          </div>
                        </td>
                        <td className="px-5 py-4 text-slate-600">
                          <div>{prop.guestName || prop.owner?.name || "N/A"}</div>
                          <div className="text-[11px] font-mono text-slate-500">{prop.contactNumber || prop.owner?.phone}</div>
                        </td>
                        <td className="px-5 py-4 text-right">
                          <div className="flex items-center justify-end gap-1.5">
                            <button
                              onClick={() => handleApproveProperty(prop)}
                              className="px-2.5 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-bold"
                            >
                              Approve
                            </button>
                            <button
                              onClick={() => setEditingPropertyId(prop.id)}
                              className="px-2.5 py-1.5 border border-slate-200 hover:border-[#D4AF37] text-slate-700 rounded-lg text-xs font-semibold"
                            >
                              Edit
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )
      )}

      {/* 0.7 REJECTED TABLE */}
      {activeTab === "rejected" && (
        filteredRejected.length === 0 ? (
          <div className="border border-slate-200 rounded-2xl p-12 text-center bg-white shadow-xs">
            <p className="text-xs text-slate-400 leading-relaxed font-mono">No rejected property submissions.</p>
          </div>
        ) : (
          <div className="border border-slate-200 rounded-2xl overflow-hidden bg-white shadow-xs">
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left">
                <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 font-bold">
                  <tr>
                    <th className="px-5 py-4">Image / ID</th>
                    <th className="px-5 py-4">Property</th>
                    <th className="px-5 py-4">Rejection Reason</th>
                    <th className="px-5 py-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredRejected.map((prop) => {
                    const coverUrl = prop.images && prop.images.length > 0
                      ? prop.images[0].url
                      : "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=400&q=80";

                    return (
                      <tr key={prop.id} className="hover:bg-rose-50/20 transition-colors border-b border-slate-100">
                        <td className="px-5 py-4">
                          <img src={coverUrl} alt={prop.title} className="w-14 h-11 object-cover rounded-xl border border-slate-200 shadow-2xs grayscale opacity-80" />
                        </td>
                        <td className="px-5 py-4 max-w-xs">
                          <div className="font-bold text-[#0F172A] text-sm">{prop.title}</div>
                          <div className="text-[11px] text-slate-500">{prop.city?.name} &bull; {formatIndianCurrency(prop.price)}</div>
                        </td>
                        <td className="px-5 py-4 max-w-md">
                          <div className="bg-rose-50 border border-rose-200 rounded-xl p-2.5 text-rose-900 text-xs">
                            <span className="font-bold block text-[10px] text-rose-700 uppercase mb-0.5">Reason for Rejection:</span>
                            {prop.rejectionReason || "No explanation entered."}
                          </div>
                        </td>
                        <td className="px-5 py-4 text-right">
                          <div className="flex items-center justify-end gap-1.5">
                            <button
                              onClick={() => handleApproveProperty(prop)}
                              className="px-2.5 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-bold"
                            >
                              Reconsider & Approve
                            </button>
                            <button
                              onClick={() => handleHardDeleteProperty(prop)}
                              className="p-1.5 border border-rose-200 text-rose-600 hover:bg-rose-50 rounded-lg"
                              title="Delete Permanently"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )
      )}

      {/* 1. ACTIVE LISTINGS TABLE (Exact ILMIKA Style) */}
      {activeTab === "active" && (
        filteredActive.length === 0 ? (
          <div className="border border-slate-200 rounded-2xl p-12 text-center bg-white shadow-xs">
            <p className="text-xs text-slate-400 leading-relaxed font-mono">No active listed properties match your filter criteria.</p>
          </div>
        ) : (
          <div className="border border-slate-200 rounded-2xl overflow-hidden bg-white shadow-xs">
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left">
                <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 font-bold">
                  <tr>
                    <th className="px-6 py-4">Image</th>
                    <th className="px-6 py-4">Property Name</th>
                    <th className="px-6 py-4">Location</th>
                    <th className="px-6 py-4 text-center">Status</th>
                    <th className="px-6 py-4 text-center">Featured</th>
                    <th className="px-6 py-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredActive.map((prop) => {
                    const coverUrl = prop.images && prop.images.length > 0
                      ? prop.images[0].url
                      : "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=400&q=80";

                    const locationStr = prop.locality?.name 
                      ? `${prop.locality.name}, ${prop.city?.name || "India"}` 
                      : (prop.city?.name || "India");

                    return (
                      <tr key={prop.id} className="hover:bg-slate-50/80 transition-colors border-b border-slate-100">
                        <td className="px-6 py-4">
                          <img src={coverUrl} alt={prop.title} className="w-12 h-10 object-cover rounded-xl border border-slate-200 shadow-2xs" />
                        </td>
                        <td className="px-6 py-4 font-bold text-[#0F172A] max-w-xs truncate">
                          <Link href={`/properties/${prop.id}`} className="hover:underline hover:text-[#D4AF37]">
                            {prop.title}
                          </Link>
                        </td>
                        <td className="px-6 py-4 text-slate-500 font-medium">
                          {locationStr}
                        </td>
                        <td className="px-6 py-4 text-center">
                          <div className="inline-flex items-center gap-1.5 bg-emerald-50 border border-emerald-200 rounded-full px-2.5 py-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                            <span className="text-[10px] font-bold font-mono tracking-wide text-emerald-700 uppercase">
                              Active
                            </span>
                            <button
                              onClick={() => handleToggleStatus(prop, "SUSPENDED")}
                              title="Suspend listing (hide from public search)"
                              className="ml-1 text-slate-400 hover:text-amber-600 transition cursor-pointer"
                            >
                              <PauseCircle className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-center">
                          <button
                            onClick={() => handleToggleFeatured(prop.id)}
                            title={prop.isFeatured ? "Unfeature Property" : "Feature Property"}
                            className={`p-1.5 rounded-xl transition cursor-pointer ${
                              prop.isFeatured 
                                ? "text-amber-500 hover:text-amber-600 bg-amber-500/10" 
                                : "text-slate-300 hover:text-slate-500 hover:bg-slate-100"
                            }`}
                          >
                            <Star className="w-4 h-4 fill-current" />
                          </button>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <div className="flex items-center justify-end gap-2.5">
                            <button
                              onClick={() => setEditingPropertyId(prop.id)}
                              className="px-2.5 py-1.5 border border-slate-200 hover:border-[#D4AF37] hover:bg-amber-50/60 text-slate-700 hover:text-[#0F172A] rounded-xl transition cursor-pointer flex items-center gap-1.5 text-[11px] font-bold"
                              title="Edit Property Details"
                            >
                              <Pencil className="w-3.5 h-3.5 text-[#D4AF37]" />
                              <span>Edit</span>
                            </button>

                            <Link
                              href={`/properties/${prop.id}`}
                              target="_blank"
                              className="text-xs font-bold text-[#D4AF37] hover:underline flex items-center gap-1"
                            >
                              <span>View Page</span>
                              <Eye className="w-3.5 h-3.5" />
                            </Link>

                            <button
                              onClick={() => handleDeleteProperty(prop)}
                              className="p-1.5 border border-red-200 hover:bg-red-50 text-red-600 rounded-xl transition cursor-pointer flex items-center gap-1 text-[11px] font-bold"
                              title="Delete Property"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                              <span>Delete</span>
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )
      )}

      {/* 2. SUSPENDED LISTINGS TABLE */}
      {activeTab === "suspended" && (
        filteredSuspended.length === 0 ? (
          <div className="border border-slate-200 rounded-2xl p-12 text-center bg-white shadow-xs">
            <p className="text-xs text-slate-400 leading-relaxed font-mono">No suspended property listings found.</p>
          </div>
        ) : (
          <div className="border border-slate-200 rounded-2xl overflow-hidden bg-white shadow-xs">
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left">
                <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 font-bold">
                  <tr>
                    <th className="px-6 py-4">Image</th>
                    <th className="px-6 py-4">Property Name</th>
                    <th className="px-6 py-4">Location</th>
                    <th className="px-6 py-4 text-center">Status</th>
                    <th className="px-6 py-4 text-center">Featured</th>
                    <th className="px-6 py-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredSuspended.map((prop) => {
                    const coverUrl = prop.images && prop.images.length > 0
                      ? prop.images[0].url
                      : "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=400&q=80";

                    const locationStr = prop.locality?.name 
                      ? `${prop.locality.name}, ${prop.city?.name || "India"}` 
                      : (prop.city?.name || "India");

                    return (
                      <tr key={prop.id} className="hover:bg-amber-50/20 transition-colors border-b border-slate-100">
                        <td className="px-6 py-4">
                          <img src={coverUrl} alt={prop.title} className="w-12 h-10 object-cover rounded-xl border border-slate-200 shadow-2xs opacity-90" />
                        </td>
                        <td className="px-6 py-4 font-bold text-[#0F172A] max-w-xs truncate">
                          <Link href={`/properties/${prop.id}`} className="hover:underline hover:text-[#D4AF37]">
                            {prop.title}
                          </Link>
                        </td>
                        <td className="px-6 py-4 text-slate-500 font-medium">
                          {locationStr}
                        </td>
                        <td className="px-6 py-4 text-center">
                          <div className="inline-flex items-center gap-1.5 bg-amber-50 border border-amber-200 rounded-full px-2.5 py-1">
                            <PauseCircle className="w-3.5 h-3.5 text-amber-600" />
                            <span className="text-[10px] font-bold font-mono tracking-wide text-amber-800 uppercase">
                              Suspended
                            </span>
                            <button
                              onClick={() => handleToggleStatus(prop, "ACTIVE")}
                              title="Reactivate listing (make visible on website)"
                              className="ml-1 text-slate-400 hover:text-emerald-600 transition cursor-pointer"
                            >
                              <PlayCircle className="w-3.5 h-3.5 text-emerald-600" />
                            </button>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-center">
                          <button
                            onClick={() => handleToggleFeatured(prop.id)}
                            title={prop.isFeatured ? "Unfeature Property" : "Feature Property"}
                            className={`p-1.5 rounded-xl transition cursor-pointer ${
                              prop.isFeatured 
                                ? "text-amber-500 hover:text-amber-600 bg-amber-500/10" 
                                : "text-slate-300 hover:text-slate-500 hover:bg-slate-100"
                            }`}
                          >
                            <Star className="w-4 h-4 fill-current" />
                          </button>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <div className="flex items-center justify-end gap-2.5">
                            <button
                              onClick={() => handleToggleStatus(prop, "ACTIVE")}
                              className="px-2.5 py-1.5 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-700 font-bold rounded-xl transition cursor-pointer flex items-center gap-1.5 text-[11px]"
                              title="Reactivate Listing"
                            >
                              <PlayCircle className="w-3.5 h-3.5" />
                              <span>Activate</span>
                            </button>

                            <button
                              onClick={() => setEditingPropertyId(prop.id)}
                              className="px-2.5 py-1.5 border border-slate-200 hover:border-[#D4AF37] hover:bg-amber-50/60 text-slate-700 hover:text-[#0F172A] rounded-xl transition cursor-pointer flex items-center gap-1.5 text-[11px] font-bold"
                              title="Edit Property Details"
                            >
                              <Pencil className="w-3.5 h-3.5 text-[#D4AF37]" />
                              <span>Edit</span>
                            </button>

                            <Link
                              href={`/properties/${prop.id}`}
                              target="_blank"
                              className="text-xs font-bold text-[#D4AF37] hover:underline flex items-center gap-1"
                            >
                              <span>View Page</span>
                              <Eye className="w-3.5 h-3.5" />
                            </Link>

                            <button
                              onClick={() => handleDeleteProperty(prop)}
                              className="p-1.5 border border-red-200 hover:bg-red-50 text-red-600 rounded-xl transition cursor-pointer flex items-center gap-1 text-[11px] font-bold"
                              title="Delete Property"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                              <span>Delete</span>
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )
      )}

      {/* 3. DELETED / ARCHIVED LISTINGS TABLE (Exact ILMIKA Style) */}
      {activeTab === "archived" && (
        filteredArchived.length === 0 ? (
          <div className="border border-slate-200 rounded-2xl p-12 text-center bg-white shadow-xs">
            <p className="text-xs text-slate-400 leading-relaxed font-mono">No deleted/archived properties found.</p>
          </div>
        ) : (
          <div className="border border-slate-200 rounded-2xl overflow-hidden bg-white shadow-xs">
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left">
                <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 font-bold">
                  <tr>
                    <th className="px-6 py-4">Image</th>
                    <th className="px-6 py-4">Property Name</th>
                    <th className="px-6 py-4">Location</th>
                    <th className="px-6 py-4 text-center">Status</th>
                    <th className="px-6 py-4 text-right">Restore Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredArchived.map((prop) => {
                    const coverUrl = prop.images && prop.images.length > 0
                      ? prop.images[0].url
                      : "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=400&q=80";

                    const locationStr = prop.locality?.name 
                      ? `${prop.locality.name}, ${prop.city?.name || "India"}` 
                      : (prop.city?.name || "India");

                    return (
                      <tr key={prop.id} className="bg-slate-50/50 hover:bg-slate-100/60 transition-colors border-b border-slate-100">
                        <td className="px-6 py-4">
                          <img src={coverUrl} alt={prop.title} className="w-12 h-10 object-cover rounded-xl border border-slate-200 grayscale opacity-80" />
                        </td>
                        <td className="px-6 py-4 font-semibold text-slate-700 max-w-xs truncate">
                          {prop.title}
                        </td>
                        <td className="px-6 py-4 text-slate-500">
                          {locationStr}
                        </td>
                        <td className="px-6 py-4 text-center">
                          <span className="px-2.5 py-1 rounded-full text-[10px] font-bold font-mono tracking-wide bg-red-50 border border-red-200 text-red-700 uppercase">
                            DELETED / ARCHIVED
                          </span>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <div className="flex items-center justify-end gap-2">
                            <button
                              onClick={() => handleHardDeleteProperty(prop)}
                              className="border border-red-200 hover:bg-red-50 text-red-600 font-bold px-3 py-1.5 rounded-xl transition text-xs inline-flex items-center gap-1.5 cursor-pointer"
                              title="Permanently Delete Property"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                              <span>Delete Permanently</span>
                            </button>
                            <button
                              onClick={() => handleRestoreProperty(prop)}
                              className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-3 py-1.5 rounded-xl transition text-xs inline-flex items-center gap-1.5 shadow-2xs cursor-pointer"
                            >
                              <RotateCcw className="w-3.5 h-3.5" />
                              <span>Restore Property</span>
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )
      )}

      {/* Edit Property Modal */}
      {editingPropertyId && (
        <AdminPropertyEditModal
          propertyId={editingPropertyId}
          onClose={() => setEditingPropertyId(null)}
          onSaved={(updatedProperty: any) => {
            fetchProperties();
            showToast(`✓ Listing "${updatedProperty.title}" successfully updated and synchronized.`);
          }}
        />
      )}

    </div>
  );
}
