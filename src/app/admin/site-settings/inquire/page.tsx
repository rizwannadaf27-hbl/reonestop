"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { 
  ArrowLeft, Save, RefreshCw, Eye, CheckCircle2, AlertCircle, 
  Sparkles, ExternalLink, ClipboardList, ShieldCheck, HeadphonesIcon, 
  Building, Search, Layers
} from "lucide-react";
import { InquireSettings, DEFAULT_INQUIRE_SETTINGS } from "@/lib/siteSettings";

const AVAILABLE_ICONS = [
  "ClipboardList", "ShieldCheck", "HeadphonesIcon", "Building", 
  "Search", "Sparkles", "Users", "Trophy"
];

export default function InquireSettingsEditor() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [resetting, setResetting] = useState(false);
  const [notification, setNotification] = useState<{ type: "success" | "error"; message: string } | null>(null);

  // Form State
  const [settings, setSettings] = useState<InquireSettings>(DEFAULT_INQUIRE_SETTINGS);

  useEffect(() => {
    async function loadSettings() {
      try {
        const res = await fetch("/api/admin/site-settings/inquire");
        if (res.ok) {
          const data = await res.json();
          if (data.settings) {
            setSettings(data.settings);
          }
        } else {
          showNotification("error", "Failed to load saved Inquire settings");
        }
      } catch (err: any) {
        showNotification("error", err.message || "Failed to load settings");
      } finally {
        setLoading(false);
      }
    }
    loadSettings();
  }, []);

  const showNotification = (type: "success" | "error", message: string) => {
    setNotification({ type, message });
    setTimeout(() => {
      setNotification(null);
    }, 4500);
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const res = await fetch("/api/admin/site-settings/inquire", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(settings),
      });
      const data = await res.json();
      if (res.ok) {
        setSettings(data.settings);
        showNotification("success", "Inquire page settings saved and published successfully!");
      } else {
        throw new Error(data.error || "Failed to save settings");
      }
    } catch (err: any) {
      showNotification("error", err.message || "Failed to save changes");
    } finally {
      setSaving(false);
    }
  };

  const handleReset = async () => {
    if (!window.confirm("Are you sure you want to reset the Inquire page to defaults? All hero text, instructions, and Why Inquire cards will be restored.")) {
      return;
    }
    setResetting(true);
    try {
      const res = await fetch("/api/admin/site-settings/inquire", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "reset" }),
      });
      const data = await res.json();
      if (res.ok) {
        setSettings(data.settings);
        showNotification("success", "Inquire page reset to defaults successfully.");
      } else {
        throw new Error(data.error || "Failed to reset settings");
      }
    } catch (err: any) {
      showNotification("error", err.message || "Failed to reset settings");
    } finally {
      setResetting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center p-12">
        <div className="flex flex-col items-center gap-3">
          <RefreshCw className="w-8 h-8 text-[#D4AF37] animate-spin" />
          <p className="text-sm font-semibold text-slate-500">Loading Inquire CMS configuration...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 space-y-8 max-w-6xl pb-20">
      {/* Top Banner & Navigation */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <Link
            href="/admin/site-settings"
            className="inline-flex items-center gap-2 text-xs font-mono font-bold text-slate-500 hover:text-slate-900 transition-colors uppercase tracking-wider"
          >
            <ArrowLeft className="w-4 h-4" /> Back to HomePage Settings Hub
          </Link>
          <div className="flex items-center gap-2">
            <a
              href="/inquire"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 transition-colors"
            >
              <Eye className="w-3.5 h-3.5 text-slate-500" />
              <span>View Live Page</span>
              <ExternalLink className="w-3 h-3 text-slate-400" />
            </a>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-50 text-purple-700 text-xs font-mono font-bold tracking-wider uppercase border border-purple-200">
              CMS Editor
            </div>
            <h1 className="font-serif text-3xl font-bold text-slate-900">
              Inquire Page Management
            </h1>
            <p className="text-slate-500 text-sm max-w-2xl">
              Configure the concierge property inquiry hero banner, requirements header, and the 'Why Inquire?' 3-card benefit showcase.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={handleReset}
              disabled={resetting || saving}
              className="px-4 py-2.5 rounded-xl border border-slate-300 text-slate-700 text-xs font-bold hover:bg-slate-50 transition-colors disabled:opacity-50 cursor-pointer"
            >
              {resetting ? "Resetting..." : "Reset to Defaults"}
            </button>
            <button
              onClick={handleSave}
              disabled={saving}
              className="px-6 py-2.5 rounded-xl bg-[#0F172A] text-[#D4AF37] text-xs font-bold hover:bg-black transition-all flex items-center gap-2 shadow-sm disabled:opacity-50 cursor-pointer"
            >
              <Save className="w-4 h-4" />
              <span>{saving ? "Saving Changes..." : "Save Changes"}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Notifications */}
      {notification && (
        <div
          className={`p-4 rounded-2xl flex items-center gap-3 text-sm font-medium border ${
            notification.type === "success"
              ? "bg-emerald-50 text-emerald-800 border-emerald-200"
              : "bg-red-50 text-red-800 border-red-200"
          }`}
        >
          {notification.type === "success" ? (
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
          ) : (
            <AlertCircle className="w-5 h-5 text-red-600 shrink-0" />
          )}
          <span>{notification.message}</span>
        </div>
      )}

      {/* ─────────────────────────────────────────────────────────────
          SECTION 1: TOP HERO BANNER
      ───────────────────────────────────────────────────────────── */}
      <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-6">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div>
            <h3 className="font-serif text-xl font-bold text-slate-900 flex items-center gap-2">
              <span className="w-7 h-7 rounded-xl bg-primary/10 text-primary flex items-center justify-center text-xs font-mono font-bold">1</span>
              Top Hero Section
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Edit the hero badge, main heading, highlighted italic keyword, and introductory concierge message.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider font-mono">
              Badge / Pill Label
            </label>
            <input
              type="text"
              value={settings.hero.badge}
              onChange={(e) =>
                setSettings({ ...settings, hero: { ...settings.hero, badge: e.target.value } })
              }
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-800"
              placeholder="PROPERTY INQUIRY"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider font-mono">
              Highlighted Word / Phrase (Italic Gold)
            </label>
            <input
              type="text"
              value={settings.hero.headingHighlight}
              onChange={(e) =>
                setSettings({ ...settings, hero: { ...settings.hero, headingHighlight: e.target.value } })
              }
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-800"
              placeholder="perfect"
            />
          </div>

          <div className="space-y-1.5 md:col-span-2">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider font-mono">
              Hero Large Heading
            </label>
            <input
              type="text"
              value={settings.hero.heading}
              onChange={(e) =>
                setSettings({ ...settings, hero: { ...settings.hero, heading: e.target.value } })
              }
              className="w-full px-4 py-3 rounded-xl border border-slate-200 text-lg font-serif font-bold text-slate-900"
              placeholder="Let our experts find your perfect match."
            />
          </div>

          <div className="space-y-1.5 md:col-span-2">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider font-mono">
              Introductory Subtitle Message
            </label>
            <textarea
              rows={3}
              value={settings.hero.subtitle}
              onChange={(e) =>
                setSettings({ ...settings, hero: { ...settings.hero, subtitle: e.target.value } })
              }
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-800 leading-relaxed resize-none"
              placeholder="Tell us exactly what you're looking for, and our dedicated team will handpick the best options..."
            />
          </div>
        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          SECTION 2: PROPERTY REQUIREMENTS HEADER & INSTRUCTIONS
      ───────────────────────────────────────────────────────────── */}
      <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-6">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div>
            <h3 className="font-serif text-xl font-bold text-slate-900 flex items-center gap-2">
              <span className="w-7 h-7 rounded-xl bg-primary/10 text-primary flex items-center justify-center text-xs font-mono font-bold">2</span>
              Property Requirements Form Header
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Edit the title and instructions for Step 2 of the Inquiry form.
            </p>
          </div>
          <span className="text-[11px] font-mono font-bold bg-slate-100 text-slate-600 px-3 py-1 rounded-full">
            Dynamic Purpose & Type Auto-Linked
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-1.5 md:col-span-2">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider font-mono">
              Requirements Section Heading
            </label>
            <input
              type="text"
              value={settings.propertyRequirements.heading}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  propertyRequirements: { ...settings.propertyRequirements, heading: e.target.value },
                })
              }
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-base font-serif font-bold text-slate-900"
              placeholder="Property Requirements"
            />
          </div>

          <div className="space-y-1.5 md:col-span-2">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider font-mono">
              Requirements Guidance Instructions
            </label>
            <textarea
              rows={2}
              value={settings.propertyRequirements.instructions}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  propertyRequirements: { ...settings.propertyRequirements, instructions: e.target.value },
                })
              }
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-800 leading-relaxed resize-none"
              placeholder="Select your preferred purpose, property category, and location specifications."
            />
          </div>

          <div className="md:col-span-2 p-4 rounded-xl bg-purple-50/60 border border-purple-200 text-xs text-purple-900 space-y-1">
            <p className="font-bold flex items-center gap-1.5">
              <Layers className="w-4 h-4 text-purple-700" />
              Dynamic Purpose & Property Type Integration Notice:
            </p>
            <p className="text-slate-600 leading-relaxed">
              The <strong>Purpose</strong> dropdown options are dynamically loaded from all currently active RE-Services. Any service whose Coming Soon toggle is ON is automatically excluded from the options. Selecting a Purpose dynamically updates the <strong>Property Type</strong> choices and resets previous category selection.
            </p>
          </div>
        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          SECTION 3: WHY INQUIRE? (3 Feature Cards & Owner Card)
      ───────────────────────────────────────────────────────────── */}
      <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-6">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div>
            <h3 className="font-serif text-xl font-bold text-slate-900 flex items-center gap-2">
              <span className="w-7 h-7 rounded-xl bg-primary/10 text-primary flex items-center justify-center text-xs font-mono font-bold">3</span>
              Why Inquire? Benefits & Owner Card
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Edit the right-column concierge benefits card (3 feature items) and the property owner listing invitation.
            </p>
          </div>
          <span className="text-[11px] font-mono font-bold bg-slate-100 text-slate-600 px-3 py-1 rounded-full">
            3 Feature Cards
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-1.5 md:col-span-2">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider font-mono">
              Card Heading & Subtitle
            </label>
            <input
              type="text"
              value={settings.whyInquire.heading}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  whyInquire: { ...settings.whyInquire, heading: e.target.value },
                })
              }
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-base font-serif font-bold text-slate-900 mb-2"
              placeholder="Why Inquire?"
            />
            <textarea
              rows={2}
              value={settings.whyInquire.description}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  whyInquire: { ...settings.whyInquire, description: e.target.value },
                })
              }
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-700 leading-relaxed resize-none"
              placeholder="Our premium concierge service helps you skip the scrolling and get directly to properties that matter."
            />
          </div>

          {/* 3 Feature Items */}
          <div className="md:col-span-2 space-y-4">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider font-mono block">
              3 Concierge Value Proposition Cards
            </label>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {settings.whyInquire.features.map((feat, idx) => (
                <div key={feat.id || idx} className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-mono font-bold text-slate-500 uppercase">
                      Card #{idx + 1}
                    </span>
                    <select
                      value={feat.icon}
                      onChange={(e) => {
                        const copy = [...settings.whyInquire.features];
                        copy[idx].icon = e.target.value;
                        setSettings({
                          ...settings,
                          whyInquire: { ...settings.whyInquire, features: copy },
                        });
                      }}
                      className="text-xs bg-white border border-slate-200 rounded-lg px-2 py-1 text-slate-700 outline-none font-mono"
                    >
                      {AVAILABLE_ICONS.map((iconName) => (
                        <option key={iconName} value={iconName}>
                          {iconName}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-500 uppercase">Title</label>
                    <input
                      type="text"
                      value={feat.title}
                      onChange={(e) => {
                        const copy = [...settings.whyInquire.features];
                        copy[idx].title = e.target.value;
                        setSettings({
                          ...settings,
                          whyInquire: { ...settings.whyInquire, features: copy },
                        });
                      }}
                      className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-xs font-bold text-slate-800"
                      placeholder="Tailored Matches"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-500 uppercase">Description</label>
                    <textarea
                      rows={2}
                      value={feat.desc}
                      onChange={(e) => {
                        const copy = [...settings.whyInquire.features];
                        copy[idx].desc = e.target.value;
                        setSettings({
                          ...settings,
                          whyInquire: { ...settings.whyInquire, features: copy },
                        });
                      }}
                      className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-xs text-slate-600 resize-none leading-relaxed"
                      placeholder="Get properties that exactly match your criteria."
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Owner Card Configuration */}
          <div className="md:col-span-2 bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-4">
            <div className="flex items-center gap-2 text-xs font-bold text-primary font-mono uppercase">
              <Building className="w-4 h-4 text-primary" />
              <span>Property Owner Invitation Card</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5 sm:col-span-2">
                <label className="text-[10px] font-bold text-slate-500 uppercase">Card Title</label>
                <input
                  type="text"
                  value={settings.whyInquire.ownerCard.title}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      whyInquire: {
                        ...settings.whyInquire,
                        ownerCard: { ...settings.whyInquire.ownerCard, title: e.target.value },
                      },
                    })
                  }
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-xs font-bold text-slate-800"
                  placeholder="Are you a property owner?"
                />
              </div>

              <div className="space-y-1.5 sm:col-span-2">
                <label className="text-[10px] font-bold text-slate-500 uppercase">Card Description</label>
                <input
                  type="text"
                  value={settings.whyInquire.ownerCard.description}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      whyInquire: {
                        ...settings.whyInquire,
                        ownerCard: { ...settings.whyInquire.ownerCard, description: e.target.value },
                      },
                    })
                  }
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-xs text-slate-700"
                  placeholder="List your property with us and reach thousands of verified buyers and tenants."
                />
              </div>

              <div className="space-y-1.5 sm:col-span-2">
                <label className="text-[10px] font-bold text-slate-500 uppercase">Button Text</label>
                <input
                  type="text"
                  value={settings.whyInquire.ownerCard.ctaText}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      whyInquire: {
                        ...settings.whyInquire,
                        ownerCard: { ...settings.whyInquire.ownerCard, ctaText: e.target.value },
                      },
                    })
                  }
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-xs font-semibold text-slate-800"
                  placeholder="List Property Free"
                />
              </div>
            </div>

            <div className="p-3 bg-white rounded-xl border border-slate-200 text-xs text-slate-500 flex items-center justify-between">
              <span>Owner Submission Workflow: <strong>Protected</strong></span>
              <span className="font-mono text-slate-400">Routes to /properties/add (Logged In) or /auth/login</span>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Save Footer */}
      <div className="sticky bottom-6 bg-[#0F172A]/95 backdrop-blur-md rounded-2xl p-4 border border-slate-800 shadow-2xl flex items-center justify-between gap-4 z-40">
        <div className="flex items-center gap-3 text-xs text-slate-300">
          <Sparkles className="w-4 h-4 text-[#D4AF37]" />
          <span>Inquiry submission dispatch to /api/contact remains fully preserved.</span>
        </div>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handleReset}
            disabled={resetting || saving}
            className="px-4 py-2 rounded-xl text-xs font-bold text-slate-300 hover:text-white transition cursor-pointer disabled:opacity-50"
          >
            Reset
          </button>
          <button
            type="button"
            onClick={handleSave}
            disabled={saving}
            className="px-6 py-2.5 rounded-xl bg-[#D4AF37] text-[#0F172A] text-xs font-bold hover:bg-[#c49f2e] transition flex items-center gap-2 shadow-sm cursor-pointer disabled:opacity-50"
          >
            <Save className="w-4 h-4" />
            <span>{saving ? "Saving Changes..." : "Save & Publish"}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
