"use client";

import React, { useState, useEffect } from "react";
import { 
  Search, RefreshCw, Check, AlertCircle, Sparkles, Mail, Phone, MessageSquare, 
  Trash2, Edit3, MapPin, Building, ChevronRight, Send, ExternalLink,
  Target, Layers, Filter, CheckCircle2, Clock, UserCheck, ThumbsUp, ThumbsDown, Award, Eye, X
} from "lucide-react";

interface UserPermissions {
  isSuperAdmin: boolean;
  canView: boolean;
  canCreate: boolean;
  canEdit: boolean;
  canUpdate: boolean;
  canDelete: boolean;
  canPublish: boolean;
  canRespondEmail: boolean;
}

interface RequirementItem {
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
  specifications?: any;
  contactNumber: string;
  email?: string | null;
  userName?: string | null;
  isGuest: boolean;
  status: "NEW" | "UNDER_REVIEW" | "MATCHED" | "CONTACTED" | "CLOSED";
  adminNotes?: string | null;
  createdAt: string;
  assignedAdmin?: { id: string; name: string; email: string } | null;
}

interface RequirementMatchItem {
  slNo: number;
  id: string;
  requirementId: string;
  propertyId: string;
  matchedFields: string[];
  matchReason: string;
  actionStatus: "ACCEPTED" | "UPDATED_USER" | "WAITING_FOR_RESPONSE" | "USER_LIKED" | "USER_REJECTED" | "DEAL_DONE";
  actionNotes?: string | null;
  notifiedAdmin: boolean;
  createdAt: string;
  updatedAt: string;
  buyerRequirementLink: string;
  sellerPropertyLink: string;
  publicPropertyLink: string;
  requirement: {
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
    acres?: number | null;
    rooms?: number | null;
    contactNumber: string;
    email?: string | null;
    userName?: string | null;
    status: string;
    budgetMin?: number | null;
    budgetMax?: number | null;
    specifications?: any;
  };
  property: {
    id: string;
    title: string;
    category: string;
    subcategory: string;
    transactionType?: string;
    price: number;
    priceUnit?: string | null;
    perSqFtPrice?: number | null;
    monthlyRent?: number | null;
    securityDeposit?: number | null;
    status: string;
    fullAddress: string;
    contactNumber?: string | null;
    contactEmail?: string | null;
    guestName?: string | null;
    ownerType?: string | null;
    bhk?: number | null;
    customBhk?: number | null;
    siteSize?: string | null;
    facing?: string | null;
    acres?: number | null;
    city?: { name: string } | null;
    locality?: { name: string } | null;
    images?: { url: string }[];
    owner?: { name: string; phone?: string | null; email?: string | null } | null;
  };
}

const STATUS_COLORS: Record<string, string> = {
  NEW: "bg-blue-100 text-blue-800 border-blue-300",
  UNDER_REVIEW: "bg-amber-100 text-amber-800 border-amber-300",
  MATCHED: "bg-purple-100 text-purple-800 border-purple-300",
  CONTACTED: "bg-teal-100 text-teal-800 border-teal-300",
  CLOSED: "bg-slate-100 text-slate-800 border-slate-300",
};

// Exact user-specified Action Details statuses & color schemes
const ACTION_STATUS_CONFIG: Record<
  string, 
  { label: string; badge: string; icon: any }
> = {
  ACCEPTED: {
    label: "Accepted",
    badge: "bg-emerald-100 text-emerald-800 border-emerald-300 font-bold",
    icon: CheckCircle2,
  },
  UPDATED_USER: {
    label: "Updated User",
    badge: "bg-blue-100 text-blue-800 border-blue-300 font-bold",
    icon: UserCheck,
  },
  WAITING_FOR_RESPONSE: {
    label: "Waiting for Response",
    badge: "bg-amber-100 text-amber-800 border-amber-300 font-bold",
    icon: Clock,
  },
  USER_LIKED: {
    label: "User Liked",
    badge: "bg-purple-100 text-purple-800 border-purple-300 font-bold",
    icon: ThumbsUp,
  },
  USER_REJECTED: {
    label: "User Rejected",
    badge: "bg-rose-100 text-rose-800 border-rose-300 font-bold",
    icon: ThumbsDown,
  },
  DEAL_DONE: {
    label: "Deal Done",
    badge: "bg-gradient-to-r from-amber-200 to-yellow-300 text-yellow-950 border-amber-400 font-extrabold shadow-xs",
    icon: Award,
  },
};

export default function AdminRequirementsPage() {
  // Navigation Tabs
  const [activeTab, setActiveTab] = useState<"requirements" | "matches">("matches");

  const [loading, setLoading] = useState(true);
  const [requirements, setRequirements] = useState<RequirementItem[]>([]);
  const [permissions, setPermissions] = useState<UserPermissions | null>(null);
  
  // Requirements Filters
  const [serviceFilter, setServiceFilter] = useState("ALL");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [search, setSearch] = useState("");

  // Requirement Matches State ("Requirement Met" Table)
  const [matches, setMatches] = useState<RequirementMatchItem[]>([]);
  const [loadingMatches, setLoadingMatches] = useState(false);
  const [matchesSearch, setMatchesSearch] = useState("");
  const [actionStatusFilter, setActionStatusFilter] = useState("ALL");
  const [matchesServiceFilter, setMatchesServiceFilter] = useState("ALL");
  const [syncingAll, setSyncingAll] = useState(false);

  const [notification, setNotification] = useState<{ msg: string; isError?: boolean } | null>(null);

  // Modals state for Requirements
  const [notesModalItem, setNotesModalItem] = useState<RequirementItem | null>(null);
  const [notesText, setNotesText] = useState("");
  const [savingNotes, setSavingNotes] = useState(false);

  const [emailModalItem, setEmailModalItem] = useState<RequirementItem | null>(null);
  const [emailSubject, setEmailSubject] = useState("");
  const [emailMessage, setEmailMessage] = useState("");
  const [sendingEmail, setSendingEmail] = useState(false);

  // Modals state for Match Actions
  const [matchNotesModalItem, setMatchNotesModalItem] = useState<RequirementMatchItem | null>(null);
  const [matchNotesText, setMatchNotesText] = useState("");
  const [savingMatchNotes, setSavingMatchNotes] = useState(false);

  // Quick Inspection Modals
  const [previewRequirement, setPreviewRequirement] = useState<any | null>(null);
  const [previewProperty, setPreviewProperty] = useState<any | null>(null);

  const showToast = (msg: string, isError = false) => {
    setNotification({ msg, isError });
    setTimeout(() => setNotification(null), 5000);
  };

  // Fetch all Property Requirements
  const fetchRequirements = async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams({
        service: serviceFilter,
        status: statusFilter,
      });
      if (search.trim()) params.append("search", search.trim());

      const res = await fetch(`/api/admin/requirements?${params.toString()}`);
      if (res.ok) {
        const data = await res.json();
        setRequirements(data.requirements || []);
        setPermissions(data.userPermissions);
      } else {
        const data = await res.json();
        showToast(data.error || "Failed to load requirements", true);
      }
    } catch (err: any) {
      showToast(err.message, true);
    } finally {
      setLoading(false);
    }
  };

  // Fetch Requirement Matches ("Requirement Met" Table)
  const fetchMatches = async () => {
    try {
      setLoadingMatches(true);
      const params = new URLSearchParams();
      if (actionStatusFilter !== "ALL") params.append("actionStatus", actionStatusFilter);
      if (matchesServiceFilter !== "ALL") params.append("service", matchesServiceFilter);
      if (matchesSearch.trim()) params.append("search", matchesSearch.trim());

      const res = await fetch(`/api/admin/requirements/matches?${params.toString()}`);
      if (res.ok) {
        const data = await res.json();
        setMatches(data.matches || []);
      } else {
        const data = await res.json();
        showToast(data.error || "Failed to load requirement matches", true);
      }
    } catch (err: any) {
      showToast(err.message, true);
    } finally {
      setLoadingMatches(false);
    }
  };

  useEffect(() => {
    fetchRequirements();
    fetchMatches();
  }, []);

  useEffect(() => {
    fetchRequirements();
  }, [serviceFilter, statusFilter]);

  useEffect(() => {
    fetchMatches();
  }, [actionStatusFilter, matchesServiceFilter]);

  // Handle URL deep-link to a specific requirement ID
  useEffect(() => {
    if (typeof window !== "undefined" && requirements.length > 0) {
      const params = new URLSearchParams(window.location.search);
      const reqIdParam = params.get("reqId");
      if (reqIdParam) {
        const found = requirements.find((r) => r.id === reqIdParam);
        if (found) {
          setPreviewRequirement(found);
          setActiveTab("requirements");
        }
      }
    }
  }, [requirements]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    fetchRequirements();
  };

  const handleMatchesSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    fetchMatches();
  };

  // Update Status for Property Requirement
  const handleStatusChange = async (id: string, newStatus: string) => {
    try {
      const res = await fetch("/api/admin/requirements", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status: newStatus }),
      });

      const data = await res.json();
      if (res.ok) {
        setRequirements((prev) =>
          prev.map((r) => (r.id === id ? { ...r, status: newStatus as any } : r))
        );
        showToast(`Requirement status updated to ${newStatus}.`);
      } else {
        showToast(data.error || "Failed to update status", true);
      }
    } catch (err: any) {
      showToast(err.message, true);
    }
  };

  // Update Action Status for Requirement Match
  const handleActionStatusChange = async (matchId: string, newActionStatus: string) => {
    try {
      const res = await fetch("/api/admin/requirements/matches", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ matchId, actionStatus: newActionStatus }),
      });

      const data = await res.json();
      if (res.ok) {
        setMatches((prev) =>
          prev.map((m) =>
            m.id === matchId ? { ...m, actionStatus: newActionStatus as any } : m
          )
        );
        showToast(`Action details updated to "${ACTION_STATUS_CONFIG[newActionStatus]?.label || newActionStatus}".`);
      } else {
        showToast(data.error || "Failed to update action details", true);
      }
    } catch (err: any) {
      showToast(err.message, true);
    }
  };

  // Save Match Action Notes
  const handleSaveMatchNotes = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!matchNotesModalItem) return;
    setSavingMatchNotes(true);

    try {
      const res = await fetch("/api/admin/requirements/matches", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          matchId: matchNotesModalItem.id,
          actionNotes: matchNotesText,
        }),
      });

      const data = await res.json();
      if (res.ok) {
        setMatches((prev) =>
          prev.map((m) =>
            m.id === matchNotesModalItem.id ? { ...m, actionNotes: matchNotesText } : m
          )
        );
        setMatchNotesModalItem(null);
        showToast("Action notes recorded successfully.");
      } else {
        showToast(data.error || "Failed to save action notes", true);
      }
    } catch (err: any) {
      showToast(err.message, true);
    } finally {
      setSavingMatchNotes(false);
    }
  };

  // Run Full Cross-Check Scan across all properties & requirements
  const handleRunFullScan = async () => {
    try {
      setSyncingAll(true);
      const res = await fetch("/api/admin/requirements/matches", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ rescanAll: true }),
      });

      const data = await res.json();
      if (res.ok) {
        showToast(data.message || "Cross-check scan completed successfully.");
        await fetchMatches();
        await fetchRequirements();
      } else {
        showToast(data.error || "Scan failed", true);
      }
    } catch (err: any) {
      showToast(err.message, true);
    } finally {
      setSyncingAll(false);
    }
  };

  // Open Notes Modal
  const openNotesModal = (req: RequirementItem) => {
    setNotesModalItem(req);
    setNotesText(req.adminNotes || "");
  };

  // Save Notes
  const handleSaveNotes = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!notesModalItem) return;
    setSavingNotes(true);

    try {
      const res = await fetch("/api/admin/requirements", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: notesModalItem.id, adminNotes: notesText }),
      });

      const data = await res.json();
      if (res.ok) {
        setRequirements((prev) =>
          prev.map((r) => (r.id === notesModalItem.id ? { ...r, adminNotes: notesText } : r))
        );
        setNotesModalItem(null);
        showToast("Admin notes saved successfully.");
      } else {
        showToast(data.error || "Failed to save notes", true);
      }
    } catch (err: any) {
      showToast(err.message, true);
    } finally {
      setSavingNotes(false);
    }
  };

  // Open Email Modal
  const openEmailModal = (req: RequirementItem) => {
    setEmailModalItem(req);
    setEmailSubject(`Re: Property Requirement [${req.requirementCode}] - RE OneStopPage`);
    setEmailMessage(
      `Dear ${req.userName || "Client"},\n\nThank you for submitting your property requirement for ${req.subcategory} in ${req.location}, ${req.city}.\n\nOur team has reviewed your request and identified verified property options matching your specifications. Please let us know a convenient time for a call.\n\nBest regards,\nRE OneStopPage Acquisitions Team`
    );
  };

  // Send Email Response
  const handleSendEmail = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailModalItem) return;
    setSendingEmail(true);

    try {
      const res = await fetch("/api/admin/requirements", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "respondEmail",
          id: emailModalItem.id,
          emailSubject,
          emailResponseText: emailMessage,
        }),
      });

      const data = await res.json();
      if (res.ok) {
        setEmailModalItem(null);
        showToast(`Email response sent to ${emailModalItem.email}. Status set to CONTACTED.`);
        fetchRequirements();
      } else {
        showToast(data.error || "Failed to send email response", true);
      }
    } catch (err: any) {
      showToast(err.message, true);
    } finally {
      setSendingEmail(false);
    }
  };

  // Delete Requirement
  const handleDelete = async (id: string, code: string) => {
    if (!window.confirm(`Are you sure you want to delete requirement ${code}?`)) return;

    try {
      const res = await fetch(`/api/admin/requirements?id=${id}`, {
        method: "DELETE",
      });

      const data = await res.json();
      if (res.ok) {
        setRequirements((prev) => prev.filter((r) => r.id !== id));
        showToast(`Requirement ${code} deleted.`);
      } else {
        showToast(data.error || "Failed to delete requirement", true);
      }
    } catch (err: any) {
      showToast(err.message, true);
    }
  };

  // Delete Requirement Met Match
  const handleDeleteMatch = async (matchId: string, code: string) => {
    if (!window.confirm(`Are you sure you want to delete this Requirement Met match for ${code}?`)) return;

    try {
      const res = await fetch(`/api/admin/requirements/matches?id=${matchId}`, {
        method: "DELETE",
      });

      const data = await res.json();
      if (res.ok) {
        setMatches((prev) => prev.filter((m) => m.id !== matchId));
        showToast(`Requirement Met match for ${code} deleted.`);
      } else {
        showToast(data.error || "Failed to delete Requirement Met record", true);
      }
    } catch (err: any) {
      showToast(err.message || "Network error deleting Requirement Met record", true);
    }
  };

  const getCleanPhone = (phone: string) => phone.replace(/\D/g, "");

  const formatPrice = (val: number) => {
    if (!val) return "Price on Request";
    if (val >= 10000000) return `₹${(val / 10000000).toFixed(2)} Cr`;
    if (val >= 100000) return `₹${(val / 100000).toFixed(2)} Lac`;
    return `₹${val.toLocaleString("en-IN")}`;
  };

  return (
    <div className="space-y-8">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-line pb-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/15 border border-accent/30 text-accent text-xs font-mono font-bold tracking-widest uppercase mb-2">
            <Sparkles className="w-3.5 h-3.5" /> Seeker Requirements &amp; Matching Engine
          </div>
          <h1 className="font-serif text-3xl font-bold text-primary">
            Requirements &amp; Cross-Check Desk
          </h1>
          <p className="text-xs text-slate-500 mt-1 max-w-2xl">
            Review Buyer Requirements, manage auto-matched seller properties, and track deal execution actions.
          </p>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto">
          <button
            type="button"
            onClick={handleRunFullScan}
            disabled={syncingAll}
            className="p-2.5 px-3.5 rounded-2xl bg-accent text-primary hover:bg-accent-hover transition flex items-center gap-2 text-xs font-bold shadow-xs disabled:opacity-50"
            title="Scan all properties and buyer requirements for matches"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${syncingAll ? "animate-spin" : ""}`} />
            <span>{syncingAll ? "Scanning..." : "Sync & Match"}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              if (activeTab === "matches") fetchMatches();
              else fetchRequirements();
            }}
            className="p-2.5 rounded-2xl bg-paper hover:bg-slate-100 border border-line text-slate-600 transition flex items-center gap-2 text-xs font-bold"
          >
            <RefreshCw className={`w-4 h-4 ${(loading || loadingMatches) ? "animate-spin text-accent" : ""}`} />
            <span>Refresh</span>
          </button>
        </div>
      </div>

      {/* Primary Tab Switcher */}
      <div className="flex items-center gap-3 border-b border-line pb-1">
        <button
          type="button"
          onClick={() => setActiveTab("matches")}
          className={`flex items-center gap-2 px-5 py-3 rounded-t-2xl font-serif text-sm font-bold transition relative ${
            activeTab === "matches"
              ? "bg-white text-primary border-t border-x border-line shadow-xs -mb-[2px] z-10"
              : "text-slate-500 hover:text-primary hover:bg-slate-50"
          }`}
        >
          <Target className="w-4 h-4 text-emerald-600" />
          <span>Requirement Met</span>
          <span className="ml-1.5 px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-emerald-100 text-emerald-800">
            {matches.length}
          </span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("requirements")}
          className={`flex items-center gap-2 px-5 py-3 rounded-t-2xl font-serif text-sm font-bold transition relative ${
            activeTab === "requirements"
              ? "bg-white text-primary border-t border-x border-line shadow-xs -mb-[2px] z-10"
              : "text-slate-500 hover:text-primary hover:bg-slate-50"
          }`}
        >
          <Layers className="w-4 h-4 text-blue-600" />
          <span>All Buyer Requirements</span>
          <span className="ml-1.5 px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-slate-100 text-slate-700">
            {requirements.length}
          </span>
        </button>
      </div>

      {/* Notifications */}
      {notification && (
        <div className={`p-4 rounded-2xl text-xs flex items-center gap-2 animate-in fade-in ${
          notification.isError
            ? "bg-red-50 border border-red-200 text-red-800"
            : "bg-emerald-50 border border-emerald-200 text-emerald-800"
        }`}>
          {notification.isError ? (
            <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
          ) : (
            <Check className="w-4 h-4 text-emerald-600 shrink-0" />
          )}
          <span>{notification.msg}</span>
        </div>
      )}

      {/* ═══════════════════════════════════════════════════════════════════ */}
      {/* TAB 1: REQUIREMENT MET TABLE (USER SPECIFIED)                       */}
      {/* ═══════════════════════════════════════════════════════════════════ */}
      {activeTab === "matches" && (
        <div className="space-y-6">
          
          {/* Controls Bar */}
          <div className="bg-paper border border-line rounded-2xl p-4 flex flex-col md:flex-row items-center justify-between gap-4">
            <form onSubmit={handleMatchesSearchSubmit} className="flex-1 w-full flex items-center gap-2">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search matches by requirement code, seeker name, property title, city, location..."
                  value={matchesSearch}
                  onChange={(e) => setMatchesSearch(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 rounded-xl border border-line bg-white text-primary text-xs focus:outline-none focus:ring-1 focus:ring-accent"
                />
              </div>
              <button
                type="submit"
                className="px-4 py-2 bg-primary text-white rounded-xl text-xs font-bold hover:bg-slate-800 transition"
              >
                Search
              </button>
            </form>

            <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
              <span className="text-xs font-bold text-slate-500 whitespace-nowrap">Service:</span>
              <select
                value={matchesServiceFilter}
                onChange={(e) => setMatchesServiceFilter(e.target.value)}
                className="px-3 py-2 rounded-xl border border-line bg-white text-primary text-xs focus:outline-none font-medium"
              >
                <option value="ALL">All Services</option>
                <option value="Buying">Buying</option>
                <option value="Renting">Renting</option>
                <option value="Leasing">Leasing</option>
                <option value="PG / Sharing">PG / Sharing</option>
              </select>

              <span className="text-xs font-bold text-slate-500 whitespace-nowrap">Filter Action:</span>
              <select
                value={actionStatusFilter}
                onChange={(e) => setActionStatusFilter(e.target.value)}
                className="px-3 py-2 rounded-xl border border-line bg-white text-primary text-xs focus:outline-none font-medium"
              >
                <option value="ALL">All Actions ({matches.length})</option>
                <option value="WAITING_FOR_RESPONSE">Waiting for Response</option>
                <option value="ACCEPTED">Accepted</option>
                <option value="UPDATED_USER">Updated User</option>
                <option value="USER_LIKED">User Liked</option>
                <option value="USER_REJECTED">User Rejected</option>
                <option value="DEAL_DONE">Deal Done</option>
              </select>
            </div>
          </div>

          {/* Table Container */}
          <div className="bg-white border border-line rounded-3xl overflow-hidden shadow-xs">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-paper border-b border-line text-slate-600 font-mono uppercase text-[10px] tracking-wider">
                    <th className="py-4 px-3 text-center w-12">Sl.No</th>
                    <th className="py-4 px-4 min-w-[220px]">Buyer Requirement</th>
                    <th className="py-4 px-4 min-w-[240px]">Seller Property Details</th>
                    <th className="py-4 px-4 min-w-[170px]">Matched Parameters</th>
                    <th className="py-4 px-4 min-w-[190px] text-center">Action Details</th>
                    <th className="py-4 px-4 text-right">Notes &amp; Links</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {loadingMatches ? (
                    <tr>
                      <td colSpan={6} className="py-12 text-center text-slate-500">
                        <RefreshCw className="w-6 h-6 animate-spin text-accent mx-auto mb-2" />
                        <span>Loading Requirement Met records...</span>
                      </td>
                    </tr>
                  ) : matches.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="py-12 text-center text-slate-400 italic">
                        <Target className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                        <p className="font-medium text-slate-600">No matching requirements found yet.</p>
                        <p className="text-[11px] text-slate-400 mt-1">
                          When a seller submits or updates property details matching City &amp; Location or 2+ parameters, they will appear here automatically.
                        </p>
                        <button
                          type="button"
                          onClick={handleRunFullScan}
                          disabled={syncingAll}
                          className="mt-3 px-4 py-2 rounded-xl bg-accent text-primary text-xs font-bold hover:bg-accent-hover transition inline-flex items-center gap-1.5"
                        >
                          <RefreshCw className={`w-3.5 h-3.5 ${syncingAll ? "animate-spin" : ""}`} />
                          <span>Run Cross-Check Scan Now</span>
                        </button>
                      </td>
                    </tr>
                  ) : (
                    matches.map((item) => {
                      const req = item.requirement;
                      const prop = item.property;
                      const currentStatusConfig = ACTION_STATUS_CONFIG[item.actionStatus] || ACTION_STATUS_CONFIG.WAITING_FOR_RESPONSE;
                      const ActionIcon = currentStatusConfig.icon;
                      const cleanBuyerPhone = getCleanPhone(req.contactNumber);
                      const cleanSellerPhone = prop.contactNumber ? getCleanPhone(prop.contactNumber) : "";

                      return (
                        <tr key={item.id} className="hover:bg-slate-50/70 transition">
                          
                          {/* 1. Sl.No */}
                          <td className="py-4 px-3 text-center font-mono font-bold text-slate-500 text-xs">
                            {item.slNo}
                          </td>

                          {/* 2. Seeker Requirement Link & Details */}
                          <td className="py-4 px-4">
                            <div className="flex items-center gap-1.5 flex-wrap">
                              <span className="font-mono font-bold text-accent text-xs">
                                {req.requirementCode}
                              </span>
                              <span className={`text-[9px] font-mono font-bold px-1.5 py-0.5 rounded border ${
                                req.service === "Renting"
                                  ? "bg-emerald-50 text-emerald-800 border-emerald-300"
                                  : req.service === "Leasing"
                                  ? "bg-blue-50 text-blue-800 border-blue-300"
                                  : req.service === "PG / Sharing" || req.service.toLowerCase().includes("pg")
                                  ? "bg-purple-50 text-purple-800 border-purple-300"
                                  : "bg-amber-50 text-amber-800 border-amber-300"
                              }`}>
                                {req.service}
                              </span>
                              <button
                                type="button"
                                onClick={() => setPreviewRequirement(req)}
                                className="text-slate-400 hover:text-primary transition"
                                title="Quick Preview Requirement Details"
                              >
                                <Eye className="w-3.5 h-3.5" />
                              </button>
                            </div>
                            
                            <div className="font-bold text-primary text-xs mt-0.5">
                              {req.subcategory} {req.bhk ? `(${req.bhk} BHK)` : req.customBhk ? `(${req.customBhk} BHK)` : ""}
                            </div>

                            <div className="flex items-center gap-1 text-[11px] text-slate-500 mt-0.5">
                              <MapPin className="w-3 h-3 text-accent shrink-0" />
                              <span className="truncate max-w-[180px]">{req.location}, {req.city}</span>
                            </div>

                            <div className="flex items-center gap-2 mt-1.5">
                              <span className="text-[10px] font-bold text-slate-700 bg-slate-100 px-1.5 py-0.5 rounded">
                                {req.userName || (req.service === "Renting" ? "Tenant" : req.service === "Leasing" ? "Lessee" : "Buyer")}
                              </span>
                              <a
                                href={`tel:${cleanBuyerPhone}`}
                                className="text-[10px] font-mono text-emerald-700 hover:underline flex items-center gap-0.5"
                                title="Call Seeker"
                              >
                                <Phone className="w-2.5 h-2.5" />
                                <span>{req.contactNumber}</span>
                              </a>
                            </div>

                            <div className="mt-1.5">
                              <a
                                href={item.buyerRequirementLink}
                                className="inline-flex items-center gap-1 text-[10px] font-bold text-blue-600 hover:underline"
                                title="View Requirement Record"
                              >
                                <span>{req.service === "Renting" ? "Rental Requirement Link" : req.service === "Leasing" ? "Lease Requirement Link" : "Buyer Requirement Link"}</span>
                                <ExternalLink className="w-2.5 h-2.5" />
                              </a>
                            </div>
                          </td>

                          {/* 3. Seller / Owner Property Details Link */}
                          <td className="py-4 px-4">
                            <div className="flex items-center gap-1.5 flex-wrap">
                              <span className="font-bold text-primary text-xs line-clamp-1" title={prop.title}>
                                {prop.title}
                              </span>
                              <span className={`text-[9px] font-mono font-bold px-1.5 py-0.5 rounded border ${
                                prop.transactionType === "RENT"
                                  ? "bg-emerald-50 text-emerald-800 border-emerald-300"
                                  : prop.transactionType === "LEASE"
                                  ? "bg-blue-50 text-blue-800 border-blue-300"
                                  : "bg-amber-50 text-amber-800 border-amber-300"
                              }`}>
                                {prop.transactionType || "SALE"}
                              </span>
                              <button
                                type="button"
                                onClick={() => setPreviewProperty(prop)}
                                className="text-slate-400 hover:text-primary transition shrink-0"
                                title="Quick Preview Property Details"
                              >
                                <Eye className="w-3.5 h-3.5" />
                              </button>
                            </div>

                            <div className="text-[11px] font-bold text-emerald-700 mt-0.5">
                              {prop.transactionType === "RENT" ? (
                                <>
                                  <span>₹{((prop.monthlyRent || prop.price) || 0).toLocaleString("en-IN")}/mo</span>
                                  {prop.securityDeposit ? (
                                    <span className="text-[10px] font-normal text-slate-500 ml-1.5">
                                      (Dep: ₹{prop.securityDeposit.toLocaleString("en-IN")})
                                    </span>
                                  ) : null}
                                </>
                              ) : prop.transactionType === "LEASE" ? (
                                <span>Lease: ₹{(prop.price || 0).toLocaleString("en-IN")}</span>
                              ) : (
                                <>
                                  {formatPrice(prop.price)}
                                  {prop.perSqFtPrice ? (
                                    <span className="text-[10px] font-normal text-slate-500 ml-1">
                                      (₹{prop.perSqFtPrice.toLocaleString("en-IN")}/sq ft)
                                    </span>
                                  ) : null}
                                </>
                              )}
                            </div>

                            <div className="flex items-center gap-1 text-[11px] text-slate-500 mt-0.5">
                              <Building className="w-3 h-3 text-slate-400 shrink-0" />
                              <span className="truncate max-w-[200px]">
                                {prop.locality?.name || prop.fullAddress}, {prop.city?.name}
                              </span>
                            </div>

                            <div className="flex items-center gap-2 mt-1.5">
                              <span className="text-[10px] text-slate-600 bg-slate-100 px-1.5 py-0.5 rounded">
                                Owner: {prop.ownerType || "Individual"}
                              </span>
                              {cleanSellerPhone && (
                                <a
                                  href={`tel:${cleanSellerPhone}`}
                                  className="text-[10px] font-mono text-emerald-700 hover:underline flex items-center gap-0.5"
                                  title="Call Owner"
                                >
                                  <Phone className="w-2.5 h-2.5" />
                                  <span>{prop.contactNumber}</span>
                                </a>
                              )}
                            </div>

                            <div className="mt-1.5 flex items-center gap-3">
                              <a
                                href={item.sellerPropertyLink}
                                className="inline-flex items-center gap-1 text-[10px] font-bold text-accent hover:underline"
                                title="Edit / Review Property in Admin"
                              >
                                <span>{prop.transactionType === "RENT" || prop.transactionType === "LEASE" ? "Owner Property Link" : "Seller Property Link"}</span>
                                <ExternalLink className="w-2.5 h-2.5" />
                              </a>
                              <a
                                href={item.publicPropertyLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 text-[10px] font-medium text-slate-400 hover:text-slate-600"
                                title="Open Live Property Card"
                              >
                                <span>Public View</span>
                              </a>
                            </div>
                          </td>

                          {/* 4. Matched Parameters */}
                          <td className="py-4 px-4">
                            <div className="flex flex-wrap gap-1">
                              {item.matchedFields.map((field) => (
                                <span
                                  key={field}
                                  className="px-2 py-0.5 rounded-md text-[10px] font-mono font-bold bg-accent/15 text-primary border border-accent/30"
                                >
                                  {field}
                                </span>
                              ))}
                            </div>
                            <p className="text-[10px] text-slate-500 mt-1 line-clamp-2" title={item.matchReason}>
                              {item.matchReason}
                            </p>
                          </td>

                          {/* 5. Action Details (Exact user-requested options) */}
                          <td className="py-4 px-4 text-center">
                            <div className="inline-flex flex-col items-center gap-1">
                              <select
                                value={item.actionStatus}
                                onChange={(e) => handleActionStatusChange(item.id, e.target.value)}
                                className={`px-3 py-1.5 rounded-xl text-[11px] font-mono font-bold tracking-wide border cursor-pointer focus:outline-none shadow-2xs transition ${
                                  currentStatusConfig.badge
                                }`}
                              >
                                <option value="ACCEPTED">Accepted</option>
                                <option value="UPDATED_USER">Updated User</option>
                                <option value="WAITING_FOR_RESPONSE">Waiting for Response</option>
                                <option value="USER_LIKED">User Liked</option>
                                <option value="USER_REJECTED">User Rejected</option>
                                <option value="DEAL_DONE">Deal Done</option>
                              </select>

                              {item.actionNotes && (
                                <p className="text-[10px] text-slate-500 italic max-w-[160px] line-clamp-1" title={item.actionNotes}>
                                  &ldquo;{item.actionNotes}&rdquo;
                                </p>
                              )}
                            </div>
                          </td>

                          {/* 6. Notes & Actions */}
                          <td className="py-4 px-4 text-right">
                            <div className="flex items-center justify-end gap-1.5">
                              <button
                                type="button"
                                onClick={() => {
                                  setMatchNotesModalItem(item);
                                  setMatchNotesText(item.actionNotes || "");
                                }}
                                className="p-1.5 hover:bg-slate-100 rounded-lg text-slate-600 hover:text-accent border border-line"
                                title="Update Action Notes & Call Logs"
                              >
                                <Edit3 className="w-3.5 h-3.5" />
                              </button>

                              {req.contactNumber && (
                                <a
                                  href={`https://wa.me/91${cleanBuyerPhone}?text=${encodeURIComponent(
                                    `Hello ${req.userName || ""}, regarding your property requirement ${req.requirementCode}, we have found a matching property: ${prop.title} in ${prop.locality?.name || ""}.`
                                  )}`}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="p-1.5 rounded-lg bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200"
                                  title="WhatsApp Buyer with Property Info"
                                >
                                  <MessageSquare className="w-3.5 h-3.5" />
                                </a>
                              )}

                              {(permissions?.canDelete || permissions?.isSuperAdmin) && (
                                <button
                                  type="button"
                                  onClick={() => handleDeleteMatch(item.id, req.requirementCode)}
                                  className="p-1.5 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 border border-red-200 cursor-pointer transition"
                                  title="Delete Requirement Met Record"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              )}
                            </div>
                          </td>

                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ═══════════════════════════════════════════════════════════════════ */}
      {/* TAB 2: ALL BUYER REQUIREMENTS (ORIGINAL VIEW PRESERVED)              */}
      {/* ═══════════════════════════════════════════════════════════════════ */}
      {activeTab === "requirements" && (
        <div className="space-y-6">
          
          {/* Filter Controls Bar */}
          <div className="bg-paper border border-line rounded-2xl p-4 flex flex-col md:flex-row items-center justify-between gap-4">
            <form onSubmit={handleSearchSubmit} className="flex-1 w-full flex items-center gap-2">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search by code, seeker name, phone, city, location..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 rounded-xl border border-line bg-white text-primary text-xs focus:outline-none focus:ring-1 focus:ring-accent"
                />
              </div>
              <button
                type="submit"
                className="px-4 py-2 bg-primary text-white rounded-xl text-xs font-bold hover:bg-slate-800 transition"
              >
                Search
              </button>
            </form>

            <div className="flex items-center gap-3 w-full md:w-auto">
              {/* Service Filter */}
              <select
                value={serviceFilter}
                onChange={(e) => setServiceFilter(e.target.value)}
                className="px-3 py-2 rounded-xl border border-line bg-white text-primary text-xs focus:outline-none"
              >
                <option value="ALL">All Services</option>
                <option value="Buying">Buying</option>
                <option value="Selling">Selling</option>
                <option value="Renting">Renting</option>
                <option value="Leasing">Leasing</option>
                <option value="PG / Sharing">PG / Sharing</option>
                <option value="Maintenance">Maintenance</option>
                <option value="Inspection">Inspection</option>
                <option value="Document Drafting">Document Drafting</option>
                <option value="Documentation">Documentation</option>
                <option value="Legal Reference">Legal Reference</option>
              </select>

              {/* Status Filter */}
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-3 py-2 rounded-xl border border-line bg-white text-primary text-xs focus:outline-none"
              >
                <option value="ALL">All Statuses</option>
                <option value="NEW">NEW</option>
                <option value="UNDER_REVIEW">UNDER REVIEW</option>
                <option value="MATCHED">MATCHED</option>
                <option value="CONTACTED">CONTACTED</option>
                <option value="CLOSED">CLOSED</option>
              </select>
            </div>
          </div>

          {/* Requirements Table */}
          <div className="bg-white border border-line rounded-3xl overflow-hidden shadow-xs">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-paper border-b border-line text-slate-600 font-mono uppercase text-[10px] tracking-wider">
                    <th className="py-4 px-4">Code / Date</th>
                    <th className="py-4 px-4">Service &amp; Type</th>
                    <th className="py-4 px-4">Location</th>
                    <th className="py-4 px-4">Key Specifications</th>
                    <th className="py-4 px-4">Seeker Contact</th>
                    <th className="py-4 px-4 text-center">Status</th>
                    <th className="py-4 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {requirements.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="py-8 text-center text-slate-400 italic">
                        No property requirements found matching the current filters.
                      </td>
                    </tr>
                  ) : (
                    requirements.map((req) => {
                      const date = new Date(req.createdAt).toLocaleDateString("en-IN", {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                      });
                      const cleanPhone = getCleanPhone(req.contactNumber);

                      return (
                        <tr key={req.id} className="hover:bg-slate-50/70 transition">
                          
                          {/* Code & Date */}
                          <td className="py-4 px-4 whitespace-nowrap">
                            <span className="font-mono font-bold text-accent text-xs">
                              {req.requirementCode}
                            </span>
                            <p className="text-[10px] text-slate-400 mt-0.5">{date}</p>
                          </td>

                          {/* Service & Category */}
                          <td className="py-4 px-4">
                            <div className="font-bold text-primary">{req.subcategory}</div>
                            <p className="text-[10px] text-slate-400 font-mono">
                              {req.service} &bull; {req.category}
                            </p>
                          </td>

                          {/* Location */}
                          <td className="py-4 px-4">
                            <div className="flex items-center gap-1 font-semibold text-slate-700">
                              <MapPin className="w-3 h-3 text-accent shrink-0" />
                              <span>{req.location}</span>
                            </div>
                            <p className="text-[10px] text-slate-400 pl-4">{req.city}</p>
                          </td>

                          {/* Key Specs */}
                          <td className="py-4 px-4 text-slate-600 max-w-xs">
                            {req.customBhk ? (
                              <span className="font-bold text-primary">{req.customBhk} BHK (Custom)</span>
                            ) : req.bhk ? (
                              <span className="font-bold text-primary">{req.bhk} BHK</span>
                            ) : req.acres ? (
                              <span className="font-bold text-primary">{req.acres} Acres</span>
                            ) : req.rooms ? (
                              <span className="font-bold text-primary">{req.rooms} Rooms</span>
                            ) : req.siteSize ? (
                              <span className="font-bold text-primary">{req.siteSize} {req.siteFacing ? `(${req.siteFacing})` : ""}</span>
                            ) : (
                              <span className="text-slate-400 italic">Standard</span>
                            )}
                            {req.additionalDetails && (
                              <p className="text-[10px] text-slate-400 line-clamp-1 mt-0.5" title={req.additionalDetails}>
                                Note: {req.additionalDetails}
                              </p>
                            )}
                          </td>

                          {/* Contact Info */}
                          <td className="py-4 px-4">
                            <div className="font-bold text-primary">
                              {req.userName || "Guest Seeker"}
                            </div>
                            <div className="flex items-center gap-2 mt-1">
                              <a
                                href={`tel:${cleanPhone}`}
                                className="text-[11px] font-mono text-slate-600 hover:text-accent font-semibold flex items-center gap-1"
                                title="Call Seeker"
                              >
                                <Phone className="w-3 h-3 text-emerald-600" />
                                <span>{req.contactNumber}</span>
                              </a>

                              <a
                                href={`https://wa.me/91${cleanPhone}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-1 rounded-md bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
                                title="WhatsApp Chat"
                              >
                                <MessageSquare className="w-3 h-3" />
                              </a>
                            </div>
                            {req.email && (
                              <p className="text-[10px] text-slate-400 truncate max-w-[140px] mt-0.5">
                                {req.email}
                              </p>
                            )}
                          </td>

                          {/* Status Dropdown */}
                          <td className="py-4 px-4 text-center">
                            <select
                              value={req.status}
                              onChange={(e) => handleStatusChange(req.id, e.target.value)}
                              className={`px-2.5 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider border cursor-pointer focus:outline-none ${
                                STATUS_COLORS[req.status] || "bg-slate-100 text-slate-800"
                              }`}
                            >
                              <option value="NEW">NEW</option>
                              <option value="UNDER_REVIEW">UNDER REVIEW</option>
                              <option value="MATCHED">MATCHED</option>
                              <option value="CONTACTED">CONTACTED</option>
                              <option value="CLOSED">CLOSED</option>
                            </select>
                          </td>

                          {/* Action buttons */}
                          <td className="py-4 px-4 text-right">
                            <div className="flex items-center justify-end gap-1.5">
                              {/* Notes */}
                              <button
                                type="button"
                                onClick={() => openNotesModal(req)}
                                className="p-1.5 hover:bg-slate-100 rounded-lg text-slate-600 hover:text-accent border border-line"
                                title="Admin Notes & Updates"
                              >
                                <Edit3 className="w-3.5 h-3.5" />
                              </button>

                              {/* Respond via Email */}
                              {req.email && (
                                <button
                                  type="button"
                                  onClick={() => openEmailModal(req)}
                                  className="p-1.5 hover:bg-slate-100 rounded-lg text-slate-600 hover:text-accent border border-line"
                                  title="Respond via Email"
                                >
                                  <Mail className="w-3.5 h-3.5 text-accent" />
                                </button>
                              )}

                              {/* Delete */}
                              <button
                                type="button"
                                onClick={() => handleDelete(req.id, req.requirementCode)}
                                className="p-1.5 hover:bg-red-50 rounded-lg text-slate-400 hover:text-red-600 border border-line"
                                title="Delete Requirement"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </td>

                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ───────────────────────────────────────────────────────────── */}
      {/* MATCH ACTION NOTES MODAL                                      */}
      {/* ───────────────────────────────────────────────────────────── */}
      {matchNotesModalItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="bg-white border border-line rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl relative text-left">
            <button
              onClick={() => setMatchNotesModalItem(null)}
              className="absolute top-5 right-5 text-slate-400 hover:text-slate-600"
            >
              <X className="w-5 h-5" />
            </button>
            <h3 className="font-serif text-2xl font-bold text-primary mb-1">
              Match Action Details &amp; Notes
            </h3>
            <p className="text-xs text-slate-500 mb-4">
              Record follow-up logs for <strong>{matchNotesModalItem.requirement.requirementCode}</strong> and property <strong>{matchNotesModalItem.property.title}</strong>.
            </p>

            <form onSubmit={handleSaveMatchNotes} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-primary uppercase tracking-wider mb-1">
                  Action Status
                </label>
                <select
                  value={matchNotesModalItem.actionStatus}
                  onChange={(e) => {
                    const nextVal = e.target.value as any;
                    setMatchNotesModalItem({ ...matchNotesModalItem, actionStatus: nextVal });
                  }}
                  className="w-full p-2.5 rounded-xl border border-line bg-white text-primary text-xs font-bold"
                >
                  <option value="ACCEPTED">Accepted</option>
                  <option value="UPDATED_USER">Updated User</option>
                  <option value="WAITING_FOR_RESPONSE">Waiting for Response</option>
                  <option value="USER_LIKED">User Liked</option>
                  <option value="USER_REJECTED">User Rejected</option>
                  <option value="DEAL_DONE">Deal Done</option>
                </select>
              </div>

              <div>
                <label className="block font-bold text-primary uppercase tracking-wider mb-1">
                  Action Notes &amp; Client Feedback
                </label>
                <textarea
                  rows={5}
                  value={matchNotesText}
                  onChange={(e) => setMatchNotesText(e.target.value)}
                  placeholder="Record outcome of conversation, scheduled site visit date, user comments, or negotiation details..."
                  className="w-full p-3.5 rounded-xl border border-line bg-paper text-primary focus:outline-none focus:ring-2 focus:ring-accent"
                />
              </div>

              <div className="pt-2 flex justify-end gap-3 border-t border-line">
                <button
                  type="button"
                  onClick={() => setMatchNotesModalItem(null)}
                  className="px-5 py-2 rounded-full border border-line font-bold text-slate-600 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={savingMatchNotes}
                  className="px-6 py-2 rounded-full bg-accent hover:bg-accent-hover text-primary font-bold uppercase tracking-wider disabled:opacity-50"
                >
                  {savingMatchNotes ? "Saving..." : "Save Action Notes"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ───────────────────────────────────────────────────────────── */}
      {/* QUICK PREVIEW: BUYER REQUIREMENT MODAL                        */}
      {/* ───────────────────────────────────────────────────────────── */}
      {previewRequirement && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="bg-white border border-line rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl relative text-left">
            <button
              onClick={() => setPreviewRequirement(null)}
              className="absolute top-5 right-5 text-slate-400 hover:text-slate-600"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-accent/20 text-primary text-[10px] font-mono font-bold uppercase tracking-wider mb-2">
              {previewRequirement.service || "Seeker"} Requirement &bull; {previewRequirement.requirementCode}
            </div>
            <h3 className="font-serif text-2xl font-bold text-primary mb-1">
              {previewRequirement.subcategory} in {previewRequirement.city}
            </h3>
            <p className="text-xs text-slate-500 mb-4">
              Submitted by <strong>{previewRequirement.userName || "Guest Seeker"}</strong>
            </p>

            <div className="space-y-2.5 text-xs bg-paper p-4 rounded-2xl border border-line mb-6">
              <div className="flex justify-between border-b border-line pb-1.5">
                <span className="text-slate-500">Service &amp; Category:</span>
                <span className="font-bold text-primary">{previewRequirement.service} &bull; {previewRequirement.category}</span>
              </div>
              <div className="flex justify-between border-b border-line pb-1.5">
                <span className="text-slate-500">Location:</span>
                <span className="font-bold text-primary">{previewRequirement.location}, {previewRequirement.city}</span>
              </div>
              <div className="flex justify-between border-b border-line pb-1.5">
                <span className="text-slate-500">Configuration:</span>
                <span className="font-bold text-primary">
                  {previewRequirement.bhk ? `${previewRequirement.bhk} BHK` : previewRequirement.customBhk ? `${previewRequirement.customBhk} BHK` : previewRequirement.siteSize || "Standard"}
                </span>
              </div>
              {previewRequirement.specifications?.tenantType && (
                <div className="flex justify-between border-b border-line pb-1.5">
                  <span className="text-slate-500">Tenant Type:</span>
                  <span className="font-bold text-primary">{previewRequirement.specifications.tenantType}</span>
                </div>
              )}
              {previewRequirement.specifications?.tenantUsageType && (
                <div className="flex justify-between border-b border-line pb-1.5">
                  <span className="text-slate-500">Tenant Usage:</span>
                  <span className="font-bold text-primary">{previewRequirement.specifications.tenantUsageType}</span>
                </div>
              )}
              {previewRequirement.specifications?.monthlyBudget && (
                <div className="flex justify-between border-b border-line pb-1.5">
                  <span className="text-slate-500">Monthly Budget:</span>
                  <span className="font-bold text-emerald-700 font-mono">₹{Number(previewRequirement.specifications.monthlyBudget).toLocaleString("en-IN")}/mo</span>
                </div>
              )}
              {previewRequirement.specifications?.leaseBudget && (
                <div className="flex justify-between border-b border-line pb-1.5">
                  <span className="text-slate-500">Lease Budget:</span>
                  <span className="font-bold text-emerald-700 font-mono">₹{Number(previewRequirement.specifications.leaseBudget).toLocaleString("en-IN")}</span>
                </div>
              )}
              <div className="flex justify-between border-b border-line pb-1.5">
                <span className="text-slate-500">Contact Number:</span>
                <span className="font-mono font-bold text-emerald-700">{previewRequirement.contactNumber}</span>
              </div>
              {previewRequirement.email && (
                <div className="flex justify-between border-b border-line pb-1.5">
                  <span className="text-slate-500">Email Address:</span>
                  <span className="font-mono text-primary">{previewRequirement.email}</span>
                </div>
              )}
              {previewRequirement.additionalDetails && (
                <div className="pt-1">
                  <span className="text-slate-500 block mb-0.5">Seeker Note:</span>
                  <p className="italic text-slate-700">{previewRequirement.additionalDetails}</p>
                </div>
              )}
            </div>

            <div className="flex justify-end gap-3">
              <a
                href={`/admin/requirements?reqId=${previewRequirement.id}`}
                className="px-5 py-2 rounded-full bg-primary text-white text-xs font-bold hover:bg-slate-800 transition inline-flex items-center gap-1.5"
              >
                <span>Full Record Page</span>
                <ExternalLink className="w-3 h-3" />
              </a>
              <button
                type="button"
                onClick={() => setPreviewRequirement(null)}
                className="px-5 py-2 rounded-full border border-line text-xs font-bold text-slate-600 hover:bg-slate-50"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ───────────────────────────────────────────────────────────── */}
      {/* QUICK PREVIEW: SELLER PROPERTY MODAL                          */}
      {/* ───────────────────────────────────────────────────────────── */}
      {previewProperty && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="bg-white border border-line rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl relative text-left">
            <button
              onClick={() => setPreviewProperty(null)}
              className="absolute top-5 right-5 text-slate-400 hover:text-slate-600"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-900 text-[10px] font-mono font-bold uppercase tracking-wider mb-2">
              {previewProperty.transactionType === "RENT" ? "Rental Property" : previewProperty.transactionType === "LEASE" ? "Lease Property" : "Sale Property"} &bull; {previewProperty.category}
            </div>
            <h3 className="font-serif text-2xl font-bold text-primary mb-1">
              {previewProperty.title}
            </h3>
            <p className="text-xs text-slate-500 mb-4">
              Status: <span className="font-bold text-primary">{previewProperty.status}</span> &bull; Owner Type: <strong>{previewProperty.ownerType || "Individual"}</strong>
            </p>

            <div className="space-y-2.5 text-xs bg-paper p-4 rounded-2xl border border-line mb-6">
              <div className="flex justify-between border-b border-line pb-1.5">
                <span className="text-slate-500">
                  {previewProperty.transactionType === "RENT" ? "Monthly Rent:" : previewProperty.transactionType === "LEASE" ? "Lease Amount:" : "Asking Price:"}
                </span>
                <span className="font-bold text-emerald-700 text-sm">
                  {previewProperty.transactionType === "RENT" 
                    ? `₹${((previewProperty.monthlyRent || previewProperty.price) || 0).toLocaleString("en-IN")}/mo`
                    : previewProperty.transactionType === "LEASE"
                    ? `₹${(previewProperty.price || 0).toLocaleString("en-IN")}`
                    : formatPrice(previewProperty.price)}
                </span>
              </div>
              {previewProperty.transactionType === "RENT" && previewProperty.securityDeposit && (
                <div className="flex justify-between border-b border-line pb-1.5">
                  <span className="text-slate-500">Security Deposit:</span>
                  <span className="font-mono text-primary font-bold">₹{previewProperty.securityDeposit.toLocaleString("en-IN")}</span>
                </div>
              )}
              {previewProperty.perSqFtPrice && previewProperty.transactionType !== "RENT" && (
                <div className="flex justify-between border-b border-line pb-1.5">
                  <span className="text-slate-500">Per Sq Ft Rate:</span>
                  <span className="font-mono text-primary">₹{previewProperty.perSqFtPrice.toLocaleString("en-IN")}/sq ft</span>
                </div>
              )}
              <div className="flex justify-between border-b border-line pb-1.5">
                <span className="text-slate-500">Location:</span>
                <span className="font-bold text-primary">{previewProperty.fullAddress}</span>
              </div>
              <div className="flex justify-between border-b border-line pb-1.5">
                <span className="text-slate-500">Owner Contact:</span>
                <span className="font-mono font-bold text-primary">{previewProperty.contactNumber || "N/A"}</span>
              </div>
            </div>

            <div className="flex justify-end gap-3">
              <a
                href={`/admin/properties?editId=${previewProperty.id}`}
                className="px-5 py-2 rounded-full bg-accent text-primary text-xs font-bold hover:bg-accent-hover transition inline-flex items-center gap-1.5"
              >
                <span>Edit / Review Property</span>
                <ExternalLink className="w-3 h-3" />
              </a>
              <button
                type="button"
                onClick={() => setPreviewProperty(null)}
                className="px-5 py-2 rounded-full border border-line text-xs font-bold text-slate-600 hover:bg-slate-50"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ───────────────────────────────────────────────────────────── */}
      {/* ADMIN NOTES MODAL (FOR REQUIREMENTS)                          */}
      {/* ───────────────────────────────────────────────────────────── */}
      {notesModalItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="bg-white border border-line rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl relative text-left">
            <button
              onClick={() => setNotesModalItem(null)}
              className="absolute top-5 right-5 text-slate-400 hover:text-slate-600"
            >
              <X className="w-5 h-5" />
            </button>
            <h3 className="font-serif text-2xl font-bold text-primary mb-1">
              Admin Notes &bull; {notesModalItem.requirementCode}
            </h3>
            <p className="text-xs text-slate-500 mb-4">
              Add internal follow-up notes, verified property IDs, or client conversation logs.
            </p>

            <form onSubmit={handleSaveNotes} className="space-y-4 text-xs">
              <textarea
                rows={6}
                value={notesText}
                onChange={(e) => setNotesText(e.target.value)}
                placeholder="Enter internal notes, matched property links, site visit schedules..."
                className="w-full p-3.5 rounded-xl border border-line bg-paper text-primary focus:outline-none focus:ring-2 focus:ring-accent"
              />

              <div className="pt-2 flex justify-end gap-3 border-t border-line">
                <button
                  type="button"
                  onClick={() => setNotesModalItem(null)}
                  className="px-5 py-2 rounded-full border border-line font-bold text-slate-600 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={savingNotes}
                  className="px-6 py-2 rounded-full bg-accent hover:bg-accent-hover text-primary font-bold uppercase tracking-wider disabled:opacity-50"
                >
                  {savingNotes ? "Saving..." : "Save Notes"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ───────────────────────────────────────────────────────────── */}
      {/* EMAIL RESPONSE MODAL                                          */}
      {/* ───────────────────────────────────────────────────────────── */}
      {emailModalItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="bg-white border border-line rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl relative text-left">
            <button
              onClick={() => setEmailModalItem(null)}
              className="absolute top-5 right-5 text-slate-400 hover:text-slate-600"
            >
              <X className="w-5 h-5" />
            </button>
            <h3 className="font-serif text-2xl font-bold text-primary mb-1">
              Respond via Email
            </h3>
            <p className="text-xs text-slate-500 mb-4">
              Send an official response to <strong>{emailModalItem.email}</strong> regarding requirement <strong>{emailModalItem.requirementCode}</strong>.
            </p>

            <form onSubmit={handleSendEmail} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-primary uppercase tracking-wider mb-1">
                  Subject Line
                </label>
                <input
                  type="text"
                  value={emailSubject}
                  onChange={(e) => setEmailSubject(e.target.value)}
                  required
                  className="w-full px-3.5 py-2.5 rounded-xl border border-line bg-paper text-primary focus:outline-none focus:ring-2 focus:ring-accent"
                />
              </div>

              <div>
                <label className="block font-bold text-primary uppercase tracking-wider mb-1">
                  Response Message
                </label>
                <textarea
                  rows={6}
                  value={emailMessage}
                  onChange={(e) => setEmailMessage(e.target.value)}
                  required
                  className="w-full p-3.5 rounded-xl border border-line bg-paper text-primary focus:outline-none focus:ring-2 focus:ring-accent"
                />
              </div>

              <div className="pt-2 flex justify-end gap-3 border-t border-line">
                <button
                  type="button"
                  onClick={() => setEmailModalItem(null)}
                  className="px-5 py-2 rounded-full border border-line font-bold text-slate-600 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={sendingEmail}
                  className="px-6 py-2 rounded-full bg-accent hover:bg-accent-hover text-primary font-bold uppercase tracking-wider disabled:opacity-50 inline-flex items-center gap-1.5"
                >
                  {sendingEmail ? (
                    <>
                      <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-3.5 h-3.5" />
                      <span>Send Response</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
