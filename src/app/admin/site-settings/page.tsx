"use client";

import React from "react";
import Link from "next/link";
import { 
  Sliders, FileText, PhoneCall, Sparkles, ArrowRight, ExternalLink, 
  CheckCircle2, ShieldCheck, Layers, Eye, Clock, Megaphone, Home
} from "lucide-react";

export default function HomePageSettingsHubPage() {
  const cmsPages = [
    {
      id: "home",
      name: "Home Page",
      path: "/admin/site-settings/home",
      publicUrl: "/",
      icon: Home,
      tag: "Main Landing Page",
      description: "Edit every section of the main Home page including Hero text, 4 sector pictures, city cover images, section headings, Why Choose Us, testimonials, and CTA.",
      features: [
        "Hero title, tagline, subtitle & CTA text",
        "4 Hero sector cards (text & image upload)",
        "City cover images & section headings",
        "Why Choose Us & Testimonials editor",
        "Auto-hides property headings when empty",
      ],
      badgeColor: "bg-amber-50 text-amber-800 border-amber-200",
    },
    {
      id: "about",
      name: "About Us",
      path: "/admin/site-settings/about",
      publicUrl: "/about",
      icon: FileText,
      tag: "Company Overview",
      description: "Manage the hero message, company statistics tabs, our story narrative with photo upload, and core values with dynamic card count (2 to 6).",
      features: [
        "Reduced Hero height (~1/3 reduction)",
        "4 key statistics tabs (Numbers, Labels & Icons)",
        "Our Story narrative & custom image upload",
        "Dynamic Core Values (min 2, max 6 cards)",
        "Bottom promotional call-to-action section",
      ],
      badgeColor: "bg-blue-50 text-blue-700 border-blue-200",
    },
    {
      id: "contact",
      name: "Contact",
      path: "/admin/site-settings/contact",
      publicUrl: "/contact",
      icon: PhoneCall,
      tag: "Direct Support & Inquiries",
      description: "Configure direct telephone helplines, support email desk, structured headquarters office address, privacy guarantee, and contact form header.",
      features: [
        "Reduced Hero height (~50% reduction)",
        "Direct helpline phone & operating hours",
        "Support email desk & SLA response note",
        "Corporate headquarters address breakdown",
        "Send message form title & description",
      ],
      badgeColor: "bg-emerald-50 text-emerald-700 border-emerald-200",
    },
    {
      id: "inquire",
      name: "Inquire",
      path: "/admin/site-settings/inquire",
      publicUrl: "/inquire",
      icon: Sparkles,
      tag: "Concierge Inquiries",
      description: "Edit concierge inquiry hero banner, property requirement instructions, dynamic purpose options matching active RE-Services, and 'Why Inquire?' benefits.",
      features: [
        "Hero badge, heading & highlight text",
        "Property requirements header & instructions",
        "Dynamic Purpose linked to active RE-Services",
        "Dynamic Property Types filtered by Purpose",
        "Why Inquire 3 feature cards & owner free listing",
      ],
      badgeColor: "bg-purple-50 text-purple-700 border-purple-200",
    },
  ];

  const quickModules = [
    {
      name: "Coming Soon Controls",
      path: "/admin/coming-soon",
      icon: Clock,
      tag: "Live Visibility Controller",
      description: "Manage service-level and global homepage Coming Soon toggles with instant live reflection.",
      badgeColor: "bg-amber-50 text-amber-800 border-amber-200",
    },
    {
      name: "Ads Buzz Manager",
      path: "/admin/ads",
      icon: Sparkles,
      tag: "Ad Campaigns & Banners",
      description: "Configure home loan banners, right-side buzz ads, and live interactive responsive previews.",
      badgeColor: "bg-indigo-50 text-indigo-700 border-indigo-200",
    },
  ];

  return (
    <div className="flex-1 space-y-8 max-w-7xl">
      {/* Page Header */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-xs">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0F172A] text-[#D4AF37] text-xs font-mono font-bold tracking-wider uppercase">
              <Sliders className="w-3.5 h-3.5" />
              HomePage &amp; Public Settings
            </div>
            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
              HomePage Settings
            </h1>
            <p className="text-slate-500 text-sm sm:text-base max-w-3xl leading-relaxed">
              Centralized management for homepage Coming Soon visibility, Ads Buzz promotions, and public-facing content across About Us, Contact, and Inquire pages.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <div className="px-4 py-3 bg-slate-50 rounded-2xl border border-slate-200 flex items-center gap-3">
              <div className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse"></div>
              <div>
                <p className="text-xs font-bold text-slate-700">Centralized Configuration</p>
                <p className="text-[11px] text-slate-400">Live reflection on save</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Navigation Cards: Coming Soon & Ads Buzz */}
      <div>
        <div className="flex items-center justify-between mb-4 px-1">
          <h2 className="font-serif text-lg font-bold text-slate-900 flex items-center gap-2">
            <Sliders className="w-4 h-4 text-[#D4AF37]" /> Core Homepage Modules
          </h2>
          <span className="text-[11px] font-mono text-slate-400 font-medium">Sidebar Grouping: HomePage Settings</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {quickModules.map((m) => {
            const Icon = m.icon;
            return (
              <Link
                key={m.path}
                href={m.path}
                className="bg-white rounded-3xl border border-slate-200 p-6 shadow-xs hover:shadow-lg hover:border-slate-300 transition-all duration-300 flex items-start gap-4 group cursor-pointer"
              >
                <div className="w-12 h-12 rounded-2xl bg-[#0F172A] text-[#D4AF37] border border-slate-800 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                  <Icon className="w-6 h-6" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <h3 className="font-serif text-lg font-bold text-slate-900 group-hover:text-primary transition-colors">
                      {m.name}
                    </h3>
                    <span className={`text-[10px] font-bold font-mono px-2.5 py-0.5 rounded-full border ${m.badgeColor}`}>
                      {m.tag}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 leading-relaxed mb-3">
                    {m.description}
                  </p>
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-primary group-hover:text-[#D4AF37] transition-colors">
                    <span>Manage Module</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      {/* 3 Public CMS Management Boxes */}
      <div>
        <div className="flex items-center justify-between mb-4 px-1">
          <h2 className="font-serif text-lg font-bold text-slate-900 flex items-center gap-2">
            <FileText className="w-4 h-4 text-primary" /> Public Page Content Editors
          </h2>
          <span className="text-[11px] font-mono text-slate-400 font-medium">About Us • Contact • Inquire</span>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {cmsPages.map((p) => {
            const Icon = p.icon;
            return (
              <div 
                key={p.id}
                className="bg-white rounded-3xl border border-slate-200 p-7 shadow-xs hover:shadow-xl hover:border-slate-300 transition-all duration-300 flex flex-col justify-between group relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-slate-50 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2 group-hover:bg-[#D4AF37]/10 transition-colors duration-500"></div>

                <div>
                  {/* Top Badge & Icon */}
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-13 h-13 rounded-2xl bg-[#0F172A] text-[#D4AF37] border border-slate-800 flex items-center justify-center shadow-xs group-hover:scale-105 transition-transform">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className={`text-[11px] font-bold font-mono px-3 py-1 rounded-full border ${p.badgeColor}`}>
                      {p.tag}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <h3 className="font-serif text-2xl font-bold text-slate-900 mb-2 group-hover:text-primary transition-colors">
                    {p.name}
                  </h3>
                  <p className="text-sm text-slate-500 leading-relaxed mb-6">
                    {p.description}
                  </p>

                  {/* Features list */}
                  <div className="space-y-2.5 pt-4 border-t border-slate-100 mb-8">
                    <p className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-400">Supported Settings:</p>
                    {p.features.map((feat, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-xs text-slate-600">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="space-y-2 pt-2">
                  <Link
                    href={p.path}
                    className="w-full flex items-center justify-center gap-2 py-3.5 px-5 rounded-2xl bg-[#0F172A] text-white font-bold text-sm hover:bg-[#D4AF37] hover:text-[#0F172A] transition-all duration-300 shadow-sm group-hover:shadow-md cursor-pointer"
                  >
                    <span>Manage Page</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>

                  <a
                    href={p.publicUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-center gap-1.5 py-2 px-4 rounded-xl text-xs font-semibold text-slate-500 hover:text-slate-800 hover:bg-slate-50 transition-colors"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>View Live Public Page</span>
                    <ExternalLink className="w-3 h-3 opacity-60" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Information Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 rounded-3xl p-6 sm:p-8 text-white border border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-2xl bg-[#D4AF37]/20 border border-[#D4AF37]/40 flex items-center justify-center text-[#D4AF37] shrink-0">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <h4 className="font-serif font-bold text-lg text-white">Centralized &amp; Isolated Architecture</h4>
            <p className="text-slate-300 text-xs sm:text-sm mt-1 max-w-2xl leading-relaxed">
              Each page editor modifies only its dedicated database configuration. Saving changes logs an audit trail event and immediately updates the public page without server restarts.
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 shrink-0 text-xs font-mono text-[#D4AF37] bg-[#D4AF37]/10 px-4 py-2.5 rounded-xl border border-[#D4AF37]/30">
          <Layers className="w-4 h-4" />
          System Settings Store
        </div>
      </div>
    </div>
  );
}
