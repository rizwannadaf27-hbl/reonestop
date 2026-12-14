"use client";

import React, { useState, useEffect } from "react";
import {
  ShieldAlert,
  Database,
  Users,
  Building2,
  CheckCircle2,
  AlertCircle,
  Lock,
  Unlock,
  RefreshCw,
  FlaskConical,
  Briefcase,
  ChevronRight,
} from "lucide-react";

interface SummaryUser {
  id: string;
  customId: string | null;
  name: string;
  email: string;
  phone: string | null;
  role: string;
  isApproved: boolean;
  isSuspended: boolean;
  createdAt: string;
  updatedAt: string;
}

interface SummaryProperty {
  id: string;
  title: string;
  status: string;
  transactionType: string;
  price: number;
  updatedAt: string;
  owner?: { email?: string | null; name?: string | null; role?: string | null } | null;
}

export default function AdminDataModePage() {
  const [mode, setMode] = useState<"DEMO" | "ACTUAL">("DEMO");
  const [isSuperAdmin, setIsSuperAdmin] = useState(false);
  const [updatedAt, setUpdatedAt] = useState<string>("");
  const [updatedByEmail, setUpdatedByEmail] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [switching, setSwitching] = useState(false);
  const [activeTab, setActiveTab] = useState<"logins" | "properties">("logins");
  const [toast, setToast] = useState<{ message: string; type: "success" | "error" } | null>(null);

  const [summary, setSummary] = useState<{
    demoUsersCount: number;
    actualUsersCount: number;
    demoPropertiesCount: number;
    actualPropertiesCount: number;
    demoUsers: SummaryUser[];
    actualUsers: SummaryUser[];
    demoProperties: SummaryProperty[];
    actualProperties: SummaryProperty[];
  } | null>(null);

  const showToast = (message: string, type: "success" | "error" = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 4000);
  };

  const fetchStatus = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/data-mode?summary=true", { cache: "no-store" });
      if (res.ok) {
        const data = await res.json();
        setMode(data.mode === "ACTUAL" ? "ACTUAL" : "DEMO");
        setIsSuperAdmin(Boolean(data.isSuperAdmin));
        setUpdatedAt(data.updatedAt || "");
        setUpdatedByEmail(data.updatedByEmail || null);
        if (data.summary) setSummary(data.summary);
      }
    } catch (err) {
      console.error(err);
      showToast("Failed to load environment data mode.", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStatus();
  }, []);

  const handleSwitchMode = async (nextMode: "DEMO" | "ACTUAL") => {
    if (!isSuperAdmin) {
      showToast("Only Super Admin can switch between Demo and Actual Data modes.", "error");
      return;
    }
    if (nextMode === mode) return;

    setSwitching(true);
    try {
      const res = await fetch("/api/data-mode", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mode: nextMode }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to switch mode");

      setMode(data.mode);
      setUpdatedAt(data.updatedAt);
      setUpdatedByEmail(data.updatedByEmail);
      showToast(data.message || `Switched to ${nextMode} mode.`);
      await fetchStatus();
    } catch (err: any) {
      showToast(err.message || "Error switching mode", "error");
    } finally {
      setSwitching(false);
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center gap-3 py-16 justify-center flex-1">
        <div className="w-8 h-8 border-3 border-[#D4AF37] border-t-transparent rounded-full animate-spin" />
        <p className="text-xs text-slate-500 font-mono">Loading Demo vs Actual separation controls...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6 text-left pb-10 relative">
      {toast && (
        <div
          className={`fixed top-5 right-5 z-50 flex items-center gap-2.5 px-4.5 py-3 rounded-2xl shadow-xl text-xs font-semibold text-white ${
            toast.type === "success" ? "bg-[#0F172A] border border-[#D4AF37]/50" : "bg-red-900 border border-red-500"
          }`}
        >
          {toast.type === "success" ? (
            <CheckCircle2 className="w-4 h-4 text-[#D4AF37]" />
          ) : (
            <AlertCircle className="w-4 h-4 text-red-400" />
          )}
          <span>{toast.message}</span>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-1.5 text-xs text-slate-400 font-medium mb-1">
            <span>Property Setting</span>
            <ChevronRight className="w-3 h-3" />
            <span className="text-[#D4AF37] font-semibold">Demo vs Actual Data</span>
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl text-[#0F172A] font-bold tracking-tight flex items-center gap-2.5">
            <ShieldAlert className="w-7 h-7 text-[#D4AF37]" /> Demo vs Actual Data &amp; Login Control
          </h2>
          <p className="text-xs text-slate-500 mt-1 max-w-2xl leading-relaxed">
            Separate Demo credentials/listings from Actual User, Admin, Owner &amp; Agent records. Switching modes preserves all data safely in PostgreSQL while disabling the inactive dataset and login credentials.
          </p>
        </div>

        <button
          onClick={fetchStatus}
          className="inline-flex items-center gap-1.5 bg-white hover:bg-slate-50 text-[#0F172A] border border-slate-200 font-bold px-3.5 py-2 rounded-xl text-xs transition shadow-2xs cursor-pointer self-start"
        >
          <RefreshCw className="w-3.5 h-3.5 text-slate-400" /> Refresh
        </button>
      </div>

      {/* Super Admin Mode Switcher */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* DEMO MODE CARD */}
        <div
          className={`rounded-2xl border p-5 transition ${
            mode === "DEMO"
              ? "bg-[#0F172A] text-white border-[#D4AF37] shadow-lg"
              : "bg-white text-slate-700 border-slate-200"
          }`}
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3">
              <div
                className={`w-11 h-11 rounded-xl flex items-center justify-center ${
                  mode === "DEMO" ? "bg-[#D4AF37] text-[#0F172A]" : "bg-amber-50 text-amber-700"
                }`}
              >
                <FlaskConical className="w-5 h-5" />
              </div>
              <div>
                <span
                  className={`text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                    mode === "DEMO" ? "bg-emerald-500/20 text-emerald-300" : "bg-slate-100 text-slate-500"
                  }`}
                >
                  {mode === "DEMO" ? "● Currently Active" : "Disabled"}
                </span>
                <h3 className="font-serif text-lg font-bold mt-1">Demo Data &amp; Demo Login</h3>
              </div>
            </div>
          </div>

          <p className={`text-xs mt-3 leading-relaxed ${mode === "DEMO" ? "text-slate-300" : "text-slate-500"}`}>
            Enables seeded Demo properties and Demo quick-fill login credentials. All Actual user, admin, owner, and agent data remains safely saved in the database and is disabled.
          </p>

          <div className="mt-4 pt-4 border-t border-slate-200/20 flex items-center justify-between gap-3">
            <div className="text-[11px] font-mono">
              {summary?.demoUsersCount ?? 0} Demo Logins &bull; {summary?.demoPropertiesCount ?? 0} Demo Listings
            </div>
            <button
              type="button"
              disabled={!isSuperAdmin || switching || mode === "DEMO"}
              onClick={() => handleSwitchMode("DEMO")}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer disabled:opacity-50 ${
                mode === "DEMO"
                  ? "bg-[#D4AF37] text-[#0F172A]"
                  : "bg-[#0F172A] hover:bg-slate-800 text-white"
              }`}
            >
              {mode === "DEMO" ? "Demo Enabled" : switching ? "Switching..." : "Enable Demo Mode"}
            </button>
          </div>
        </div>

        {/* ACTUAL MODE CARD */}
        <div
          className={`rounded-2xl border p-5 transition ${
            mode === "ACTUAL"
              ? "bg-[#0F172A] text-white border-emerald-400 shadow-lg"
              : "bg-white text-slate-700 border-slate-200"
          }`}
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3">
              <div
                className={`w-11 h-11 rounded-xl flex items-center justify-center ${
                  mode === "ACTUAL" ? "bg-emerald-400 text-[#0F172A]" : "bg-emerald-50 text-emerald-700"
                }`}
              >
                <Briefcase className="w-5 h-5" />
              </div>
              <div>
                <span
                  className={`text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                    mode === "ACTUAL" ? "bg-emerald-500/20 text-emerald-300" : "bg-amber-100 text-amber-800"
                  }`}
                >
                  {mode === "ACTUAL" ? "● Currently Active" : "Saved & Disabled"}
                </span>
                <h3 className="font-serif text-lg font-bold mt-1">Actual User / Owner / Agent Data</h3>
              </div>
            </div>
          </div>

          <p className={`text-xs mt-3 leading-relaxed ${mode === "ACTUAL" ? "text-slate-300" : "text-slate-500"}`}>
            Enables live Actual user, admin, owner, and agent updated data and logins. Demo listings and Demo login credentials are automatically disabled and hidden.
          </p>

          <div className="mt-4 pt-4 border-t border-slate-200/20 flex items-center justify-between gap-3">
            <div className="text-[11px] font-mono">
              {summary?.actualUsersCount ?? 0} Actual Logins &bull; {summary?.actualPropertiesCount ?? 0} Actual Listings
            </div>
            <button
              type="button"
              disabled={!isSuperAdmin || switching || mode === "ACTUAL"}
              onClick={() => handleSwitchMode("ACTUAL")}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer disabled:opacity-50 ${
                mode === "ACTUAL"
                  ? "bg-emerald-400 text-[#0F172A]"
                  : "bg-emerald-600 hover:bg-emerald-700 text-white"
              }`}
            >
              {mode === "ACTUAL" ? "Actual Data Enabled" : switching ? "Switching..." : "Enable Actual Data"}
            </button>
          </div>
        </div>
      </div>

      {updatedAt && (
        <div className="text-[11px] text-slate-400 font-mono">
          Last mode update: {new Date(updatedAt).toLocaleString("en-IN")}
          {updatedByEmail ? ` by ${updatedByEmail}` : ""}
        </div>
      )}

      {/* Separation Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 pb-3">
        <button
          type="button"
          onClick={() => setActiveTab("logins")}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer inline-flex items-center gap-1.5 ${
            activeTab === "logins"
              ? "bg-[#0F172A] text-white"
              : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50"
          }`}
        >
          <Users className="w-3.5 h-3.5 text-[#D4AF37]" />
          Login Information Separation
        </button>
        <button
          type="button"
          onClick={() => setActiveTab("properties")}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer inline-flex items-center gap-1.5 ${
            activeTab === "properties"
              ? "bg-[#0F172A] text-white"
              : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50"
          }`}
        >
          <Building2 className="w-3.5 h-3.5 text-[#D4AF37]" />
          Property Data Separation
        </button>
      </div>

      {/* LOGINS SEPARATION */}
      {activeTab === "logins" && summary && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Demo Logins */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3 shadow-2xs">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h4 className="font-serif text-base font-bold text-[#0F172A]">Demo Login Accounts</h4>
                <p className="text-[11px] text-slate-500">Seeded demonstration credentials</p>
              </div>
              <span
                className={`text-[10px] font-bold font-mono px-2.5 py-1 rounded-full inline-flex items-center gap-1 ${
                  mode === "DEMO" ? "bg-emerald-50 text-emerald-700 border border-emerald-200" : "bg-red-50 text-red-700 border border-red-200"
                }`}
              >
                {mode === "DEMO" ? <Unlock className="w-3 h-3" /> : <Lock className="w-3 h-3" />}
                {mode === "DEMO" ? "ENABLED" : "DISABLED"}
              </span>
            </div>

            <div className="space-y-2 max-h-96 overflow-y-auto pr-1">
              {summary.demoUsers.map((u) => (
                <div key={u.id} className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center justify-between gap-2">
                  <div>
                    <div className="text-xs font-bold text-[#0F172A]">{u.name}</div>
                    <div className="text-[11px] text-slate-500 font-mono">{u.email}</div>
                  </div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-amber-100 text-amber-800 uppercase">
                    {u.role}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Actual Logins */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3 shadow-2xs">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h4 className="font-serif text-base font-bold text-[#0F172A]">Actual User / Admin / Owner / Agent Logins</h4>
                <p className="text-[11px] text-slate-500">Live registered &amp; updated accounts</p>
              </div>
              <span
                className={`text-[10px] font-bold font-mono px-2.5 py-1 rounded-full inline-flex items-center gap-1 ${
                  mode === "ACTUAL" ? "bg-emerald-50 text-emerald-700 border border-emerald-200" : "bg-amber-50 text-amber-700 border border-amber-200"
                }`}
              >
                {mode === "ACTUAL" ? <Unlock className="w-3 h-3" /> : <Lock className="w-3 h-3" />}
                {mode === "ACTUAL" ? "ENABLED" : "SAVED & DISABLED"}
              </span>
            </div>

            {summary.actualUsers.length === 0 ? (
              <p className="text-xs text-slate-400 py-6 text-center">No actual non-demo user accounts registered yet.</p>
            ) : (
              <div className="space-y-2 max-h-96 overflow-y-auto pr-1">
                {summary.actualUsers.map((u) => (
                  <div key={u.id} className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center justify-between gap-2">
                    <div>
                      <div className="text-xs font-bold text-[#0F172A]">{u.name}</div>
                      <div className="text-[11px] text-slate-500 font-mono">
                        {u.email} {u.customId ? `• ${u.customId}` : ""}
                      </div>
                    </div>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-slate-200 text-slate-700 uppercase">
                      {u.role}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* PROPERTIES SEPARATION */}
      {activeTab === "properties" && summary && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Demo Properties */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3 shadow-2xs">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h4 className="font-serif text-base font-bold text-[#0F172A]">Demo Property Data ({summary.demoPropertiesCount})</h4>
                <p className="text-[11px] text-slate-500">Seeded demo listings</p>
              </div>
              <span
                className={`text-[10px] font-bold font-mono px-2.5 py-1 rounded-full ${
                  mode === "DEMO" ? "bg-emerald-50 text-emerald-700 border border-emerald-200" : "bg-red-50 text-red-700 border border-red-200"
                }`}
              >
                {mode === "DEMO" ? "ENABLED" : "DISABLED"}
              </span>
            </div>

            <div className="space-y-2 max-h-96 overflow-y-auto pr-1">
              {summary.demoProperties.map((p) => (
                <div key={p.id} className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-[#0F172A] truncate">{p.title}</div>
                    <div className="text-[11px] text-slate-500">
                      {p.transactionType} &bull; {p.owner?.name || "Demo"}
                    </div>
                  </div>
                  <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-md bg-slate-200 text-slate-700 shrink-0">
                    {p.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Actual Properties */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3 shadow-2xs">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h4 className="font-serif text-base font-bold text-[#0F172A]">Actual Updated Property Data ({summary.actualPropertiesCount})</h4>
                <p className="text-[11px] text-slate-500">Live user / owner / agent / admin listings</p>
              </div>
              <span
                className={`text-[10px] font-bold font-mono px-2.5 py-1 rounded-full ${
                  mode === "ACTUAL" ? "bg-emerald-50 text-emerald-700 border border-emerald-200" : "bg-amber-50 text-amber-700 border border-amber-200"
                }`}
              >
                {mode === "ACTUAL" ? "ENABLED" : "SAVED & DISABLED"}
              </span>
            </div>

            {summary.actualProperties.length === 0 ? (
              <p className="text-xs text-slate-400 py-6 text-center">No actual non-demo properties created yet.</p>
            ) : (
              <div className="space-y-2 max-h-96 overflow-y-auto pr-1">
                {summary.actualProperties.map((p) => (
                  <div key={p.id} className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-[#0F172A] truncate">{p.title}</div>
                      <div className="text-[11px] text-slate-500">
                        {p.transactionType} &bull; {p.owner?.name || "Admin/Owner"}
                      </div>
                    </div>
                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800 shrink-0">
                      {p.status}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
