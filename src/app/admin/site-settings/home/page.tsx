"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  Home,
  Save,
  RotateCcw,
  ExternalLink,
  Upload,
  CheckCircle2,
  AlertCircle,
  ArrowLeft,
  Image as ImageIcon,
  Sparkles,
  Building2,
  MapPin,
  Star,
  Layers,
} from "lucide-react";
import { DEFAULT_HOME_SETTINGS, HomeSettings } from "@/lib/siteSettings";

export default function AdminHomeCmsPage() {
  const [settings, setSettings] = useState<HomeSettings>(DEFAULT_HOME_SETTINGS);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [resetting, setResetting] = useState(false);
  const [uploadingKey, setUploadingKey] = useState<string | null>(null);
  const [toast, setToast] = useState<{ type: "success" | "error"; message: string } | null>(null);

  const showToast = (type: "success" | "error", message: string) => {
    setToast({ type, message });
    setTimeout(() => setToast(null), 4000);
  };

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch("/api/admin/site-settings/home", { cache: "no-store" });
        if (res.ok) {
          const data = await res.json();
          if (data.settings) setSettings(data.settings);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch("/api/admin/site-settings/home", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(settings),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to save Home settings");
      if (data.settings) setSettings(data.settings);
      showToast("success", "Home Page settings saved and published!");
    } catch (err: any) {
      showToast("error", err.message || "Failed to save Home settings");
    } finally {
      setSaving(false);
    }
  };

  const handleReset = async () => {
    if (!window.confirm("Reset all Home Page text and pictures back to defaults?")) return;
    setResetting(true);
    try {
      const res = await fetch("/api/admin/site-settings/home", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "reset" }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to reset Home settings");
      if (data.settings) setSettings(data.settings);
      showToast("success", "Home Page reset to default content.");
    } catch (err: any) {
      showToast("error", err.message || "Failed to reset Home settings");
    } finally {
      setResetting(false);
    }
  };

  const handleUploadImage = async (
    file: File,
    uploadId: string,
    onSuccess: (url: string) => void
  ) => {
    setUploadingKey(uploadId);
    const formData = new FormData();
    formData.append("file", file);
    try {
      const res = await fetch("/api/upload", { method: "POST", body: formData });
      const data = await res.json();
      if (!res.ok || !data.url) throw new Error(data.error || "Upload failed");
      onSuccess(data.url);
      showToast("success", "Image uploaded! Click Save Changes to publish.");
    } catch (err: any) {
      showToast("error", err.message || "Image upload failed");
    } finally {
      setUploadingKey(null);
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center gap-3 py-16 justify-center flex-1">
        <div className="w-8 h-8 border-3 border-[#D4AF37] border-t-transparent rounded-full animate-spin" />
        <p className="text-xs text-slate-500 font-mono">Loading Home Page CMS...</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSave} className="space-y-6 text-left pb-12 max-w-6xl relative">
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

      {/* Top Sticky Action Bar */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <Link
            href="/admin/site-settings"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-[#0F172A] mb-1.5"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to HomePage Settings
          </Link>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#0F172A] flex items-center gap-2.5">
            <Home className="w-6 h-6 text-[#D4AF37]" /> Home Page CMS Editor
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Edit every section&apos;s text and pictures on the main Home page. Property headings automatically hide when no listings exist.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <Link
            href="/"
            target="_blank"
            className="px-3.5 py-2 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-bold text-slate-700 inline-flex items-center gap-1.5"
          >
            Preview Home <ExternalLink className="w-3.5 h-3.5" />
          </Link>
          <button
            type="button"
            disabled={resetting}
            onClick={handleReset}
            className="px-3.5 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-bold text-slate-600 inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
          >
            <RotateCcw className="w-3.5 h-3.5" /> {resetting ? "Resetting..." : "Reset Defaults"}
          </button>
          <button
            type="submit"
            disabled={saving}
            className="px-5 py-2 rounded-xl bg-[#0F172A] hover:bg-slate-800 text-white text-xs font-bold inline-flex items-center gap-1.5 shadow-xs cursor-pointer disabled:opacity-50"
          >
            <Save className="w-3.5 h-3.5 text-[#D4AF37]" /> {saving ? "Saving..." : "Save Changes"}
          </button>
        </div>
      </div>

      {/* 1. HERO SECTION */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5 shadow-2xs">
        <h2 className="font-serif text-lg font-bold text-[#0F172A] border-b border-slate-100 pb-3 flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-[#D4AF37]" /> 1. Hero Section &amp; 4 Sector Pictures
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Brand Prefix (Gold)</label>
            <input
              type="text"
              value={settings.hero.brandPrefix}
              onChange={(e) => setSettings((p) => ({ ...p, hero: { ...p.hero, brandPrefix: e.target.value } }))}
              className="w-full border border-slate-200 rounded-xl px-3 py-2 text-xs bg-slate-50"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Brand Main (White)</label>
            <input
              type="text"
              value={settings.hero.brandMain}
              onChange={(e) => setSettings((p) => ({ ...p, hero: { ...p.hero, brandMain: e.target.value } }))}
              className="w-full border border-slate-200 rounded-xl px-3 py-2 text-xs bg-slate-50"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Brand Suffix (Gold)</label>
            <input
              type="text"
              value={settings.hero.brandSuffix}
              onChange={(e) => setSettings((p) => ({ ...p, hero: { ...p.hero, brandSuffix: e.target.value } }))}
              className="w-full border border-slate-200 rounded-xl px-3 py-2 text-xs bg-slate-50"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Hero Tagline</label>
            <input
              type="text"
              value={settings.hero.tagline}
              onChange={(e) => setSettings((p) => ({ ...p, hero: { ...p.hero, tagline: e.target.value } }))}
              className="w-full border border-slate-200 rounded-xl px-3 py-2 text-xs bg-slate-50"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Primary CTA Button Text</label>
            <input
              type="text"
              value={settings.hero.ctaText}
              onChange={(e) => setSettings((p) => ({ ...p, hero: { ...p.hero, ctaText: e.target.value } }))}
              className="w-full border border-slate-200 rounded-xl px-3 py-2 text-xs bg-slate-50"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1">Hero Description</label>
          <textarea
            rows={2}
            value={settings.hero.subtitle}
            onChange={(e) => setSettings((p) => ({ ...p, hero: { ...p.hero, subtitle: e.target.value } }))}
            className="w-full border border-slate-200 rounded-xl px-3 py-2 text-xs bg-slate-50"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
          {settings.hero.sectors.map((sector, idx) => (
            <div key={sector.id} className="border border-slate-200 rounded-2xl p-4 bg-slate-50/60 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#0F172A] uppercase font-mono">
                  Sector Card {idx + 1}: {sector.id}
                </span>
                <label className="inline-flex items-center gap-1.5 text-[11px] font-bold px-2.5 py-1 rounded-lg bg-[#0F172A] text-white cursor-pointer hover:bg-slate-800">
                  <Upload className="w-3 h-3 text-[#D4AF37]" />
                  {uploadingKey === `sector-${sector.id}` ? "Uploading..." : "Upload Picture"}
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (!file) return;
                      handleUploadImage(file, `sector-${sector.id}`, (url) => {
                        setSettings((p) => {
                          const next = [...p.hero.sectors] as HomeSettings["hero"]["sectors"];
                          next[idx] = { ...next[idx], imageUrl: url };
                          return { ...p, hero: { ...p.hero, sectors: next } };
                        });
                      });
                    }}
                  />
                </label>
              </div>

              <div className="h-28 rounded-xl overflow-hidden bg-slate-200 border border-slate-200">
                <img src={sector.imageUrl} alt={sector.title} className="w-full h-full object-cover" />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 mb-1">Title</label>
                  <input
                    type="text"
                    value={sector.title}
                    onChange={(e) =>
                      setSettings((p) => {
                        const next = [...p.hero.sectors] as HomeSettings["hero"]["sectors"];
                        next[idx] = { ...next[idx], title: e.target.value };
                        return { ...p, hero: { ...p.hero, sectors: next } };
                      })
                    }
                    className="w-full border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs bg-white"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 mb-1">Image URL</label>
                  <input
                    type="text"
                    value={sector.imageUrl}
                    onChange={(e) =>
                      setSettings((p) => {
                        const next = [...p.hero.sectors] as HomeSettings["hero"]["sectors"];
                        next[idx] = { ...next[idx], imageUrl: e.target.value };
                        return { ...p, hero: { ...p.hero, sectors: next } };
                      })
                    }
                    className="w-full border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs bg-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-600 mb-1">Short Description</label>
                <input
                  type="text"
                  value={sector.subtitle}
                  onChange={(e) =>
                    setSettings((p) => {
                      const next = [...p.hero.sectors] as HomeSettings["hero"]["sectors"];
                      next[idx] = { ...next[idx], subtitle: e.target.value };
                      return { ...p, hero: { ...p.hero, sectors: next } };
                    })
                  }
                  className="w-full border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs bg-white"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 2. RE-SERVICES SUITE SECTION */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4 shadow-2xs">
        <h2 className="font-serif text-lg font-bold text-[#0F172A] border-b border-slate-100 pb-3 flex items-center gap-2">
          <Layers className="w-5 h-5 text-[#D4AF37]" /> 2. RE-Services Suite Header
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Badge Label</label>
            <input
              type="text"
              value={settings.reServicesSection.badge}
              onChange={(e) =>
                setSettings((p) => ({
                  ...p,
                  reServicesSection: { ...p.reServicesSection, badge: e.target.value },
                }))
              }
              className="w-full border border-slate-200 rounded-xl px-3 py-2 text-xs bg-slate-50"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Section Heading</label>
            <input
              type="text"
              value={settings.reServicesSection.heading}
              onChange={(e) =>
                setSettings((p) => ({
                  ...p,
                  reServicesSection: { ...p.reServicesSection, heading: e.target.value },
                }))
              }
              className="w-full border border-slate-200 rounded-xl px-3 py-2 text-xs bg-slate-50"
            />
          </div>
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1">Section Subtitle</label>
          <input
            type="text"
            value={settings.reServicesSection.subtitle}
            onChange={(e) =>
              setSettings((p) => ({
                ...p,
                reServicesSection: { ...p.reServicesSection, subtitle: e.target.value },
              }))
            }
            className="w-full border border-slate-200 rounded-xl px-3 py-2 text-xs bg-slate-50"
          />
        </div>
      </div>

      {/* 3. PROPERTY & DISCOVERY SECTION HEADINGS + CITY PICTURES */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5 shadow-2xs">
        <h2 className="font-serif text-lg font-bold text-[#0F172A] border-b border-slate-100 pb-3 flex items-center gap-2">
          <Building2 className="w-5 h-5 text-[#D4AF37]" /> 3. Property &amp; Discovery Sections (Text &amp; City Pictures)
        </h2>

        {/* City Pictures */}
        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[#0F172A] flex items-center gap-1.5">
              <ImageIcon className="w-4 h-4 text-[#D4AF37]" /> Default &amp; City Cover Pictures
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {[
              { key: "default", label: "Default City Fallback Image", value: settings.popularCities.defaultCityImage },
              { key: "bengaluru", label: "Bengaluru Cover Image", value: settings.popularCities.cityImages.bengaluru || "" },
              { key: "mumbai", label: "Mumbai Cover Image", value: settings.popularCities.cityImages.mumbai || "" },
              { key: "delhi", label: "Delhi Cover Image", value: settings.popularCities.cityImages.delhi || "" },
            ].map((item) => (
              <div key={item.key} className="bg-white border border-slate-200 rounded-xl p-3 flex items-center gap-3">
                <img
                  src={item.value || settings.popularCities.defaultCityImage}
                  alt={item.label}
                  className="w-14 h-14 rounded-lg object-cover shrink-0 bg-slate-100"
                />
                <div className="flex-1 min-w-0 space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-bold text-slate-700 truncate">{item.label}</span>
                    <label className="text-[10px] font-bold text-[#0F172A] bg-amber-100 px-2 py-0.5 rounded cursor-pointer hover:bg-amber-200 shrink-0">
                      {uploadingKey === `city-${item.key}` ? "..." : "Upload"}
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (!file) return;
                          handleUploadImage(file, `city-${item.key}`, (url) => {
                            setSettings((p) => {
                              if (item.key === "default") {
                                return { ...p, popularCities: { ...p.popularCities, defaultCityImage: url } };
                              }
                              return {
                                ...p,
                                popularCities: {
                                  ...p.popularCities,
                                  cityImages: { ...p.popularCities.cityImages, [item.key]: url },
                                },
                              };
                            });
                          });
                        }}
                      />
                    </label>
                  </div>
                  <input
                    type="text"
                    value={item.value}
                    onChange={(e) => {
                      const val = e.target.value;
                      setSettings((p) => {
                        if (item.key === "default") {
                          return { ...p, popularCities: { ...p.popularCities, defaultCityImage: val } };
                        }
                        return {
                          ...p,
                          popularCities: {
                            ...p.popularCities,
                            cityImages: { ...p.popularCities.cityImages, [item.key]: val },
                          },
                        };
                      });
                    }}
                    className="w-full border border-slate-200 rounded px-2 py-1 text-[11px] bg-slate-50"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Section Headings */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {(
            [
              { key: "popularCities", label: "Popular Cities" },
              { key: "featuredProperties", label: "Featured Verified Listings" },
              { key: "pgSpaces", label: "PG & Co-Living Spaces" },
              { key: "commercialSpaces", label: "Commercial Workspaces" },
              { key: "recentProperties", label: "Recently Added Properties" },
              { key: "popularLocalities", label: "Popular Localities" },
              { key: "trendingProperties", label: "Trending Right Now" },
              { key: "topAgents", label: "Top Verified Agents & Owners" },
            ] as const
          ).map(({ key, label }) => (
            <div key={key} className="border border-slate-200 rounded-xl p-3.5 space-y-2 bg-slate-50/40">
              <div className="text-[11px] font-mono font-bold uppercase text-amber-700">{label}</div>
              <input
                type="text"
                value={settings[key].heading}
                onChange={(e) =>
                  setSettings((p) => ({
                    ...p,
                    [key]: { ...p[key], heading: e.target.value },
                  }))
                }
                placeholder="Heading"
                className="w-full border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs bg-white font-semibold"
              />
              <input
                type="text"
                value={settings[key].subtitle}
                onChange={(e) =>
                  setSettings((p) => ({
                    ...p,
                    [key]: { ...p[key], subtitle: e.target.value },
                  }))
                }
                placeholder="Subtitle"
                className="w-full border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs bg-white"
              />
            </div>
          ))}
        </div>
      </div>

      {/* 4. WHY CHOOSE US */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4 shadow-2xs">
        <h2 className="font-serif text-lg font-bold text-[#0F172A] border-b border-slate-100 pb-3 flex items-center gap-2">
          <MapPin className="w-5 h-5 text-[#D4AF37]" /> 4. Why Choose Us (3 Cards)
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {settings.whyChooseUs.features.map((feat, idx) => (
            <div key={feat.id} className="border border-slate-200 rounded-xl p-3.5 space-y-2 bg-slate-50/50">
              <label className="block text-[11px] font-bold text-slate-500">Card {idx + 1} Title</label>
              <input
                type="text"
                value={feat.title}
                onChange={(e) =>
                  setSettings((p) => {
                    const next = [...p.whyChooseUs.features] as HomeSettings["whyChooseUs"]["features"];
                    next[idx] = { ...next[idx], title: e.target.value };
                    return { ...p, whyChooseUs: { features: next } };
                  })
                }
                className="w-full border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs bg-white font-semibold"
              />
              <label className="block text-[11px] font-bold text-slate-500">Description</label>
              <textarea
                rows={3}
                value={feat.description}
                onChange={(e) =>
                  setSettings((p) => {
                    const next = [...p.whyChooseUs.features] as HomeSettings["whyChooseUs"]["features"];
                    next[idx] = { ...next[idx], description: e.target.value };
                    return { ...p, whyChooseUs: { features: next } };
                  })
                }
                className="w-full border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs bg-white"
              />
            </div>
          ))}
        </div>
      </div>

      {/* 5. TESTIMONIALS & FINAL CTA */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5 shadow-2xs">
        <h2 className="font-serif text-lg font-bold text-[#0F172A] border-b border-slate-100 pb-3 flex items-center gap-2">
          <Star className="w-5 h-5 text-[#D4AF37]" /> 5. Testimonials &amp; Final CTA
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Testimonials Heading</label>
            <input
              type="text"
              value={settings.testimonials.heading}
              onChange={(e) =>
                setSettings((p) => ({
                  ...p,
                  testimonials: { ...p.testimonials, heading: e.target.value },
                }))
              }
              className="w-full border border-slate-200 rounded-xl px-3 py-2 text-xs bg-slate-50"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Testimonials Subtitle</label>
            <input
              type="text"
              value={settings.testimonials.subtitle}
              onChange={(e) =>
                setSettings((p) => ({
                  ...p,
                  testimonials: { ...p.testimonials, subtitle: e.target.value },
                }))
              }
              className="w-full border border-slate-200 rounded-xl px-3 py-2 text-xs bg-slate-50"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {settings.testimonials.items.map((item, idx) => (
            <div key={item.id} className="border border-slate-200 rounded-xl p-3.5 space-y-2 bg-slate-50/50">
              <div className="text-[11px] font-bold text-slate-500">Testimonial {idx + 1}</div>
              <textarea
                rows={3}
                value={item.quote}
                onChange={(e) =>
                  setSettings((p) => {
                    const next = [...p.testimonials.items] as HomeSettings["testimonials"]["items"];
                    next[idx] = { ...next[idx], quote: e.target.value };
                    return { ...p, testimonials: { ...p.testimonials, items: next } };
                  })
                }
                className="w-full border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs bg-white"
              />
              <input
                type="text"
                value={item.name}
                placeholder="Author Name"
                onChange={(e) =>
                  setSettings((p) => {
                    const next = [...p.testimonials.items] as HomeSettings["testimonials"]["items"];
                    next[idx] = { ...next[idx], name: e.target.value };
                    return { ...p, testimonials: { ...p.testimonials, items: next } };
                  })
                }
                className="w-full border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs bg-white font-semibold"
              />
              <input
                type="text"
                value={item.role}
                placeholder="Role / City"
                onChange={(e) =>
                  setSettings((p) => {
                    const next = [...p.testimonials.items] as HomeSettings["testimonials"]["items"];
                    next[idx] = { ...next[idx], role: e.target.value };
                    return { ...p, testimonials: { ...p.testimonials, items: next } };
                  })
                }
                className="w-full border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs bg-white"
              />
            </div>
          ))}
        </div>

        <div className="pt-4 border-t border-slate-100 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Final CTA Heading</label>
            <input
              type="text"
              value={settings.finalCta.heading}
              onChange={(e) =>
                setSettings((p) => ({ ...p, finalCta: { ...p.finalCta, heading: e.target.value } }))
              }
              className="w-full border border-slate-200 rounded-xl px-3 py-2 text-xs bg-slate-50"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Primary / Secondary CTA Labels</label>
            <div className="grid grid-cols-2 gap-2">
              <input
                type="text"
                value={settings.finalCta.primaryCtaText}
                onChange={(e) =>
                  setSettings((p) => ({
                    ...p,
                    finalCta: { ...p.finalCta, primaryCtaText: e.target.value },
                  }))
                }
                className="w-full border border-slate-200 rounded-xl px-3 py-2 text-xs bg-slate-50"
              />
              <input
                type="text"
                value={settings.finalCta.secondaryCtaText}
                onChange={(e) =>
                  setSettings((p) => ({
                    ...p,
                    finalCta: { ...p.finalCta, secondaryCtaText: e.target.value },
                  }))
                }
                className="w-full border border-slate-200 rounded-xl px-3 py-2 text-xs bg-slate-50"
              />
            </div>
          </div>
          <div className="md:col-span-2">
            <label className="block text-xs font-semibold text-slate-600 mb-1">Final CTA Subtitle</label>
            <textarea
              rows={2}
              value={settings.finalCta.subtitle}
              onChange={(e) =>
                setSettings((p) => ({ ...p, finalCta: { ...p.finalCta, subtitle: e.target.value } }))
              }
              className="w-full border border-slate-200 rounded-xl px-3 py-2 text-xs bg-slate-50"
            />
          </div>
        </div>
      </div>
    </form>
  );
}
