"use client";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ComingSoonView from "@/components/common/ComingSoonView";
import InnerDynamicLayout from "@/components/ads/InnerDynamicLayout";
import { MapPin, Phone, Mail, Send, MessageSquare, CheckCircle2, X, AlertCircle } from "lucide-react";
import { useState, Suspense, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { ContactSettings, DEFAULT_CONTACT_SETTINGS } from "@/lib/siteSettings";

/* ─────────────────────────────────────────
   Animated Popup Toast
───────────────────────────────────────── */
function Toast({
  type,
  message,
  onClose,
}: {
  type: "success" | "error";
  message: string;
  onClose: () => void;
}) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 10);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const t = setTimeout(() => {
      setVisible(false);
      setTimeout(onClose, 400);
    }, 5000);
    return () => clearTimeout(t);
  }, [onClose]);

  const isSuccess = type === "success";

  const handleClose = () => {
    setVisible(false);
    setTimeout(onClose, 400);
  };

  return (
    <div className="fixed inset-0 z-50 pointer-events-none flex items-start justify-center px-4 pt-6">
      <div
        className={`
          pointer-events-auto w-full max-w-md
          transition-all duration-500 ease-out
          ${visible ? "opacity-100 translate-y-0 scale-100" : "opacity-0 -translate-y-8 scale-95"}
        `}
      >
        <div className={`relative rounded-2xl shadow-2xl overflow-hidden border ${isSuccess ? "bg-white border-green-200" : "bg-white border-red-200"}`}>
          <div className={`h-1.5 w-full ${isSuccess ? "bg-gradient-to-r from-green-400 to-emerald-500" : "bg-gradient-to-r from-red-400 to-rose-500"}`} />

          <div
            className={`h-0.5 ${isSuccess ? "bg-green-300/60" : "bg-red-300/60"}`}
            style={{
              animation: "shrink 5s linear forwards",
              transformOrigin: "left",
            }}
          />

          <div className="p-5 flex items-start gap-4">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${isSuccess ? "bg-green-100 text-green-600" : "bg-red-100 text-red-600"}`}>
              {isSuccess ? <CheckCircle2 className="w-5 h-5" /> : <AlertCircle className="w-5 h-5" />}
            </div>

            <div className="flex-1 min-w-0 pr-2">
              <h4 className={`text-sm font-bold font-serif ${isSuccess ? "text-slate-900" : "text-red-900"}`}>
                {isSuccess ? "Message Received!" : "Error Sending Message"}
              </h4>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                {message}
              </p>
            </div>

            <button
              onClick={handleClose}
              className="text-slate-400 hover:text-slate-600 p-1 rounded-lg hover:bg-slate-100 transition shrink-0 cursor-pointer"
              aria-label="Close notification"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      <style jsx global>{`
        @keyframes shrink {
          from { transform: scaleX(1); }
          to   { transform: scaleX(0); }
        }
      `}</style>
    </div>
  );
}

interface ContactFormProps {
  isRestrictedMode?: boolean;
  initialAds?: any[];
  initialTestMode?: boolean;
  settings?: ContactSettings;
}

function ContactFormInner({ isRestrictedMode: propRestrictedMode, initialAds, initialTestMode, settings: initialSettings }: ContactFormProps) {
  const searchParams = useSearchParams();
  const isFeedbackMode = searchParams.get("type") === "feedback";

  const [settings, setSettings] = useState<ContactSettings>(initialSettings || DEFAULT_CONTACT_SETTINGS);
  const [comingSoonInfo, setComingSoonInfo] = useState<{ isComingSoon: boolean; isHomeOverride: boolean; remarks?: string } | null>(null);

  useEffect(() => {
    async function checkComingSoonAndSettings() {
      try {
        const res = await fetch("/api/coming-soon/status", { cache: "no-store" });
        if (res.ok) {
          const data = await res.json();
          const info = data.statuses?.["contact"];
          setComingSoonInfo({
            isComingSoon: Boolean(info?.effective),
            isHomeOverride: Boolean(info?.isOverriddenByHome || data.homeOverrideActive),
            remarks: info?.remarks,
          });
        }
      } catch (e) {
        // Fallback
      }

      if (!initialSettings) {
        try {
          const resSettings = await fetch("/api/site-settings/contact");
          if (resSettings.ok) {
            const data = await resSettings.json();
            if (data.settings) setSettings(data.settings);
          }
        } catch (e) {
          // fallback to defaults
        }
      }
    }
    checkComingSoonAndSettings();

    const onFocus = () => checkComingSoonAndSettings();
    window.addEventListener("focus", onFocus);
    return () => window.removeEventListener("focus", onFocus);
  }, [initialSettings]);

  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [showToast, setShowToast] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMessage("");

    const form = e.currentTarget;
    const formData = new FormData(form);
    const data = {
      type: isFeedbackMode ? "Feedback" : "Contact",
      name: `${formData.get("firstName")} ${formData.get("lastName")}`.trim(),
      phone: formData.get("phone"),
      email: formData.get("email"),
      message: formData.get("message"),
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) throw new Error("Failed to send message");

      setStatus("success");
      setShowToast(true);
      form.reset();
    } catch (err: any) {
      console.error(err);
      setStatus("error");
      setErrorMessage(err.message || "Something went wrong. Please try again.");
      setShowToast(true);
    }
  };

  const successMsg = isFeedbackMode
    ? "Your thoughts have reached our team! We genuinely read every word — your feedback directly shapes how we improve RE OneStopPage for thousands of users."
    : "Your message has landed safely with us. Our support team will reach out to you within 24 hours. We look forward to connecting with you!";

  if (comingSoonInfo?.isComingSoon) {
    return (
      <ComingSoonView
        pageKey="contact"
        pageName="Contact Us"
        pageType="Static Page"
        isHomeOverride={comingSoonInfo.isHomeOverride}
        customMessage={comingSoonInfo.remarks}
      />
    );
  }

  const effectiveRestricted = comingSoonInfo?.isHomeOverride ?? propRestrictedMode ?? false;

  const hq = settings.getInTouch.headquarters;
  const fullAddress = [hq.locality, hq.street, hq.city, `${hq.state} ${hq.postalCode}`]
    .filter(Boolean)
    .join(", ");

  const cleanPhoneLink = `tel:${(settings.getInTouch.callUs.phone || "").replace(/[^\d+]/g, "")}`;
  const emailLink = `mailto:${settings.getInTouch.emailSupport.email}`;

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      {/* Popup Toast */}
      {showToast && (
        <Toast
          type={status === "success" ? "success" : "error"}
          message={status === "success" ? successMsg : errorMessage}
          onClose={() => {
            setShowToast(false);
            if (status === "success") setStatus("idle");
          }}
        />
      )}

      <Navbar isRestrictedMode={effectiveRestricted} />

      <main className="flex-grow">
        {/* Hero Section — Reduced by ~50% in height */}
        <div className="relative bg-primary pt-16 pb-20 overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
            <div className="absolute -top-[20%] -right-[10%] w-[50%] h-[100%] rounded-full bg-gradient-to-br from-accent/20 to-transparent blur-3xl opacity-50 transform rotate-12"></div>
            <div className="absolute -bottom-[20%] -left-[10%] w-[50%] h-[100%] rounded-full bg-gradient-to-tr from-white/5 to-transparent blur-3xl opacity-30 transform -rotate-12"></div>
          </div>

          <div className="max-w-7xl mx-auto px-5 md:px-8 relative z-10 text-center">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 text-accent text-xs font-mono font-semibold tracking-wider uppercase backdrop-blur-md border border-white/10 mb-4">
              <MessageSquare className="w-3.5 h-3.5" />
              <span>{isFeedbackMode ? "Feedback & Suggestions" : (settings.hero.badge || "We are here to help")}</span>
            </div>
            <h1 className="font-serif text-3xl sm:text-5xl font-bold text-secondary mb-4 tracking-tight">
              {isFeedbackMode ? "Help Us Build Better" : settings.hero.heading}
            </h1>
            <p className="text-secondary/70 max-w-2xl mx-auto text-sm sm:text-base font-light leading-relaxed">
              {isFeedbackMode
                ? "Have an idea, spotted a bug, or want to suggest a new feature? We read every submission directly and continuously evolve RE OneStopPage based on your input."
                : settings.hero.subtitle}
            </p>
          </div>
        </div>

        {/* Content Section */}
        <div className="max-w-7xl mx-auto px-5 md:px-8 -mt-10 relative z-20 pb-28">
          <InnerDynamicLayout page="inner" maxWidth="max-w-7xl" initialAds={initialAds} initialTestMode={initialTestMode}>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Info Cards */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-white p-8 rounded-3xl border border-line shadow-sm space-y-8">
                <div>
                  <h3 className="font-serif text-2xl font-bold text-primary mb-2">
                    {isFeedbackMode ? "Your Voice Matters" : settings.getInTouch.heading}
                  </h3>
                  <p className="text-sm text-slate-500 leading-relaxed">
                    {isFeedbackMode
                      ? "Whether you are a buyer, seller, tenant, or real estate professional — your feedback is directly reviewed by our product engineering team."
                      : settings.getInTouch.description}
                  </p>
                </div>

                <div className="space-y-6">
                  {/* Call Us Directly */}
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-secondary border border-line flex items-center justify-center text-accent shrink-0 shadow-xs">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-wider font-mono">
                        {settings.getInTouch.callUs.heading || "Call Us Directly"}
                      </p>
                      <a href={cleanPhoneLink} className="text-base font-bold text-primary hover:text-accent transition mt-0.5 block">
                        {settings.getInTouch.callUs.phone}
                      </a>
                      <p className="text-xs text-slate-400 mt-0.5">
                        {settings.getInTouch.callUs.hours}
                      </p>
                    </div>
                  </div>

                  {/* Email Support */}
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-secondary border border-line flex items-center justify-center text-accent shrink-0 shadow-xs">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-wider font-mono">
                        {settings.getInTouch.emailSupport.heading || "Email Support"}
                      </p>
                      <a href={emailLink} className="text-base font-bold text-primary hover:text-accent transition mt-0.5 block">
                        {settings.getInTouch.emailSupport.email}
                      </a>
                      <p className="text-xs text-slate-400 mt-0.5">
                        {settings.getInTouch.emailSupport.responseNote}
                      </p>
                    </div>
                  </div>

                  {/* Headquarters */}
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-secondary border border-line flex items-center justify-center text-accent shrink-0 shadow-xs">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-wider font-mono">
                        {hq.heading || "Headquarters"}
                      </p>
                      <p className="text-sm font-semibold text-primary mt-0.5">
                        {hq.orgName} {hq.building ? `— ${hq.building}` : ""}
                      </p>
                      <p className="text-xs text-slate-400 mt-0.5 leading-relaxed">
                        {fullAddress || "Bengaluru, Karnataka"}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-secondary border border-line">
                  <p className="text-xs text-slate-600 leading-relaxed font-medium">
                    {isFeedbackMode ? (
                      <>
                        💡 <strong className="text-primary font-bold">Quick Tip:</strong> Need help with a specific property transaction? You can also email our support desk directly at <span className="font-mono text-accent">{settings.getInTouch.emailSupport.email}</span>.
                      </>
                    ) : (
                      <>
                        🔒 <strong className="text-primary font-bold">Privacy Guarantee:</strong> {settings.getInTouch.privacyText}
                      </>
                    )}
                  </p>
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-7 bg-white p-8 sm:p-12 rounded-3xl border border-line shadow-sm">
              <h3 className="font-serif text-2xl font-bold text-primary mb-2">
                {isFeedbackMode ? "Submit Your Feedback" : settings.sendUsMessage.heading}
              </h3>
              <p className="text-sm text-slate-500 mb-8 leading-relaxed">
                {isFeedbackMode
                  ? "Share your suggestions, feature requests, or report an issue. We appreciate you taking the time to help us improve."
                  : settings.sendUsMessage.description}
              </p>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-wider ml-1">First Name</label>
                    <input
                      required
                      name="firstName"
                      type="text"
                      className="w-full px-5 py-4 rounded-xl border border-line/60 focus:border-accent outline-none transition-all bg-slate-50/50 hover:bg-slate-50"
                      placeholder="John"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-wider ml-1">Last Name</label>
                    <input
                      required
                      name="lastName"
                      type="text"
                      className="w-full px-5 py-4 rounded-xl border border-line/60 focus:border-accent outline-none transition-all bg-slate-50/50 hover:bg-slate-50"
                      placeholder="Doe"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-wider ml-1">Email Address</label>
                    <input
                      required
                      name="email"
                      type="email"
                      className="w-full px-5 py-4 rounded-xl border-2 border-line/60 focus:border-primary outline-none transition-all bg-slate-50/50 hover:bg-slate-50"
                      placeholder="john@example.com"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-wider ml-1">Phone Number</label>
                    <input
                      required
                      name="phone"
                      type="tel"
                      maxLength={10}
                      onInput={(e) => { e.currentTarget.value = e.currentTarget.value.replace(/[^0-9]/g, '').slice(0, 10); }}
                      className="w-full px-5 py-4 rounded-xl border border-line/60 focus:border-accent outline-none transition-all bg-slate-50/50 hover:bg-slate-50"
                      placeholder="9876543210"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-wider ml-1">
                    {isFeedbackMode ? "Your Feedback / Suggestion" : "How can we help?"}
                  </label>
                  <textarea
                    required
                    name="message"
                    rows={4}
                    className="w-full px-5 py-4 rounded-xl border-2 border-line/60 focus:border-primary outline-none transition-all bg-slate-50/50 hover:bg-slate-50 resize-none"
                    placeholder={isFeedbackMode ? "Share your feedback or suggestions with us..." : "Tell us about your requirements..."}
                  ></textarea>
                </div>

                <button
                  disabled={status === "loading"}
                  type="submit"
                  className="w-full bg-primary text-white font-bold py-4 rounded-xl hover:bg-primary/90 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-2 group disabled:opacity-70 cursor-pointer"
                >
                  <span>{status === "loading" ? "Sending..." : isFeedbackMode ? "Submit Feedback" : (settings.sendUsMessage.buttonText || "Send Contact Message")}</span>
                  <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </form>
            </div>
          </div>
          </InnerDynamicLayout>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default function ContactFormContent(props: ContactFormProps) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-slate-50 flex items-center justify-center text-xs text-slate-500 font-mono">Loading form...</div>}>
      <ContactFormInner {...props} />
    </Suspense>
  );
}
