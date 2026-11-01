"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { 
  Sparkles, Clock, ArrowRight, ShieldCheck, 
  PhoneCall, Building2, ExternalLink, ShieldAlert,
  ChevronRight, ArrowLeft
} from "lucide-react";
import { Logo } from "@/components/ui/Logo";

interface ComingSoonViewProps {
  pageKey: string;
  pageName: string;
  pageType?: string;
  isHomeOverride?: boolean;
  customMessage?: string | null;
  route?: string;
}

export default function ComingSoonView({
  pageKey,
  pageName,
  pageType = "RE-Service",
  isHomeOverride = false,
  customMessage,
  route,
}: ComingSoonViewProps) {
  const [isAdmin, setIsAdmin] = useState(false);
  const [availableLinks, setAvailableLinks] = useState<{ contact: boolean; about: boolean; home: boolean }>({
    contact: true,
    about: true,
    home: true,
  });

  useEffect(() => {
    // Check if current user is admin
    async function checkAdminAndLinks() {
      try {
        const [authRes, statusRes] = await Promise.all([
          fetch("/api/auth/me").catch(() => null),
          fetch("/api/coming-soon/status", { cache: "no-store" }).catch(() => null),
        ]);

        if (authRes && authRes.ok) {
          const authData = await authRes.json();
          if (authData?.user?.role === "ADMIN") {
            setIsAdmin(true);
          }
        }

        if (statusRes && statusRes.ok) {
          const statusData = await statusRes.json();
          const statuses = statusData.statuses || {};
          setAvailableLinks({
            contact: statuses["contact"]?.effective === false,
            about: statuses["about-us"]?.effective === false,
            home: true, // Always visible as Home Page tab
          });
        }
      } catch (e) {
        // Fallback default
      }
    }
    checkAdminAndLinks();
  }, [pageKey, isHomeOverride]);

  // Dynamic message based on service or global mode
  const getDisplayMessage = () => {
    if (customMessage) return customMessage;

    if (pageKey === "home" || isHomeOverride) {
      return "RE OneStopPage is curating an enhanced real estate experience. Our platform is temporarily unavailable while we prepare exclusive listings, advanced verified workflows, and premium proptech services.";
    }

    switch (pageKey) {
      case "buying":
        return "Our Buying Desk is currently being curated with verified premium residential, commercial, and land listings. We are preparing a seamless search and requirement-matching experience for you.";
      case "selling":
        return "Our Property Selling & Listing Portal is undergoing system upgrades. We are preparing an advanced direct-seller dashboard with verified buyer cross-checking.";
      case "renting":
        return "Our Rental Marketplace is currently being updated with verified homes, apartments, and commercial rental spaces. Full inventory will be available shortly.";
      case "leasing":
        return "Our Corporate & Long-Term Leasing Desk is preparing verified commercial, industrial, and retail options tailored for enterprises and institutions.";
      case "pg-sharing":
        return "Our PG & Co-Living Desk is being upgraded with verified paying guest accommodations, room sharing spaces, and student housing.";
      case "maintenance":
        return "Our Property Maintenance & Renovation Services desk is onboarding certified technicians, painters, electricians, and plumbers.";
      case "inspection":
        return "Our Structural & Safety Property Audit Desk is preparing standardized physical inspection checklists and certified engineer reports.";
      case "document-drafting":
        return "Our Legal Document Drafting Portal is preparing automated deed templates, rental agreements, and MoU agreements overseen by certified advocates.";
      case "documentation":
        return "Our Registration & Revenue Paperwork Facilitation Desk is preparing end-to-end stamp duty and khata transfer workflows.";
      case "legal-reference":
        return "Our Title Verification & Legal Counsel Network is preparing direct access to certified real estate advocates and legal title opinions.";
      case "properties":
        return "Our Property Catalog is undergoing routine catalog synchronization. Verified listings will be available shortly.";
      case "contact":
        return "Our Contact Support Center is temporarily undergoing scheduled maintenance. Please visit us again shortly.";
      case "about-us":
        return "Our Company Profile and Leadership showcase is being updated with our latest milestones and corporate announcements.";
      default:
        return "This section is temporarily unavailable while our team prepares enhanced features and services. Please check back shortly.";
    }
  };

  return (
    <div className="min-h-screen bg-[#070D1D] text-slate-100 flex flex-col justify-between selection:bg-[#D4AF37] selection:text-[#0F172A] relative overflow-hidden font-sans">
      
      {/* Decorative Gold & Navy Background Blobs */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gradient-to-b from-[#D4AF37]/10 via-[#1E293B]/20 to-transparent blur-[140px] pointer-events-none rounded-full" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[350px] bg-[#1E3A8A]/10 blur-[130px] pointer-events-none rounded-full" />

      {/* Admin Notice Banner (Only displayed if current user is logged-in Admin) */}
      {isAdmin && (
        <div className="relative z-30 bg-[#D4AF37]/15 border-b border-[#D4AF37]/30 text-[#D4AF37] px-4 py-2.5 text-xs font-mono font-bold flex items-center justify-between gap-3 shadow-md backdrop-blur-md">
          <div className="flex items-center gap-2 max-w-3xl">
            <ShieldAlert className="w-4 h-4 shrink-0 text-[#D4AF37]" />
            <span>
              [Admin Preview Mode] This page is currently set to <strong>Coming Soon</strong>. Normal users and visitors cannot access this content.
            </span>
          </div>
          <Link
            href="/admin/coming-soon"
            className="shrink-0 px-3 py-1 bg-[#D4AF37] hover:bg-[#B89628] text-[#070D1D] rounded-xl text-[11px] font-bold transition flex items-center gap-1 shadow-sm"
          >
            <span>Manage Settings</span>
            <ExternalLink className="w-3 h-3" />
          </Link>
        </div>
      )}

      {/* Top Header Bar */}
      <header className="relative z-20 w-full max-w-6xl mx-auto px-6 py-8 flex items-center justify-between border-b border-slate-800/80">
        <Logo theme="dark" />

        <div className="flex items-center gap-2 sm:gap-3">
          {availableLinks.home && (
            <Link
              href="/"
              className={`text-xs font-bold transition px-4 py-2 rounded-xl ${
                pageKey === "home"
                  ? "bg-white/15 text-white border border-white/20 shadow-xs"
                  : "text-slate-300 hover:text-white hover:bg-slate-800/60"
              }`}
            >
              Home Page
            </Link>
          )}
          {availableLinks.about && (
            <Link
              href="/about"
              className={`text-xs font-bold transition px-4 py-2 rounded-xl ${
                pageKey === "about-us"
                  ? "bg-white/15 text-white border border-white/20 shadow-xs"
                  : "text-slate-300 hover:text-white hover:bg-slate-800/60"
              }`}
            >
              About Us
            </Link>
          )}
          {availableLinks.contact && (
            <Link
              href="/contact"
              className={`text-xs font-bold transition px-4 py-2 rounded-xl shadow-xs ${
                pageKey === "contact"
                  ? "text-[#070D1D] bg-[#D4AF37] ring-2 ring-[#D4AF37]/50"
                  : "text-[#070D1D] bg-[#D4AF37] hover:bg-[#C29E2E]"
              }`}
            >
              Contact
            </Link>
          )}
        </div>
      </header>

      {/* Hero Content Section */}
      <main className="relative z-20 flex-1 flex items-center justify-center px-6 py-16">
        <div className="max-w-3xl mx-auto text-center space-y-6">
          
          {/* Status Pill */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[#D4AF37] text-xs font-mono font-bold tracking-widest uppercase shadow-xs">
            <Clock className="w-3.5 h-3.5 animate-pulse" />
            <span>
              {pageKey === "home" || isHomeOverride ? "System Notice • Coming Soon" : `${pageType} • Coming Soon`}
            </span>
          </div>

          {/* Heading */}
          <h1 className="font-serif text-4xl sm:text-6xl font-extrabold tracking-tight text-white leading-tight">
            {pageKey === "home" || isHomeOverride ? (
              <>
                Preparing Something <br className="hidden sm:inline" />
                <span className="text-[#D4AF37] italic font-normal">Extraordinary</span> For You.
              </>
            ) : (
              <>
                {pageName} <br className="hidden sm:inline" />
                <span className="text-[#D4AF37] italic font-normal">Coming Soon.</span>
              </>
            )}
          </h1>

          {/* Message */}
          <p className="text-slate-300 text-sm sm:text-base md:text-lg font-light leading-relaxed max-w-2xl mx-auto">
            {getDisplayMessage()}
          </p>

          {/* Gold Decorative Divider */}
          <div className="flex items-center justify-center gap-2 pt-2">
            <span className="w-12 h-[1px] bg-gradient-to-r from-transparent to-[#D4AF37]/60" />
            <Sparkles className="w-4 h-4 text-[#D4AF37]" />
            <span className="w-12 h-[1px] bg-gradient-to-l from-transparent to-[#D4AF37]/60" />
          </div>

          {/* Action Navigation Options (Only accessible pages) */}
          <div className="pt-6 flex flex-wrap items-center justify-center gap-4">
            {availableLinks.contact && (
              <Link
                href="/contact"
                className="px-6 py-3.5 rounded-2xl bg-[#D4AF37] hover:bg-[#C29E2E] text-[#070D1D] font-bold text-xs sm:text-sm transition flex items-center gap-2 shadow-lg shadow-[#D4AF37]/20 group"
              >
                <PhoneCall className="w-4 h-4" />
                <span>Contact Our Help Desk</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            )}

            {availableLinks.about && (
              <Link
                href="/about"
                className="px-6 py-3.5 rounded-2xl bg-slate-900/90 hover:bg-slate-800 text-slate-200 hover:text-white border border-slate-700/80 font-bold text-xs sm:text-sm transition flex items-center gap-2 backdrop-blur-sm"
              >
                <Building2 className="w-4 h-4 text-[#D4AF37]" />
                <span>Learn About RE OneStopPage</span>
              </Link>
            )}

            {availableLinks.home && (
              <Link
                href="/"
                className="px-6 py-3.5 rounded-2xl bg-slate-900/90 hover:bg-slate-800 text-slate-200 hover:text-white border border-slate-700/80 font-bold text-xs sm:text-sm transition flex items-center gap-2 backdrop-blur-sm"
              >
                <ArrowLeft className="w-4 h-4 text-slate-400" />
                <span>Return to Home</span>
              </Link>
            )}
          </div>

          {/* Trust Footnote */}
          <div className="pt-8 flex items-center justify-center gap-2 text-slate-500 text-xs">
            <ShieldCheck className="w-4 h-4 text-[#D4AF37]/80" />
            <span>RE OneStopPage • Certified Real Estate &amp; Legal Advisory Ecosystem</span>
          </div>

        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-20 w-full max-w-6xl mx-auto px-6 py-6 border-t border-slate-900 text-center text-xs text-slate-500">
        <p>© {new Date().getFullYear()} RE OneStopPage. All rights reserved.</p>
      </footer>

    </div>
  );
}
