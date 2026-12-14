"use client";

import React, { useState, useEffect } from "react";
import {
  KeyRound,
  Eye,
  EyeOff,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  Lock,
  Unlock,
  ChevronRight,
} from "lucide-react";

export default function AdminSecurityPage() {
  const [adminInfo, setAdminInfo] = useState<{
    name: string;
    email: string;
    isSuperAdmin: boolean;
  } | null>(null);

  const [showAdminPasswordOnMainLogin, setShowAdminPasswordOnMainLogin] = useState(false);
  const [visibilityUpdatedAt, setVisibilityUpdatedAt] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [toggling, setToggling] = useState(false);

  const [form, setForm] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const [toast, setToast] = useState<{ message: string; type: "success" | "error" } | null>(null);

  const showToast = (message: string, type: "success" | "error" = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 4000);
  };

  useEffect(() => {
    async function loadSecurity() {
      try {
        const res = await fetch("/api/admin/security", { cache: "no-store" });
        if (res.ok) {
          const data = await res.json();
          setAdminInfo(data.admin || null);
          setShowAdminPasswordOnMainLogin(Boolean(data.showAdminPasswordOnMainLogin));
          setVisibilityUpdatedAt(data.updatedAt || null);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    loadSecurity();
  }, []);

  const handlePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault();
    if (form.newPassword.length < 8) {
      showToast("New password must be at least 8 characters long.", "error");
      return;
    }
    if (form.newPassword !== form.confirmPassword) {
      showToast("New password and confirmation do not match.", "error");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/admin/security", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to update password");

      showToast(data.message || "Password updated successfully!");
      setForm({ currentPassword: "", newPassword: "", confirmPassword: "" });
    } catch (err: any) {
      showToast(err.message || "Error updating password", "error");
    } finally {
      setSubmitting(false);
    }
  };

  const handleToggleVisibility = async () => {
    const nextVal = !showAdminPasswordOnMainLogin;
    setToggling(true);
    try {
      const res = await fetch("/api/admin/security", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ showAdminPasswordOnMainLogin: nextVal }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to update visibility setting");

      setShowAdminPasswordOnMainLogin(nextVal);
      setVisibilityUpdatedAt(data.updatedAt || new Date().toISOString());
      showToast(data.message || "Visibility setting updated.");
    } catch (err: any) {
      showToast(err.message || "Error updating visibility", "error");
    } finally {
      setToggling(false);
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center gap-3 py-16 justify-center flex-1">
        <div className="w-8 h-8 border-3 border-[#D4AF37] border-t-transparent rounded-full animate-spin" />
        <p className="text-xs text-slate-500 font-mono">Loading admin security settings...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6 text-left pb-10 relative max-w-4xl">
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
      <div>
        <div className="flex items-center gap-1.5 text-xs text-slate-400 font-medium mb-1">
          <span>Admin Portal</span>
          <ChevronRight className="w-3 h-3" />
          <span className="text-[#D4AF37] font-semibold">Admin Security &amp; Password</span>
        </div>
        <h2 className="font-serif text-2xl sm:text-3xl text-[#0F172A] font-bold tracking-tight flex items-center gap-2.5">
          <KeyRound className="w-7 h-7 text-[#D4AF37]" /> Admin Security &amp; Password
        </h2>
        <p className="text-xs text-slate-500 mt-1 max-w-2xl leading-relaxed">
          Change your own Administrator password and control whether the Admin password is visible on the main login pages.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* 1. CHANGE OWN ADMIN PASSWORD */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-2xs space-y-5">
          <div className="border-b border-slate-100 pb-3">
            <h3 className="font-serif text-lg font-bold text-[#0F172A] flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-[#D4AF37]" /> Change My Password
            </h3>
            {adminInfo && (
              <p className="text-xs text-slate-500 mt-1">
                Signed in as <strong className="text-[#0F172A]">{adminInfo.name}</strong> ({adminInfo.email})
              </p>
            )}
          </div>

          <form onSubmit={handlePasswordChange} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1.5">Current Password *</label>
              <div className="relative">
                <input
                  type={showCurrent ? "text" : "password"}
                  required
                  value={form.currentPassword}
                  onChange={(e) => setForm((prev) => ({ ...prev, currentPassword: e.target.value }))}
                  placeholder="Enter current password"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-3.5 pr-10 py-2.5 text-xs focus:outline-none focus:border-[#D4AF37]"
                />
                <button
                  type="button"
                  onClick={() => setShowCurrent((s) => !s)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
                >
                  {showCurrent ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1.5">New Password * (min 8 chars)</label>
              <div className="relative">
                <input
                  type={showNew ? "text" : "password"}
                  required
                  minLength={8}
                  value={form.newPassword}
                  onChange={(e) => setForm((prev) => ({ ...prev, newPassword: e.target.value }))}
                  placeholder="Enter new password"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-3.5 pr-10 py-2.5 text-xs focus:outline-none focus:border-[#D4AF37]"
                />
                <button
                  type="button"
                  onClick={() => setShowNew((s) => !s)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
                >
                  {showNew ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1.5">Confirm New Password *</label>
              <input
                type={showNew ? "text" : "password"}
                required
                minLength={8}
                value={form.confirmPassword}
                onChange={(e) => setForm((prev) => ({ ...prev, confirmPassword: e.target.value }))}
                placeholder="Re-enter new password"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:border-[#D4AF37]"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-[#0F172A] hover:bg-slate-800 text-white font-bold text-xs py-3 rounded-xl transition shadow-xs cursor-pointer disabled:opacity-50"
            >
              {submitting ? "Updating Password..." : "Update My Password"}
            </button>
          </form>
        </div>

        {/* 2. MAIN LOGIN PASSWORD VISIBILITY CONTROL */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-2xs flex flex-col justify-between space-y-5">
          <div className="space-y-4">
            <div className="border-b border-slate-100 pb-3 flex items-center justify-between gap-2">
              <div>
                <h3 className="font-serif text-lg font-bold text-[#0F172A]">Main Login Password Visibility</h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Control whether the Admin password is shown or auto-filled on main login pages.
                </p>
              </div>
              <span
                className={`text-[10px] font-mono font-bold px-2.5 py-1 rounded-full shrink-0 inline-flex items-center gap-1 ${
                  showAdminPasswordOnMainLogin
                    ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                    : "bg-slate-100 text-slate-600 border border-slate-200"
                }`}
              >
                {showAdminPasswordOnMainLogin ? <Unlock className="w-3 h-3" /> : <Lock className="w-3 h-3" />}
                {showAdminPasswordOnMainLogin ? "VISIBLE" : "HIDDEN"}
              </span>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-2 text-xs text-slate-600 leading-relaxed">
              <p>
                <strong>When Enabled:</strong> The Admin password is visible and can be auto-filled on{" "}
                <code className="text-[#0F172A] font-mono">/auth/login</code> and{" "}
                <code className="text-[#0F172A] font-mono">/admin/login</code> (when Demo Mode is active).
              </p>
              <p>
                <strong>When Disabled:</strong> The Admin password is completely hidden (shown as{" "}
                <code className="font-mono">••••••••</code>) and never returned by public login endpoints.
              </p>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 space-y-3">
            {visibilityUpdatedAt && (
              <p className="text-[11px] font-mono text-slate-400">
                Last updated: {new Date(visibilityUpdatedAt).toLocaleString("en-IN")}
              </p>
            )}
            <button
              type="button"
              disabled={toggling}
              onClick={handleToggleVisibility}
              className={`w-full py-3 px-4 rounded-xl text-xs font-bold transition cursor-pointer disabled:opacity-50 ${
                showAdminPasswordOnMainLogin
                  ? "bg-red-50 text-red-700 border border-red-200 hover:bg-red-100"
                  : "bg-[#D4AF37] text-[#0F172A] hover:bg-amber-500 shadow-xs"
              }`}
            >
              {toggling
                ? "Updating..."
                : showAdminPasswordOnMainLogin
                ? "Disable & Hide Password on Main Login Page"
                : "Enable & Show Password on Main Login Page"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
