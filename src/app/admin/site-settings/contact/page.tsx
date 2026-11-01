"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { 
  ArrowLeft, Save, RefreshCw, Eye, CheckCircle2, AlertCircle, 
  PhoneCall, Mail, MapPin, ShieldCheck, Sparkles, ExternalLink,
  MessageSquare
} from "lucide-react";
import { ContactSettings, DEFAULT_CONTACT_SETTINGS } from "@/lib/siteSettings";

export default function ContactSettingsEditor() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [resetting, setResetting] = useState(false);
  const [notification, setNotification] = useState<{ type: "success" | "error"; message: string } | null>(null);

  // Form State
  const [settings, setSettings] = useState<ContactSettings>(DEFAULT_CONTACT_SETTINGS);

  useEffect(() => {
    async function loadSettings() {
      try {
        const res = await fetch("/api/admin/site-settings/contact");
        if (res.ok) {
          const data = await res.json();
          if (data.settings) {
            setSettings(data.settings);
          }
        } else {
          showNotification("error", "Failed to load saved Contact Us settings");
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
      const res = await fetch("/api/admin/site-settings/contact", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(settings),
      });
      const data = await res.json();
      if (res.ok) {
        setSettings(data.settings);
        showNotification("success", "Contact Us page settings saved and published successfully!");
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
    if (!window.confirm("Are you sure you want to reset the Contact Us page to defaults? All phone numbers, emails, addresses, and copy will be restored.")) {
      return;
    }
    setResetting(true);
    try {
      const res = await fetch("/api/admin/site-settings/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "reset" }),
      });
      const data = await res.json();
      if (res.ok) {
        setSettings(data.settings);
        showNotification("success", "Contact Us page reset to defaults successfully.");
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
          <p className="text-sm font-semibold text-slate-500">Loading Contact Us CMS configuration...</p>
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
              href="/contact"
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
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-mono font-bold tracking-wider uppercase border border-emerald-200">
              CMS Editor
            </div>
            <h1 className="font-serif text-3xl font-bold text-slate-900">
              Contact Page Management
            </h1>
            <p className="text-slate-500 text-sm max-w-2xl">
              Configure the 50% reduced hero banner, direct helpline phone, support desk email, corporate office address, privacy guarantee, and message form header.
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
          SECTION 1: TOP HERO SECTION (Height Reduced by ~50%)
      ───────────────────────────────────────────────────────────── */}
      <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-6">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div>
            <h3 className="font-serif text-xl font-bold text-slate-900 flex items-center gap-2">
              <span className="w-7 h-7 rounded-xl bg-primary/10 text-primary flex items-center justify-center text-xs font-mono font-bold">1</span>
              Top Hero Section
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              The top banner height has been reduced by 50% for optimal layout balance above the contact card grid.
            </p>
          </div>
          <span className="text-[11px] font-mono font-bold bg-amber-50 text-amber-800 border border-amber-200 px-3 py-1 rounded-full">
            Height: -50% Applied
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-1.5 md:col-span-2">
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
              placeholder="We are here to help"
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
              placeholder="Let's Start a Conversation"
            />
          </div>

          <div className="space-y-1.5 md:col-span-2">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider font-mono">
              Hero Subtitle Message
            </label>
            <textarea
              rows={3}
              value={settings.hero.subtitle}
              onChange={(e) =>
                setSettings({ ...settings, hero: { ...settings.hero, subtitle: e.target.value } })
              }
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-800 leading-relaxed resize-none"
              placeholder="Have questions about our premium property services..."
            />
          </div>
        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          SECTION 2: GET IN TOUCH (Helpline, Email, HQ Address)
      ───────────────────────────────────────────────────────────── */}
      <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-6">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div>
            <h3 className="font-serif text-xl font-bold text-slate-900 flex items-center gap-2">
              <span className="w-7 h-7 rounded-xl bg-primary/10 text-primary flex items-center justify-center text-xs font-mono font-bold">2</span>
              Get in Touch Channels & Office Address
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Edit the contact channel cards, telephone number, email desk, and structured corporate headquarters.
            </p>
          </div>
          <span className="text-[11px] font-mono font-bold bg-slate-100 text-slate-600 px-3 py-1 rounded-full">
            Direct Click-to-Call & Mailto
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-1.5 md:col-span-2">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider font-mono">
              Section Heading & Description
            </label>
            <input
              type="text"
              value={settings.getInTouch.heading}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  getInTouch: { ...settings.getInTouch, heading: e.target.value },
                })
              }
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm font-serif font-bold text-slate-900 mb-2"
              placeholder="Get in Touch"
            />
            <textarea
              rows={2}
              value={settings.getInTouch.description}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  getInTouch: { ...settings.getInTouch, description: e.target.value },
                })
              }
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-700 leading-relaxed resize-none"
              placeholder="Fill out the form and our property specialist will reach out within 24 hours..."
            />
          </div>

          {/* Call Us Directly */}
          <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold text-primary font-mono uppercase">
              <PhoneCall className="w-4 h-4 text-emerald-600" />
              <span>Direct Telephone Helpline</span>
            </div>
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-slate-500 uppercase">Card Label</label>
              <input
                type="text"
                value={settings.getInTouch.callUs.heading}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    getInTouch: {
                      ...settings.getInTouch,
                      callUs: { ...settings.getInTouch.callUs, heading: e.target.value },
                    },
                  })
                }
                className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-xs font-mono"
                placeholder="CALL US DIRECTLY"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-slate-500 uppercase">Phone Number</label>
              <input
                type="text"
                value={settings.getInTouch.callUs.phone}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    getInTouch: {
                      ...settings.getInTouch,
                      callUs: { ...settings.getInTouch.callUs, phone: e.target.value },
                    },
                  })
                }
                className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-sm font-bold text-primary"
                placeholder="+91 8000 123 456"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-slate-500 uppercase">Operating Hours</label>
              <input
                type="text"
                value={settings.getInTouch.callUs.hours}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    getInTouch: {
                      ...settings.getInTouch,
                      callUs: { ...settings.getInTouch.callUs, hours: e.target.value },
                    },
                  })
                }
                className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-xs text-slate-600"
                placeholder="Mon – Sat, 9:00 AM – 7:00 PM IST"
              />
            </div>
          </div>

          {/* Email Support */}
          <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold text-primary font-mono uppercase">
              <Mail className="w-4 h-4 text-blue-600" />
              <span>Email Support Desk</span>
            </div>
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-slate-500 uppercase">Card Label</label>
              <input
                type="text"
                value={settings.getInTouch.emailSupport.heading}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    getInTouch: {
                      ...settings.getInTouch,
                      emailSupport: { ...settings.getInTouch.emailSupport, heading: e.target.value },
                    },
                  })
                }
                className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-xs font-mono"
                placeholder="EMAIL SUPPORT"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-slate-500 uppercase">Support Email Address</label>
              <input
                type="email"
                value={settings.getInTouch.emailSupport.email}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    getInTouch: {
                      ...settings.getInTouch,
                      emailSupport: { ...settings.getInTouch.emailSupport, email: e.target.value },
                    },
                  })
                }
                className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-sm font-bold text-primary"
                placeholder="support@rentahouse.in"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-slate-500 uppercase">Response SLA Note</label>
              <input
                type="text"
                value={settings.getInTouch.emailSupport.responseNote}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    getInTouch: {
                      ...settings.getInTouch,
                      emailSupport: { ...settings.getInTouch.emailSupport, responseNote: e.target.value },
                    },
                  })
                }
                className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-xs text-slate-600"
                placeholder="Typical response within 2 hours"
              />
            </div>
          </div>

          {/* Headquarters Address Breakdown */}
          <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-4 md:col-span-2">
            <div className="flex items-center gap-2 text-xs font-bold text-primary font-mono uppercase">
              <MapPin className="w-4 h-4 text-amber-600" />
              <span>Headquarters Corporate Address Breakdown</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              <div className="space-y-1 sm:col-span-2">
                <label className="text-[10px] font-bold text-slate-500 uppercase">Organization / Brand</label>
                <input
                  type="text"
                  value={settings.getInTouch.headquarters.orgName}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      getInTouch: {
                        ...settings.getInTouch,
                        headquarters: { ...settings.getInTouch.headquarters, orgName: e.target.value },
                      },
                    })
                  }
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-xs font-semibold text-primary"
                  placeholder="RE OneStopPage"
                />
              </div>

              <div className="space-y-1 sm:col-span-2">
                <label className="text-[10px] font-bold text-slate-500 uppercase">Building / Tower</label>
                <input
                  type="text"
                  value={settings.getInTouch.headquarters.building}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      getInTouch: {
                        ...settings.getInTouch,
                        headquarters: { ...settings.getInTouch.headquarters, building: e.target.value },
                      },
                    })
                  }
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-xs text-slate-800"
                  placeholder="Corporate Towers"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-500 uppercase">Level / Floor / Locality</label>
                <input
                  type="text"
                  value={settings.getInTouch.headquarters.locality}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      getInTouch: {
                        ...settings.getInTouch,
                        headquarters: { ...settings.getInTouch.headquarters, locality: e.target.value },
                      },
                    })
                  }
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-xs text-slate-800"
                  placeholder="Level 8"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-500 uppercase">Street / Road</label>
                <input
                  type="text"
                  value={settings.getInTouch.headquarters.street}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      getInTouch: {
                        ...settings.getInTouch,
                        headquarters: { ...settings.getInTouch.headquarters, street: e.target.value },
                      },
                    })
                  }
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-xs text-slate-800"
                  placeholder="Outer Ring Road"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-500 uppercase">City</label>
                <input
                  type="text"
                  value={settings.getInTouch.headquarters.city}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      getInTouch: {
                        ...settings.getInTouch,
                        headquarters: { ...settings.getInTouch.headquarters, city: e.target.value },
                      },
                    })
                  }
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-xs text-slate-800"
                  placeholder="Bengaluru"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-500 uppercase">State</label>
                <input
                  type="text"
                  value={settings.getInTouch.headquarters.state}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      getInTouch: {
                        ...settings.getInTouch,
                        headquarters: { ...settings.getInTouch.headquarters, state: e.target.value },
                      },
                    })
                  }
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-xs text-slate-800"
                  placeholder="Karnataka"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-500 uppercase">Postal Code</label>
                <input
                  type="text"
                  value={settings.getInTouch.headquarters.postalCode}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      getInTouch: {
                        ...settings.getInTouch,
                        headquarters: { ...settings.getInTouch.headquarters, postalCode: e.target.value },
                      },
                    })
                  }
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-xs text-slate-800"
                  placeholder="560103"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-500 uppercase">Country</label>
                <input
                  type="text"
                  value={settings.getInTouch.headquarters.country}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      getInTouch: {
                        ...settings.getInTouch,
                        headquarters: { ...settings.getInTouch.headquarters, country: e.target.value },
                      },
                    })
                  }
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-xs text-slate-800"
                  placeholder="India"
                />
              </div>
            </div>
          </div>

          {/* Privacy Guarantee Note */}
          <div className="space-y-1.5 md:col-span-2">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider font-mono">
              Privacy Guarantee Note
            </label>
            <input
              type="text"
              value={settings.getInTouch.privacyText}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  getInTouch: { ...settings.getInTouch, privacyText: e.target.value },
                })
              }
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-700"
              placeholder="Your contact details are never shared with unauthorized third parties or unverified brokers."
            />
          </div>
        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          SECTION 3: SEND US A MESSAGE FORM HEADER
      ───────────────────────────────────────────────────────────── */}
      <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-6">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div>
            <h3 className="font-serif text-xl font-bold text-slate-900 flex items-center gap-2">
              <span className="w-7 h-7 rounded-xl bg-primary/10 text-primary flex items-center justify-center text-xs font-mono font-bold">3</span>
              Send Us a Message Form Header
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Edit the form title and introductory instructions displayed above the contact input fields.
            </p>
          </div>
          <span className="text-[11px] font-mono font-bold bg-slate-100 text-slate-600 px-3 py-1 rounded-full">
            Form Workflow Protected
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-1.5 md:col-span-2">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider font-mono">
              Form Header Title
            </label>
            <input
              type="text"
              value={settings.sendUsMessage.heading}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  sendUsMessage: { ...settings.sendUsMessage, heading: e.target.value },
                })
              }
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-base font-serif font-bold text-slate-900"
              placeholder="Send Us a Message"
            />
          </div>

          <div className="space-y-1.5 md:col-span-2">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider font-mono">
              Form Header Description
            </label>
            <textarea
              rows={2}
              value={settings.sendUsMessage.description}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  sendUsMessage: { ...settings.sendUsMessage, description: e.target.value },
                })
              }
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-700 leading-relaxed resize-none"
              placeholder="Please provide your details below and specify what you need help with."
            />
          </div>

          <div className="md:col-span-2 p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between text-xs text-slate-600">
            <span>Submit Button Text: <strong>Send Contact Message</strong></span>
            <span className="font-mono text-slate-500">API Endpoint: /api/contact</span>
          </div>
        </div>
      </div>

      {/* Floating Save Footer */}
      <div className="sticky bottom-6 bg-[#0F172A]/95 backdrop-blur-md rounded-2xl p-4 border border-slate-800 shadow-2xl flex items-center justify-between gap-4 z-40">
        <div className="flex items-center gap-3 text-xs text-slate-300">
          <Sparkles className="w-4 h-4 text-[#D4AF37]" />
          <span>Contact form validation, submission, and phone formatting remain protected.</span>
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
