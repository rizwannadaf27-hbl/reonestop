"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { 
  ArrowLeft, Save, RefreshCw, Eye, CheckCircle2, AlertCircle, 
  Upload, Trash2, Plus, Image as ImageIcon, Building2, Users, 
  Trophy, Target, ShieldCheck, Gem, Briefcase, Award, Sparkles,
  ExternalLink, X
} from "lucide-react";
import { AboutUsSettings, DEFAULT_ABOUT_US_SETTINGS, RESET_DEFAULT_CORE_VALUES } from "@/lib/siteSettings";

const AVAILABLE_ICONS = [
  "Building2", "Users", "Trophy", "Target", "ShieldCheck", 
  "Gem", "Briefcase", "Award", "Sparkles"
];

export default function AboutSettingsEditor() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [resetting, setResetting] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [notification, setNotification] = useState<{ type: "success" | "error"; message: string } | null>(null);
  const [previewOpen, setPreviewOpen] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Form State
  const [settings, setSettings] = useState<AboutUsSettings>(DEFAULT_ABOUT_US_SETTINGS);

  useEffect(() => {
    async function loadSettings() {
      try {
        const res = await fetch("/api/admin/site-settings/about");
        if (res.ok) {
          const data = await res.json();
          if (data.settings) {
            setSettings(data.settings);
          }
        } else {
          showNotification("error", "Failed to load saved About Us settings");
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
      const res = await fetch("/api/admin/site-settings/about", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(settings),
      });
      const data = await res.json();
      if (res.ok) {
        setSettings(data.settings);
        showNotification("success", "About Us page content saved and published successfully!");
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
    if (!window.confirm("Are you sure you want to reset the About Us page to defaults? This will restore original copy and reset Core Values to 2 cards.")) {
      return;
    }
    setResetting(true);
    try {
      const res = await fetch("/api/admin/site-settings/about", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "reset" }),
      });
      const data = await res.json();
      if (res.ok) {
        setSettings(data.settings);
        showNotification("success", "About Us page reset to defaults successfully (2 Core Values applied).");
      } else {
        throw new Error(data.error || "Failed to reset settings");
      }
    } catch (err: any) {
      showNotification("error", err.message || "Failed to reset settings");
    } finally {
      setResetting(false);
    }
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingImage(true);
    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (res.ok && data.url) {
        setSettings((prev) => ({
          ...prev,
          story: { ...prev.story, imageUrl: data.url },
        }));
        showNotification("success", "Story image uploaded and preview updated!");
      } else {
        throw new Error(data.error || "Image upload failed");
      }
    } catch (err: any) {
      showNotification("error", err.message || "Image upload failed");
    } finally {
      setUploadingImage(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  // Core Values Handlers (min 2, max 6)
  const handleAddCoreValue = () => {
    if (settings.coreValues.values.length >= 6) return;
    const newId = `val-${Date.now()}`;
    setSettings((prev) => ({
      ...prev,
      coreValues: {
        ...prev.coreValues,
        values: [
          ...prev.coreValues.values,
          {
            id: newId,
            icon: "Sparkles",
            title: "New Core Value",
            desc: "Add a concise description explaining this core organizational value.",
          },
        ],
      },
    }));
  };

  const handleDeleteCoreValue = (index: number) => {
    if (settings.coreValues.values.length <= 2) {
      showNotification("error", "A minimum of 2 Core Values must be preserved.");
      return;
    }
    setSettings((prev) => ({
      ...prev,
      coreValues: {
        ...prev.coreValues,
        values: prev.coreValues.values.filter((_, i) => i !== index),
      },
    }));
  };

  // Paragraph handlers
  const handleAddParagraph = () => {
    setSettings((prev) => ({
      ...prev,
      story: {
        ...prev.story,
        paragraphs: [...prev.story.paragraphs, "Enter new narrative paragraph here..."],
      },
    }));
  };

  const handleParagraphChange = (index: number, val: string) => {
    setSettings((prev) => {
      const copy = [...prev.story.paragraphs];
      copy[index] = val;
      return {
        ...prev,
        story: { ...prev.story, paragraphs: copy },
      };
    });
  };

  const handleDeleteParagraph = (index: number) => {
    if (settings.story.paragraphs.length <= 1) {
      showNotification("error", "At least one story paragraph is required.");
      return;
    }
    setSettings((prev) => ({
      ...prev,
      story: {
        ...prev.story,
        paragraphs: prev.story.paragraphs.filter((_, i) => i !== index),
      },
    }));
  };

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center p-12">
        <div className="flex flex-col items-center gap-3">
          <RefreshCw className="w-8 h-8 text-[#D4AF37] animate-spin" />
          <p className="text-sm font-semibold text-slate-500">Loading About Us CMS configuration...</p>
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
              href="/about"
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
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-mono font-bold tracking-wider uppercase border border-blue-200">
              CMS Editor
            </div>
            <h1 className="font-serif text-3xl font-bold text-slate-900">
              About Us Page Management
            </h1>
            <p className="text-slate-500 text-sm max-w-2xl">
              Configure the reduced-height hero banner, 4 key stats, our story narrative with photo upload, core values (2–6 cards), and bottom CTA.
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
          SECTION 1: TOP HERO SECTION (Height Reduced by ~1/3)
      ───────────────────────────────────────────────────────────── */}
      <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-6">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div>
            <h3 className="font-serif text-xl font-bold text-slate-900 flex items-center gap-2">
              <span className="w-7 h-7 rounded-xl bg-primary/10 text-primary flex items-center justify-center text-xs font-mono font-bold">1</span>
              Top Hero Section
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Top banner layout has been reduced in height by one-third for a compact, balanced presentation.
            </p>
          </div>
          <span className="text-[11px] font-mono font-bold bg-amber-50 text-amber-800 border border-amber-200 px-3 py-1 rounded-full">
            Height: -33% Applied
          </span>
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
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-[#D4AF37] outline-none text-sm text-slate-800"
              placeholder="Who We Are"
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
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-[#D4AF37] outline-none text-sm text-slate-800"
              placeholder="Real Estate"
            />
          </div>

          <div className="md:col-span-2 space-y-1.5">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider font-mono">
              Hero Large Heading
            </label>
            <input
              type="text"
              value={settings.hero.heading}
              onChange={(e) =>
                setSettings({ ...settings, hero: { ...settings.hero, heading: e.target.value } })
              }
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-[#D4AF37] outline-none text-sm text-slate-800 font-serif text-lg"
              placeholder="Redefining Real Estate Excellence."
            />
            <p className="text-[11px] text-slate-400">
              The phrase matching the highlight box above will be formatted in italic gold typography.
            </p>
          </div>

          <div className="md:col-span-2 space-y-1.5">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider font-mono">
              Introductory Subtitle Message
            </label>
            <textarea
              rows={3}
              value={settings.hero.subtitle}
              onChange={(e) =>
                setSettings({ ...settings, hero: { ...settings.hero, subtitle: e.target.value } })
              }
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-[#D4AF37] outline-none text-sm text-slate-800 resize-none leading-relaxed"
              placeholder="Your trusted partner in navigating the complex world of real estate..."
            />
          </div>

          <div className="md:col-span-2 space-y-1.5">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider font-mono">
              Hero Background Image URL (Optional)
            </label>
            <input
              type="text"
              value={settings.hero.bgImage || ""}
              onChange={(e) =>
                setSettings({ ...settings, hero: { ...settings.hero, bgImage: e.target.value } })
              }
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-[#D4AF37] outline-none text-xs text-slate-800 font-mono"
              placeholder="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=2000&q=80"
            />
          </div>
        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          SECTION 2: FOUR STATS / TABS BELOW HERO
      ───────────────────────────────────────────────────────────── */}
      <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-6">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div>
            <h3 className="font-serif text-xl font-bold text-slate-900 flex items-center gap-2">
              <span className="w-7 h-7 rounded-xl bg-primary/10 text-primary flex items-center justify-center text-xs font-mono font-bold">2</span>
              Key Statistics Tabs (4 Cards)
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Edit the 4 floating metric cards displayed immediately below the hero banner.
            </p>
          </div>
          <span className="text-[11px] font-mono font-bold bg-slate-100 text-slate-600 px-3 py-1 rounded-full">
            Fixed 4 Cards
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {settings.stats.map((stat, idx) => (
            <div key={stat.id || idx} className="bg-slate-50/70 p-5 rounded-2xl border border-slate-200 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-slate-500 uppercase">
                  Card #{idx + 1}
                </span>
                <select
                  value={stat.icon}
                  onChange={(e) => {
                    const next = [...settings.stats] as any;
                    next[idx].icon = e.target.value;
                    setSettings({ ...settings, stats: next });
                  }}
                  className="text-xs bg-white border border-slate-200 rounded-lg px-2.5 py-1 text-slate-700 outline-none font-mono"
                >
                  {AVAILABLE_ICONS.map((iconName) => (
                    <option key={iconName} value={iconName}>
                      {iconName}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Number / Count</label>
                  <input
                    type="text"
                    value={stat.count}
                    onChange={(e) => {
                      const next = [...settings.stats] as any;
                      next[idx].count = e.target.value;
                      setSettings({ ...settings, stats: next });
                    }}
                    className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-sm font-bold text-primary"
                    placeholder="5,000+"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Label</label>
                  <input
                    type="text"
                    value={stat.label}
                    onChange={(e) => {
                      const next = [...settings.stats] as any;
                      next[idx].label = e.target.value;
                      setSettings({ ...settings, stats: next });
                    }}
                    className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-sm font-semibold text-slate-800"
                    placeholder="Premium Properties"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Short Description</label>
                <input
                  type="text"
                  value={stat.desc}
                  onChange={(e) => {
                    const next = [...settings.stats] as any;
                    next[idx].desc = e.target.value;
                    setSettings({ ...settings, stats: next });
                  }}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-xs text-slate-600"
                  placeholder="Curated listings across the country"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          SECTION 3: OUR STORY (Narrative & Image Upload)
      ───────────────────────────────────────────────────────────── */}
      <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-6">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div>
            <h3 className="font-serif text-xl font-bold text-slate-900 flex items-center gap-2">
              <span className="w-7 h-7 rounded-xl bg-primary/10 text-primary flex items-center justify-center text-xs font-mono font-bold">3</span>
              Our Story Section
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Edit the story badge, narrative paragraphs, testimonial quote, and upload or replace the feature image.
            </p>
          </div>
          <span className="text-[11px] font-mono font-bold bg-slate-100 text-slate-600 px-3 py-1 rounded-full">
            Explore Properties Protected
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Image Preview & Upload */}
          <div className="lg:col-span-5 space-y-4">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider font-mono block">
              Feature Photo & Live Preview
            </label>

            <div className="relative aspect-[4/5] rounded-3xl overflow-hidden border border-slate-200 bg-slate-100 shadow-inner group">
              {settings.story.imageUrl ? (
                <img
                  src={settings.story.imageUrl}
                  alt="Our Story"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center text-slate-400">
                  <ImageIcon className="w-12 h-12 mb-2" />
                  <span className="text-xs">No image provided</span>
                </div>
              )}

              {/* Floating Testimonial overlay preview */}
              <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md p-3.5 rounded-2xl border border-slate-200/80 shadow-md">
                <div className="flex text-amber-500 text-xs mb-1">★★★★★</div>
                <p className="text-xs font-semibold text-slate-800 italic line-clamp-2">
                  "{settings.story.testimonialText}"
                </p>
              </div>
            </div>

            {/* Upload Buttons */}
            <div className="space-y-2">
              <input
                type="file"
                ref={fileInputRef}
                accept="image/jpeg,image/png,image/webp,image/jpg"
                onChange={handleImageUpload}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                disabled={uploadingImage}
                className="w-full py-2.5 px-4 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-xs font-bold flex items-center justify-center gap-2 transition shadow-xs cursor-pointer disabled:opacity-60"
              >
                <Upload className="w-4 h-4 text-primary" />
                <span>{uploadingImage ? "Uploading Photo..." : "Upload / Replace Story Photo"}</span>
              </button>

              <input
                type="text"
                value={settings.story.imageUrl}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    story: { ...settings.story, imageUrl: e.target.value },
                  })
                }
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-mono text-slate-600"
                placeholder="Or paste external image URL..."
              />
            </div>
          </div>

          {/* Right Column: Text & Paragraphs */}
          <div className="lg:col-span-7 space-y-5">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider font-mono">
                Section Badge Label
              </label>
              <input
                type="text"
                value={settings.story.badge}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    story: { ...settings.story, badge: e.target.value },
                  })
                }
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-800"
                placeholder="Our Story"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider font-mono">
                Section Heading
              </label>
              <input
                type="text"
                value={settings.story.heading}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    story: { ...settings.story, heading: e.target.value },
                  })
                }
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-base font-serif font-bold text-slate-900"
                placeholder="A Legacy of Trust & Excellence"
              />
            </div>

            {/* Paragraphs list */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider font-mono">
                  Narrative Paragraphs
                </label>
                <button
                  type="button"
                  onClick={handleAddParagraph}
                  className="text-xs text-primary font-bold hover:underline flex items-center gap-1 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" /> Add Paragraph
                </button>
              </div>

              {settings.story.paragraphs.map((p, idx) => (
                <div key={idx} className="relative group">
                  <textarea
                    rows={3}
                    value={p}
                    onChange={(e) => handleParagraphChange(idx, e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm text-slate-700 leading-relaxed pr-10 focus:border-[#D4AF37] outline-none"
                    placeholder={`Paragraph ${idx + 1}...`}
                  />
                  {settings.story.paragraphs.length > 1 && (
                    <button
                      type="button"
                      onClick={() => handleDeleteParagraph(idx)}
                      className="absolute top-3 right-3 p-1.5 text-slate-400 hover:text-red-600 rounded-lg transition cursor-pointer"
                      title="Delete paragraph"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              ))}
            </div>

            {/* Testimonial Quote */}
            <div className="space-y-1.5 pt-2">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider font-mono">
                Feature Testimonial Quote
              </label>
              <input
                type="text"
                value={settings.story.testimonialText}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    story: { ...settings.story, testimonialText: e.target.value },
                  })
                }
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm italic text-slate-800"
                placeholder="The most professional real estate agency we've ever worked with."
              />
            </div>

            {/* Call to action note */}
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between text-xs text-slate-600">
              <span>Primary Button: <strong>Explore Properties</strong></span>
              <span className="font-mono text-slate-500">Fixed target: /properties</span>
            </div>
          </div>
        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          SECTION 4: OUR CORE VALUES (Dynamic: Min 2, Max 6)
      ───────────────────────────────────────────────────────────── */}
      <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <div>
            <h3 className="font-serif text-xl font-bold text-slate-900 flex items-center gap-2">
              <span className="w-7 h-7 rounded-xl bg-primary/10 text-primary flex items-center justify-center text-xs font-mono font-bold">4</span>
              Our Core Values
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Supports between 2 and 6 core value cards. The public page dynamically formats into an optimal responsive grid.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs font-mono font-bold px-3 py-1 rounded-full bg-slate-100 text-slate-700">
              {settings.coreValues.values.length} / 6 Active Cards
            </span>
            <button
              type="button"
              onClick={handleAddCoreValue}
              disabled={settings.coreValues.values.length >= 6}
              className="px-3.5 py-1.5 rounded-xl bg-[#0F172A] text-white text-xs font-bold hover:bg-black transition disabled:opacity-40 flex items-center gap-1.5 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>Add Value Card</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider font-mono">
              Section Heading
            </label>
            <input
              type="text"
              value={settings.coreValues.heading}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  coreValues: { ...settings.coreValues, heading: e.target.value },
                })
              }
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm font-serif font-bold text-slate-900"
              placeholder="Our Core Values"
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider font-mono">
              Section Subtitle
            </label>
            <input
              type="text"
              value={settings.coreValues.subtitle}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  coreValues: { ...settings.coreValues, subtitle: e.target.value },
                })
              }
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-700"
              placeholder="The principles that guide every interaction..."
            />
          </div>
        </div>

        {/* Dynamic Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 pt-2">
          {settings.coreValues.values.map((val, idx) => (
            <div
              key={val.id || idx}
              className="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-3 relative group"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-slate-400">
                  Value #{idx + 1}
                </span>
                <div className="flex items-center gap-2">
                  <select
                    value={val.icon}
                    onChange={(e) => {
                      const copy = [...settings.coreValues.values];
                      copy[idx].icon = e.target.value;
                      setSettings({
                        ...settings,
                        coreValues: { ...settings.coreValues, values: copy },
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

                  {settings.coreValues.values.length > 2 && (
                    <button
                      type="button"
                      onClick={() => handleDeleteCoreValue(idx)}
                      className="p-1 text-slate-400 hover:text-red-600 rounded-md transition cursor-pointer"
                      title="Delete this value card"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Title</label>
                <input
                  type="text"
                  value={val.title}
                  onChange={(e) => {
                    const copy = [...settings.coreValues.values];
                    copy[idx].title = e.target.value;
                    setSettings({
                      ...settings,
                      coreValues: { ...settings.coreValues, values: copy },
                    });
                  }}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-sm font-bold text-primary font-serif"
                  placeholder="Trust & Transparency"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Description</label>
                <textarea
                  rows={3}
                  value={val.desc}
                  onChange={(e) => {
                    const copy = [...settings.coreValues.values];
                    copy[idx].desc = e.target.value;
                    setSettings({
                      ...settings,
                      coreValues: { ...settings.coreValues, values: copy },
                    });
                  }}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-xs text-slate-600 leading-relaxed resize-none"
                  placeholder="Every transaction is an open book..."
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          SECTION 5: BOTTOM HERO PROMOTIONAL BANNER
      ───────────────────────────────────────────────────────────── */}
      <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-6">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div>
            <h3 className="font-serif text-xl font-bold text-slate-900 flex items-center gap-2">
              <span className="w-7 h-7 rounded-xl bg-primary/10 text-primary flex items-center justify-center text-xs font-mono font-bold">5</span>
              Bottom Promotional CTA Banner
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Edit the bottom call-to-action banner displayed before the footer.
            </p>
          </div>
          <span className="text-[11px] font-mono font-bold bg-slate-100 text-slate-600 px-3 py-1 rounded-full">
            Contact Experts Protected
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-1.5 md:col-span-2">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider font-mono">
              Banner Heading
            </label>
            <input
              type="text"
              value={settings.bottomHero.heading}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  bottomHero: { ...settings.bottomHero, heading: e.target.value },
                })
              }
              className="w-full px-4 py-3 rounded-xl border border-slate-200 text-base font-serif font-bold text-slate-900"
              placeholder="Ready to find your perfect property?"
            />
          </div>

          <div className="space-y-1.5 md:col-span-2">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider font-mono">
              Banner Subtitle
            </label>
            <input
              type="text"
              value={settings.bottomHero.subtitle}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  bottomHero: { ...settings.bottomHero, subtitle: e.target.value },
                })
              }
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-700"
              placeholder="Contact our advisory team today for exclusive property deals and tailored consulting."
            />
          </div>

          <div className="md:col-span-2 p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between text-xs text-slate-600">
            <span>Primary Button: <strong>Contact Our Experts</strong></span>
            <span className="font-mono text-slate-500">Fixed target: /contact</span>
          </div>
        </div>
      </div>

      {/* Floating Save Footer */}
      <div className="sticky bottom-6 bg-[#0F172A]/95 backdrop-blur-md rounded-2xl p-4 border border-slate-800 shadow-2xl flex items-center justify-between gap-4 z-40">
        <div className="flex items-center gap-3 text-xs text-slate-300">
          <Sparkles className="w-4 h-4 text-[#D4AF37]" />
          <span>Unsaved modifications will be published directly upon clicking Save.</span>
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
