"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { 
  Clock, ShieldAlert, ShieldCheck, Sparkles, RefreshCw, 
  Search, Filter, CheckCircle2, AlertCircle, AlertTriangle, 
  Eye, ToggleLeft, ToggleRight, Info, Edit3, X, History,
  ExternalLink, Home, Megaphone, FileText, PhoneCall, Building,
  Layers, Check, Globe
} from "lucide-react";
import { EvaluatedComingSoonItem } from "@/lib/comingSoon";

interface AuditItem {
  id: string;
  timestamp: string;
  userName: string;
  userRole: string;
  action: string;
  details: {
    pageKey: string;
    pageName: string;
    pageType: string;
    previousStatus: string;
    newStatus: string;
    remarks?: string;
  };
}

export default function AdminComingSoonPage() {
  const [loading, setLoading] = useState(true);
  const [configs, setConfigs] = useState<EvaluatedComingSoonItem[]>([]);
  const [homeOverrideActive, setHomeOverrideActive] = useState(false);
  const [isSuperAdminUser, setIsSuperAdminUser] = useState(false);
  
  // Filtering & Search
  const [searchQuery, setSearchQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState("ALL");
  const [savedStatusFilter, setSavedStatusFilter] = useState("ALL");
  const [effectiveStatusFilter, setEffectiveStatusFilter] = useState("ALL");
  const [quickFilter, setQuickFilter] = useState<"ALL" | "COMING_SOON" | "LIVE">("ALL");

  // Notifications
  const [notification, setNotification] = useState<{ msg: string; isError?: boolean } | null>(null);
  const [updatingKey, setUpdatingKey] = useState<string | null>(null);

  // Edit Remarks Modal
  const [activeRemarkItem, setActiveRemarkItem] = useState<EvaluatedComingSoonItem | null>(null);
  const [remarkText, setRemarkText] = useState("");
  const [savingRemark, setSavingRemark] = useState(false);

  // Audit History Modal (Super Admin only)
  const [isAuditModalOpen, setIsAuditModalOpen] = useState(false);
  const [auditLogs, setAuditLogs] = useState<AuditItem[]>([]);
  const [loadingAudit, setLoadingAudit] = useState(false);

  const showToast = (msg: string, isError = false) => {
    setNotification({ msg, isError });
    setTimeout(() => setNotification(null), 4000);
  };

  const fetchConfigs = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/admin/coming-soon", { cache: "no-store" });
      if (res.ok) {
        const data = await res.json();
        setConfigs(data.configs || []);
        setHomeOverrideActive(Boolean(data.homeOverrideActive));
        setIsSuperAdminUser(Boolean(data.isSuperAdmin));
      } else {
        const data = await res.json();
        showToast(data.error || "Failed to load Coming Soon configurations", true);
      }
    } catch (err: any) {
      showToast(err.message || "Failed to connect to server", true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchConfigs();
  }, []);

  const handleToggle = async (item: EvaluatedComingSoonItem) => {
    const newStatus = !item.isComingSoon;
    try {
      setUpdatingKey(item.pageKey);
      const res = await fetch("/api/admin/coming-soon", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          pageKey: item.pageKey,
          isComingSoon: newStatus,
        }),
      });

      if (res.ok) {
        const data = await res.json();
        setConfigs(data.configs || []);
        setHomeOverrideActive(Boolean(data.homeOverrideActive));
        showToast(data.message || `Turned ${newStatus ? "ON" : "OFF"} Coming Soon for ${item.pageName}`);
      } else {
        const data = await res.json();
        showToast(data.error || "Failed to update status", true);
      }
    } catch (err: any) {
      showToast(err.message || "Network error", true);
    } finally {
      setUpdatingKey(null);
    }
  };

  const openRemarksModal = (item: EvaluatedComingSoonItem) => {
    setActiveRemarkItem(item);
    setRemarkText(item.remarks || "");
  };

  const handleSaveRemark = async () => {
    if (!activeRemarkItem) return;
    try {
      setSavingRemark(true);
      const res = await fetch("/api/admin/coming-soon", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          pageKey: activeRemarkItem.pageKey,
          isComingSoon: activeRemarkItem.isComingSoon,
          remarks: remarkText.trim(),
        }),
      });

      if (res.ok) {
        const data = await res.json();
        setConfigs(data.configs || []);
        showToast("Remarks updated successfully.");
        setActiveRemarkItem(null);
      } else {
        const data = await res.json();
        showToast(data.error || "Failed to save remarks", true);
      }
    } catch (err: any) {
      showToast(err.message || "Error saving remarks", true);
    } finally {
      setSavingRemark(false);
    }
  };

  const openAuditHistory = async () => {
    setIsAuditModalOpen(true);
    try {
      setLoadingAudit(true);
      const res = await fetch("/api/admin/coming-soon/audit", { cache: "no-store" });
      if (res.ok) {
        const data = await res.json();
        setAuditLogs(data.auditLogs || []);
      } else {
        const data = await res.json();
        showToast(data.error || "Failed to load audit history", true);
      }
    } catch (err: any) {
      showToast(err.message || "Error loading audit logs", true);
    } finally {
      setLoadingAudit(false);
    }
  };

  // KPI Metrics Calculation
  const totalCount = configs.length;
  const comingSoonCount = configs.filter((c) => c.effectiveStatus === true).length;
  const liveCount = configs.filter((c) => c.effectiveStatus === false).length;

  // Filter and search computation
  const filteredConfigs = configs.filter((c) => {
    // Quick Filter
    if (quickFilter === "COMING_SOON" && !c.effectiveStatus) return false;
    if (quickFilter === "LIVE" && c.effectiveStatus) return false;

    // Search
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchName = c.pageName.toLowerCase().includes(q);
      const matchKey = c.pageKey.toLowerCase().includes(q);
      const matchRemarks = (c.remarks || "").toLowerCase().includes(q);
      if (!matchName && !matchKey && !matchRemarks) return false;
    }

    // Page Type
    if (typeFilter !== "ALL" && c.pageType !== typeFilter) {
      return false;
    }

    // Saved Status
    if (savedStatusFilter === "ON" && !c.isComingSoon) return false;
    if (savedStatusFilter === "OFF" && c.isComingSoon) return false;

    // Effective Status
    if (effectiveStatusFilter === "COMING_SOON" && !c.effectiveStatus) return false;
    if (effectiveStatusFilter === "AVAILABLE" && c.effectiveStatus) return false;

    return true;
  });

  const homeItem = configs.find((c) => c.pageKey === "home");

  return (
    <div className="space-y-6">
      
      {/* Toast Notification */}
      {notification && (
        <div
          className={`fixed top-5 right-5 z-50 flex items-center gap-2.5 px-5 py-3.5 rounded-2xl shadow-2xl border text-xs font-bold backdrop-blur-md transition-all duration-300 animate-in fade-in slide-in-from-top-4 ${
            notification.isError
              ? "bg-rose-950/95 border-rose-600 text-rose-100"
              : "bg-slate-950/95 border-emerald-500 text-emerald-100"
          }`}
        >
          {notification.isError ? (
            <AlertCircle className="w-5 h-5 text-rose-400 shrink-0" />
          ) : (
            <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
          )}
          <span>{notification.msg}</span>
        </div>
      )}

      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-5">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-[#D4AF37]/15 text-[#997B1A] border border-[#D4AF37]/30 uppercase tracking-widest flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-[#D4AF37]" /> Super Admin Controls
            </span>
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-slate-900 text-white border border-slate-800">
              Live Visibility Controller
            </span>
          </div>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
            Coming Soon Management System
          </h1>
          <p className="text-xs text-slate-500 mt-1 max-w-2xl font-medium">
            Toggle public visibility and Coming Soon mode with immediate effect across Home Page, RE-Services, Contact, and About Us.
          </p>
        </div>

        <div className="flex items-center gap-2.5 self-start sm:self-auto flex-wrap">
          {isSuperAdminUser && (
            <button
              type="button"
              onClick={openAuditHistory}
              className="p-2.5 px-4 rounded-xl bg-white hover:bg-slate-50 border border-slate-300 text-slate-800 transition flex items-center gap-2 text-xs font-bold shadow-2xs"
              title="View Super Admin Audit History"
            >
              <History className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>Audit History</span>
            </button>
          )}

          <button
            type="button"
            onClick={fetchConfigs}
            disabled={loading}
            className="p-2.5 px-4 rounded-xl bg-slate-950 hover:bg-slate-800 text-white transition flex items-center gap-2 text-xs font-bold shadow-xs disabled:opacity-50"
            title="Refresh current statuses from database"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin text-[#D4AF37]" : ""}`} />
            <span>Refresh Status</span>
          </button>
        </div>
      </div>

      {/* 3 Prominent KPI Summary Counter Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* Card 1: Total Managed */}
        <div 
          onClick={() => { setQuickFilter("ALL"); setEffectiveStatusFilter("ALL"); }}
          className={`cursor-pointer p-4 rounded-2xl border transition-all duration-200 shadow-2xs flex items-center justify-between ${
            quickFilter === "ALL" 
              ? "bg-slate-900 text-white border-slate-900 ring-2 ring-slate-400" 
              : "bg-white text-slate-900 border-slate-200 hover:border-slate-300"
          }`}
        >
          <div className="space-y-1">
            <span className={`text-[10px] font-mono uppercase tracking-wider font-bold ${quickFilter === "ALL" ? "text-slate-300" : "text-slate-500"}`}>
              Total Pages Managed
            </span>
            <div className="text-2xl font-serif font-bold">
              {totalCount} Destinations
            </div>
            <p className={`text-[11px] ${quickFilter === "ALL" ? "text-slate-300" : "text-slate-500"}`}>
              1 Home • 10 RE-Services • 2 Static • 1 Catalog
            </p>
          </div>
          <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${quickFilter === "ALL" ? "bg-white/10 text-white" : "bg-slate-100 text-slate-700"}`}>
            <Layers className="w-6 h-6" />
          </div>
        </div>

        {/* Card 2: In Coming Soon Mode */}
        <div 
          onClick={() => { setQuickFilter("COMING_SOON"); setEffectiveStatusFilter("ALL"); }}
          className={`cursor-pointer p-4 rounded-2xl border transition-all duration-200 shadow-2xs flex items-center justify-between ${
            quickFilter === "COMING_SOON" 
              ? "bg-amber-500 text-slate-950 border-amber-600 ring-2 ring-amber-400" 
              : comingSoonCount > 0 
              ? "bg-amber-50/80 border-amber-300 text-amber-950 hover:bg-amber-100/60" 
              : "bg-white border-slate-200 text-slate-900 hover:border-slate-300"
          }`}
        >
          <div className="space-y-1">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-600 animate-pulse" />
              <span className={`text-[10px] font-mono uppercase tracking-wider font-bold ${quickFilter === "COMING_SOON" ? "text-slate-950" : "text-amber-800"}`}>
                Coming Soon Mode (ON)
              </span>
            </div>
            <div className="text-2xl font-serif font-bold flex items-center gap-2">
              <span>{comingSoonCount}</span>
              <span className="text-sm font-sans font-medium opacity-90">Pages Hidden</span>
            </div>
            <p className={`text-[11px] font-medium ${quickFilter === "COMING_SOON" ? "text-slate-900" : "text-amber-700"}`}>
              {comingSoonCount > 0 ? "Showing branded Coming Soon screen to visitors" : "No pages in Coming Soon mode"}
            </p>
          </div>
          <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${quickFilter === "COMING_SOON" ? "bg-black/10 text-slate-950" : "bg-amber-100 text-amber-800 border border-amber-200"}`}>
            <Clock className="w-6 h-6" />
          </div>
        </div>

        {/* Card 3: Live & Publicly Accessible */}
        <div 
          onClick={() => { setQuickFilter("LIVE"); setEffectiveStatusFilter("ALL"); }}
          className={`cursor-pointer p-4 rounded-2xl border transition-all duration-200 shadow-2xs flex items-center justify-between ${
            quickFilter === "LIVE" 
              ? "bg-emerald-600 text-white border-emerald-700 ring-2 ring-emerald-300" 
              : "bg-emerald-50/80 border-emerald-300 text-emerald-950 hover:bg-emerald-100/60"
          }`}
        >
          <div className="space-y-1">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
              <span className={`text-[10px] font-mono uppercase tracking-wider font-bold ${quickFilter === "LIVE" ? "text-white" : "text-emerald-800"}`}>
                Live & Available (OFF)
              </span>
            </div>
            <div className="text-2xl font-serif font-bold flex items-center gap-2">
              <span>{liveCount}</span>
              <span className="text-sm font-sans font-medium opacity-90">Pages Active</span>
            </div>
            <p className={`text-[11px] font-medium ${quickFilter === "LIVE" ? "text-emerald-100" : "text-emerald-700"}`}>
              Fully accessible, searchable, and open to visitors
            </p>
          </div>
          <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${quickFilter === "LIVE" ? "bg-white/20 text-white" : "bg-emerald-100 text-emerald-800 border border-emerald-200"}`}>
            <CheckCircle2 className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Global Home Page Override Banner (Priority Rule Card) */}
      <div className={`p-5 rounded-3xl border-2 transition-all duration-300 shadow-sm ${
        homeOverrideActive 
          ? "bg-gradient-to-r from-amber-500/15 via-rose-500/10 to-amber-500/5 border-amber-400"
          : "bg-gradient-to-r from-emerald-500/10 via-slate-50 to-white border-emerald-300"
      }`}>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div className="space-y-2 max-w-2xl">
            <div className="flex items-center gap-2.5">
              <span className={`w-3.5 h-3.5 rounded-full ${homeOverrideActive ? "bg-rose-600 animate-ping" : "bg-emerald-500"}`} />
              <h2 className="font-serif font-bold text-slate-900 text-lg flex items-center gap-2">
                Home Page — Global Coming Soon Controller
              </h2>
              <span className={`text-xs font-mono font-extrabold px-3 py-1 rounded-full border shadow-2xs ${
                homeOverrideActive
                  ? "bg-rose-600 text-white border-rose-700"
                  : "bg-emerald-600 text-white border-emerald-700"
              }`}>
                {homeOverrideActive ? "🔴 GLOBAL OVERRIDE ACTIVE (ALL SERVICES HIDDEN)" : "🟢 NORMAL MODE (SERVICES RUN INDEPENDENTLY)"}
              </span>
            </div>
            
            <p className="text-xs text-slate-700 leading-relaxed font-medium">
              {homeOverrideActive ? (
                <>
                  <strong className="text-rose-900 font-bold">Global Coming Soon is currently ON:</strong> The Home Page and all covered RE-Services are displaying Coming Soon.
                  <span className="text-slate-900 ml-1.5 font-bold">
                    Special Exception: Contact and About Us pages remain Available because their independent settings override Home.
                  </span>
                  <span className="block mt-2 text-[11px] font-mono text-amber-950 bg-amber-200/60 p-2 rounded-xl border border-amber-300 font-semibold">
                    💡 <strong>Navigation Rule:</strong> When Contact &amp; About Us are Available (OFF) while Coming Soon is active, public website navigation displays <strong>ONLY Home Page, About Us, and Contact</strong> tabs. All service menus and inquiry links are automatically hidden.
                  </span>
                </>
              ) : (
                <>
                  Home Page operates normally. Each of the 10 RE-Services, Contact, and About Us follows its own individual ON/OFF toggle in the table below.
                </>
              )}
            </p>
          </div>

          {homeItem && (
            <div className="flex items-center gap-3 shrink-0 bg-white p-3.5 px-5 rounded-2xl border-2 border-slate-200 shadow-sm">
              <div className="text-right">
                <p className="text-[10px] font-mono text-slate-400 uppercase font-bold">Global Controller</p>
                <p className={`text-xs font-extrabold ${homeItem.isComingSoon ? "text-rose-700" : "text-emerald-700"}`}>
                  {homeItem.isComingSoon ? "🔴 Coming Soon: ON" : "🟢 Live / Active: OFF"}
                </p>
              </div>

              <button
                type="button"
                onClick={() => handleToggle(homeItem)}
                disabled={updatingKey === homeItem.pageKey}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-2 shadow-xs cursor-pointer disabled:opacity-50 ${
                  homeItem.isComingSoon
                    ? "bg-rose-600 hover:bg-rose-700 text-white border border-rose-700 ring-2 ring-rose-200"
                    : "bg-emerald-600 hover:bg-emerald-700 text-white border border-emerald-700 ring-2 ring-emerald-200"
                }`}
                title={homeItem.isComingSoon ? "Turn OFF Global Coming Soon (Restore Normal Mode)" : "Turn ON Global Coming Soon (Hide entire platform)"}
              >
                {updatingKey === homeItem.pageKey ? (
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                ) : homeItem.isComingSoon ? (
                  <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
                ) : (
                  <span className="w-2 h-2 rounded-full bg-white" />
                )}
                <span>{homeItem.isComingSoon ? "Turn OFF (Make Live)" : "Turn ON (Coming Soon)"}</span>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs">
        
        {/* Search Input */}
        <div className="relative flex-1 min-w-[220px]">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search service name, route (/services/...), remarks..."
            className="w-full pl-9 pr-3.5 py-2.5 rounded-xl text-xs bg-slate-50 border border-slate-200 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#D4AF37] transition font-medium"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Filter Dropdowns */}
        <div className="flex items-center gap-2 flex-wrap">
          
          {/* Quick Filter Pill Buttons */}
          <div className="flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200 text-xs font-bold">
            <button
              type="button"
              onClick={() => setQuickFilter("ALL")}
              className={`px-3 py-1.5 rounded-lg transition ${quickFilter === "ALL" ? "bg-white text-slate-900 shadow-2xs" : "text-slate-600 hover:text-slate-900"}`}
            >
              All ({totalCount})
            </button>
            <button
              type="button"
              onClick={() => setQuickFilter("COMING_SOON")}
              className={`px-3 py-1.5 rounded-lg transition flex items-center gap-1 ${quickFilter === "COMING_SOON" ? "bg-amber-500 text-slate-950 shadow-2xs" : "text-amber-800 hover:text-amber-950"}`}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-rose-600" />
              <span>Coming Soon ({comingSoonCount})</span>
            </button>
            <button
              type="button"
              onClick={() => setQuickFilter("LIVE")}
              className={`px-3 py-1.5 rounded-lg transition flex items-center gap-1 ${quickFilter === "LIVE" ? "bg-emerald-600 text-white shadow-2xs" : "text-emerald-800 hover:text-emerald-950"}`}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              <span>Live ({liveCount})</span>
            </button>
          </div>

          {/* Type Filter */}
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="px-3 py-2.5 rounded-xl text-xs bg-slate-50 border border-slate-200 text-slate-700 font-semibold focus:outline-none"
          >
            <option value="ALL">All Categories</option>
            <option value="Home Page">Home Page (1)</option>
            <option value="RE-Service">RE-Services (10)</option>
            <option value="Static Page">Static Pages (2)</option>
            <option value="Public Section">Public Catalog (1)</option>
          </select>
        </div>
      </div>

      {/* Main Coming Soon Management Table */}
      <div className="bg-white border-2 border-slate-200 rounded-3xl overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-100/90 border-b-2 border-slate-200 text-slate-700 font-mono uppercase text-[10px] tracking-wider font-bold">
                <th className="py-4 px-3 text-center w-12">#</th>
                <th className="py-4 px-4 min-w-[220px]">Page / Service Destination</th>
                <th className="py-4 px-3 min-w-[110px]">Type</th>
                <th className="py-4 px-3 min-w-[130px] text-center">Saved Status (Setting)</th>
                <th className="py-4 px-3 min-w-[160px] text-center">Effective Public Status</th>
                <th className="py-4 px-3 min-w-[190px] text-center">ON / OFF Action</th>
                <th className="py-4 px-3 min-w-[120px] text-center">Preview</th>
                <th className="py-4 px-3 min-w-[140px]">Last Updated</th>
                <th className="py-4 px-4 min-w-[180px] text-right">Admin Remarks</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {loading ? (
                <tr>
                  <td colSpan={9} className="py-16 text-center text-slate-500">
                    <RefreshCw className="w-7 h-7 animate-spin text-[#D4AF37] mx-auto mb-3" />
                    <span className="font-semibold text-sm">Loading Coming Soon configurations...</span>
                  </td>
                </tr>
              ) : filteredConfigs.length === 0 ? (
                <tr>
                  <td colSpan={9} className="py-16 text-center text-slate-400 italic">
                    <Clock className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                    <p className="font-bold text-slate-700 text-sm">No matching pages found.</p>
                    <p className="text-xs text-slate-400 mt-1">Try clearing filters or search query.</p>
                  </td>
                </tr>
              ) : (
                filteredConfigs.map((item, index) => {
                  const isUpdating = updatingKey === item.pageKey;
                  const isSpecialOverride = item.pageKey === "contact" || item.pageKey === "about-us";
                  const isEffectiveComingSoon = item.effectiveStatus === true;

                  return (
                    <tr 
                      key={item.id} 
                      className={`transition-colors border-l-4 ${
                        isEffectiveComingSoon 
                          ? "bg-amber-50/50 hover:bg-amber-100/40 border-l-amber-500" 
                          : "bg-white hover:bg-emerald-50/30 border-l-emerald-500"
                      } ${item.pageKey === "home" ? "ring-1 ring-amber-300 font-medium" : ""}`}
                    >
                      {/* 1. Sl. No. */}
                      <td className="py-4 px-3 text-center font-mono font-bold text-slate-400 text-xs">
                        {index + 1}
                      </td>

                      {/* 2. Page / Service Name */}
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-2">
                          <div>
                            <div className="font-bold text-slate-900 text-xs flex items-center gap-1.5">
                              <span>{item.pageName}</span>
                              {item.pageKey === "home" && (
                                <span className="text-[9px] font-mono bg-[#D4AF37] text-slate-950 px-1.5 py-0.2 rounded font-extrabold uppercase">
                                  GLOBAL CONTROLLER
                                </span>
                              )}
                              {isSpecialOverride && (
                                <span className="text-[9px] font-mono bg-blue-100 text-blue-800 border border-blue-300 px-1.5 py-0.2 rounded font-bold" title="Maintains independent setting even if Home Page is ON">
                                  INDEPENDENT OVERRIDE
                                </span>
                              )}
                            </div>
                            <div className="flex items-center gap-1 text-[11px] text-slate-500 font-mono mt-0.5 font-medium">
                              <span>{item.route}</span>
                            </div>
                          </div>
                        </div>
                      </td>

                      {/* 3. Page Type */}
                      <td className="py-4 px-3">
                        <span className={`text-[10px] font-mono font-semibold px-2 py-0.5 rounded-md border ${
                          item.pageType === "Home Page"
                            ? "bg-amber-100 text-amber-900 border-amber-300 font-bold"
                            : item.pageType === "RE-Service"
                            ? "bg-purple-100 text-purple-900 border-purple-300"
                            : item.pageType === "Static Page"
                            ? "bg-blue-100 text-blue-900 border-blue-300"
                            : "bg-slate-100 text-slate-700 border-slate-300"
                        }`}>
                          {item.pageType}
                        </span>
                      </td>

                      {/* 4. Saved Status (Your Setting) */}
                      <td className="py-4 px-3 text-center">
                        <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-mono font-extrabold shadow-2xs border ${
                          item.isComingSoon
                            ? "bg-rose-600 text-white border-rose-700"
                            : "bg-emerald-600 text-white border-emerald-700"
                        }`}>
                          <span className={`w-2 h-2 rounded-full ${item.isComingSoon ? "bg-white animate-pulse" : "bg-white"}`} />
                          {item.isComingSoon ? "🔴 ON" : "🟢 OFF"}
                        </span>
                      </td>

                      {/* 5. Effective Status (What Public Sees) */}
                      <td className="py-4 px-3 text-center">
                        <div className="inline-flex flex-col items-center">
                          {isEffectiveComingSoon ? (
                            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-mono font-extrabold bg-amber-400 text-slate-950 border border-amber-500 shadow-2xs">
                              🔒 COMING SOON
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-mono font-extrabold bg-emerald-100 text-emerald-800 border border-emerald-300 shadow-2xs">
                              <Check className="w-3.5 h-3.5 text-emerald-600" /> LIVE & ACTIVE
                            </span>
                          )}

                          {item.isOverriddenByHome && (
                            <span className="text-[10px] font-mono text-amber-800 mt-1 flex items-center gap-0.5 font-bold" title="Forced into Coming Soon mode by Global Home Page setting">
                              <AlertTriangle className="w-3 h-3 text-amber-600" /> Overridden by Home
                            </span>
                          )}
                          {!isEffectiveComingSoon && isSpecialOverride && homeOverrideActive && (
                            <span className="text-[10px] font-mono text-blue-700 mt-1 flex items-center gap-0.5 font-bold" title="Active despite Home Page Coming Soon being ON">
                              <CheckCircle2 className="w-3 h-3" /> Special Override
                            </span>
                          )}
                        </div>
                      </td>

                      {/* 6. High-Contrast Action Button */}
                      <td className="py-4 px-3 text-center">
                        <button
                          type="button"
                          onClick={() => handleToggle(item)}
                          disabled={isUpdating}
                          className={`w-full py-2 px-3 rounded-xl font-bold text-xs transition flex items-center justify-center gap-2 shadow-xs cursor-pointer disabled:opacity-50 ${
                            item.isComingSoon
                              ? "bg-rose-600 hover:bg-rose-700 text-white border border-rose-700 ring-2 ring-rose-200"
                              : "bg-emerald-600 hover:bg-emerald-700 text-white border border-emerald-700 ring-2 ring-emerald-200"
                          }`}
                          title={`Click to turn Coming Soon ${item.isComingSoon ? "OFF" : "ON"}`}
                        >
                          {isUpdating ? (
                            <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                          ) : item.isComingSoon ? (
                            <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
                          ) : (
                            <span className="w-2 h-2 rounded-full bg-white" />
                          )}
                          <span>{item.isComingSoon ? "Turn OFF (Make Live)" : "Turn ON (Coming Soon)"}</span>
                        </button>
                      </td>

                      {/* 7. Dedicated Live Test Link */}
                      <td className="py-4 px-3 text-center">
                        <a
                          href={item.route}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 shadow-2xs transition"
                          title="Open live page in a new tab to verify how visitors see it right now"
                        >
                          <Eye className="w-3.5 h-3.5 text-slate-500" />
                          <span>View ↗</span>
                        </a>
                      </td>

                      {/* 8. Last Updated */}
                      <td className="py-4 px-3 font-mono text-[11px] text-slate-500">
                        {item.updatedAt ? (
                          <div>
                            <div className="font-semibold text-slate-700">{new Date(item.updatedAt).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })}</div>
                            <div className="text-[10px] text-slate-400">{new Date(item.updatedAt).toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" })}</div>
                          </div>
                        ) : (
                          "Default"
                        )}
                      </td>

                      {/* 9. Remarks & Quick Edit */}
                      <td className="py-4 px-4 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          <span 
                            className="text-[11px] text-slate-600 italic truncate max-w-[140px] font-medium" 
                            title={item.remarks || "No remarks added"}
                          >
                            {item.remarks ? `"${item.remarks}"` : <span className="text-slate-300 font-normal">Add remarks...</span>}
                          </span>
                          <button
                            type="button"
                            onClick={() => openRemarksModal(item)}
                            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200 transition shrink-0"
                            title="Edit Administrative Remarks"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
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

      {/* Remarks Edit Modal */}
      {activeRemarkItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white rounded-3xl p-6 max-w-md w-full shadow-2xl border border-slate-200 animate-in fade-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="font-serif font-bold text-base text-slate-900">
                Edit Remarks: {activeRemarkItem.pageName}
              </h3>
              <button
                type="button"
                onClick={() => setActiveRemarkItem(null)}
                className="text-slate-400 hover:text-slate-600 p-1"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="py-4 space-y-3">
              <p className="text-xs text-slate-500 leading-relaxed font-medium">
                Add administrative context or explanation for why Coming Soon is enabled/disabled on this page.
              </p>
              <textarea
                value={remarkText}
                onChange={(e) => setRemarkText(e.target.value)}
                rows={3}
                placeholder="e.g. Updating pricing matrix and legal templates. Target live: next Monday."
                className="w-full p-3 rounded-xl border border-slate-200 text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-[#D4AF37]"
              />
            </div>

            <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setActiveRemarkItem(null)}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSaveRemark}
                disabled={savingRemark}
                className="px-4 py-2 rounded-xl text-xs font-bold bg-[#D4AF37] hover:bg-[#B89628] text-[#0F172A] shadow-xs disabled:opacity-50"
              >
                {savingRemark ? "Saving..." : "Save Remarks"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Audit History Modal (Super Admin Only) */}
      {isAuditModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white rounded-3xl p-6 max-w-2xl w-full shadow-2xl border border-slate-200 max-h-[85vh] flex flex-col animate-in fade-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100 shrink-0">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-[#D4AF37]/20 border border-[#D4AF37]/40 grid place-items-center text-[#D4AF37]">
                  <History className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-base text-slate-900">
                    Coming Soon Audit History
                  </h3>
                  <p className="text-[10px] font-mono text-[#D4AF37] font-bold uppercase tracking-wider">
                    Super Admin Immutable Trail
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsAuditModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 p-1"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto py-4 space-y-3 pr-1">
              {loadingAudit ? (
                <div className="py-12 text-center text-slate-400">
                  <RefreshCw className="w-5 h-5 animate-spin mx-auto mb-2 text-[#D4AF37]" />
                  <p className="text-xs">Loading audit history...</p>
                </div>
              ) : auditLogs.length === 0 ? (
                <div className="py-12 text-center text-slate-400 italic text-xs">
                  No configuration change events logged yet.
                </div>
              ) : (
                auditLogs.map((log) => {
                  const d = log.details || ({} as any);
                  return (
                    <div key={log.id} className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-xs space-y-1.5">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-slate-900">
                          {d.pageName || d.pageKey}
                        </span>
                        <span className="font-mono text-[10px] text-slate-400">
                          {new Date(log.timestamp).toLocaleString("en-IN")}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-[11px]">
                        <span className="text-slate-500">Changed from</span>
                        <span className="font-mono font-bold px-1.5 py-0.2 rounded bg-slate-200 text-slate-700">
                          {d.previousStatus || "N/A"}
                        </span>
                        <span className="text-slate-500">to</span>
                        <span className={`font-mono font-bold px-1.5 py-0.2 rounded ${
                          d.newStatus === "ON" ? "bg-rose-100 text-rose-800" : "bg-emerald-100 text-emerald-800"
                        }`}>
                          {d.newStatus || "N/A"}
                        </span>
                        <span className="text-slate-400 ml-auto font-medium">by {log.userName}</span>
                      </div>
                      {d.remarks && (
                        <p className="text-[11px] text-slate-600 italic bg-white p-2 rounded-xl border border-slate-200/60">
                          &ldquo;{d.remarks}&rdquo;
                        </p>
                      )}
                    </div>
                  );
                })
              )}
            </div>

            <div className="pt-3 border-t border-slate-100 text-right shrink-0">
              <button
                type="button"
                onClick={() => setIsAuditModalOpen(false)}
                className="px-4 py-2 rounded-xl text-xs font-bold bg-slate-900 text-white hover:bg-slate-800"
              >
                Close Audit History
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
