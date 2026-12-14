"use client";

import React, { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ShieldAlert, Lock, Mail, Eye, EyeOff, ArrowLeft, Sparkles, CheckCircle2, AlertCircle } from "lucide-react";

function AdminLoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl") || searchParams.get("redirect") || "/admin/analytics";
  const urlError = searchParams.get("error");

  const [form, setForm] = useState({
    email: "",
    password: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(urlError || "");
  const [autoFilled, setAutoFilled] = useState(false);
  const [demoLoginEnabled, setDemoLoginEnabled] = useState(true);
  const [showAdminPassword, setShowAdminPassword] = useState(false);
  const [adminDemoPassword, setAdminDemoPassword] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/data-mode", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data && typeof data.demoLoginEnabled === "boolean") {
          setDemoLoginEnabled(data.demoLoginEnabled);
        }
        if (data && typeof data.showAdminPasswordOnMainLogin === "boolean") {
          setShowAdminPassword(data.showAdminPasswordOnMainLogin);
        }
        if (data && typeof data.adminDemoPassword === "string") {
          setAdminDemoPassword(data.adminDemoPassword);
        } else {
          setAdminDemoPassword(null);
        }
      })
      .catch(() => {});
  }, []);

  const handleFillDemo = () => {
    setForm({
      email: "admin@rentahouse.in",
      password: showAdminPassword && adminDemoPassword ? adminDemoPassword : "",
    });
    setError("");
    setAutoFilled(true);
    setTimeout(() => setAutoFilled(false), 3000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Authentication failed. Invalid administrator credentials.");
        return;
      }

      if (data.user?.role !== "ADMIN") {
        setError("Access restricted. The account provided does not have Administrator privileges.");
        return;
      }

      // Successful admin login: redirect to destination
      router.push(callbackUrl);
      router.refresh();
    } catch {
      setError("Network connection error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-[#0B132B] to-[#060C1B] flex flex-col items-center justify-center px-4 py-12 text-slate-200">
      
      {/* Return to home link */}
      <div className="w-full max-w-md mb-6">
        <Link 
          href="/" 
          className="inline-flex items-center gap-2 text-xs font-mono text-slate-400 hover:text-white transition"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Return to Public Marketplace
        </Link>
      </div>

      <div className="w-full max-w-md bg-[#0F172A]/90 border border-slate-800 rounded-3xl shadow-2xl p-8 backdrop-blur-md relative overflow-hidden">
        
        {/* Top Gold Accent Bar */}
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-amber-500 via-[#D4AF37] to-amber-300"></div>

        {/* Portal Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-[#D4AF37]/20 border border-[#D4AF37]/40 text-[#D4AF37] mb-4 shadow-lg">
            <ShieldAlert className="w-7 h-7 text-[#D4AF37]" />
          </div>

          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/30 text-[#D4AF37] text-[10px] font-mono font-bold tracking-widest uppercase mb-2">
            <Sparkles className="w-3 h-3 text-[#D4AF37]" /> Restricted Admin Portal
          </div>

          <h1 className="font-serif text-2xl font-bold text-white tracking-tight">
            Administrator Sign In
          </h1>
          <p className="text-xs text-slate-400 mt-1 max-w-xs mx-auto">
            RE OneStop Operations Desk &bull; Property Verification &amp; Requirements Desk
          </p>
        </div>

        {/* Error Notification */}
        {error && (
          <div className="mb-6 p-4 rounded-2xl bg-red-950/60 border border-red-800/80 text-red-300 text-xs flex items-start gap-2.5 animate-in fade-in">
            <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-xs font-mono font-semibold uppercase tracking-wider text-slate-300 mb-2">
              Admin Email Address
            </label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
                placeholder="admin@rentahouse.in"
                className="w-full bg-slate-900/90 border border-slate-700/80 rounded-xl pl-10 pr-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37]/50 transition"
              />
            </div>
          </div>

          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="block text-xs font-mono font-semibold uppercase tracking-wider text-slate-300">
                Password
              </label>
            </div>
            <div className="relative">
              <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <input
                type={showPassword ? "text" : "password"}
                required
                value={form.password}
                onChange={(e) => setForm((prev) => ({ ...prev, password: e.target.value }))}
                placeholder="••••••••"
                className="w-full bg-slate-900/90 border border-slate-700/80 rounded-xl pl-10 pr-11 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37]/50 transition"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-amber-500 via-[#D4AF37] to-yellow-500 hover:from-amber-600 hover:to-yellow-600 text-slate-950 font-bold text-xs uppercase tracking-wider transition shadow-lg flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
          >
            {loading ? (
              <>
                <div className="w-4 h-4 border-2 border-slate-950 border-t-transparent rounded-full animate-spin"></div>
                <span>Authenticating Admin...</span>
              </>
            ) : (
              <>
                <ShieldAlert className="w-4 h-4" />
                <span>Enter Admin Portal</span>
              </>
            )}
          </button>
        </form>

        {/* Quick Demo Credentials Autofill Helper (Hidden when Actual Data Mode is active) */}
        <div className="mt-6 pt-5 border-t border-slate-800 text-center">
          {demoLoginEnabled ? (
            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-4 text-left">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400">
                  Default Admin Credentials
                </span>
                <button
                  type="button"
                  onClick={handleFillDemo}
                  className="text-[10px] font-bold text-[#D4AF37] hover:underline cursor-pointer"
                >
                  {autoFilled ? "✓ Credentials Filled!" : "Auto-fill"}
                </button>
              </div>
              <div className="text-xs font-mono text-slate-300 space-y-1">
                <div>Email: <span className="text-[#D4AF37]">admin@rentahouse.in</span></div>
                <div>
                  Password:{" "}
                  {showAdminPassword && adminDemoPassword ? (
                    <span className="text-slate-300">{adminDemoPassword}</span>
                  ) : (
                    <span className="text-slate-500">•••••••• (Hidden by Admin)</span>
                  )}
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-emerald-950/40 border border-emerald-800/60 rounded-2xl p-3.5 text-left">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-emerald-400 block">
                Actual Data Mode Active
              </span>
              <p className="text-[11px] text-slate-400 mt-1">
                Demo login auto-fill is disabled. Sign in with your Administrator credentials.
              </p>
            </div>
          )}

          <div className="mt-4 text-xs text-slate-500">
            Regular buyer or seller?{" "}
            <Link href="/auth/login" className="text-slate-300 hover:text-white underline">
              Sign in to user account
            </Link>
          </div>
        </div>

      </div>

      <div className="mt-8 text-center text-xs text-slate-600 font-mono">
        RE OneStopPage Security &bull; End-to-End Encrypted Session
      </div>

    </div>
  );
}

export default function AdminLoginPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-slate-950 flex items-center justify-center text-slate-400 font-mono text-xs">
          Loading Admin Portal...
        </div>
      }
    >
      <AdminLoginForm />
    </Suspense>
  );
}
