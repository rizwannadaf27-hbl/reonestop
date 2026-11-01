"use client";

import React, { useState, useEffect } from "react";
import { Sparkles, Phone, Mail, MapPin, Send, RefreshCw, Check, AlertCircle } from "lucide-react";

interface Props {
  serviceName: string;
  serviceSlug: string;
}

export default function ServiceInquiryForm({ serviceName, serviceSlug }: Props) {
  const [name, setName] = useState("");
  const [contactNumber, setContactNumber] = useState("");
  const [email, setEmail] = useState("");
  const [city, setCity] = useState("");
  const [location, setLocation] = useState("");
  const [message, setMessage] = useState("");
  
  const [loading, setLoading] = useState(false);
  const [submittedCode, setSubmittedCode] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadUser() {
      try {
        const res = await fetch("/api/auth/me");
        if (res.ok) {
          const data = await res.json();
          if (data.user) {
            if (data.user.name) setName(data.user.name);
            if (data.user.email) setEmail(data.user.email);
            if (data.user.phoneNumber) setContactNumber(data.user.phoneNumber);
          }
        }
      } catch (err) {
        // Guest user
      }
    }
    loadUser();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const cleanContact = contactNumber.replace(/\D/g, "");
    if (!cleanContact || cleanContact.length < 10) {
      setError("Please enter a valid 10-digit contact number.");
      return;
    }

    if (!city.trim()) {
      setError("City is required.");
      return;
    }
    if (!location.trim()) {
      setError("Location is required.");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/requirements", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          service: serviceName,
          category: serviceName,
          subcategory: "Direct Inquiry",
          city: city.trim(),
          location: location.trim(),
          contactNumber: cleanContact,
          email: email.trim() || null,
          userName: name.trim() || null,
          message: message.trim() || null,
          specifications: {
            service: serviceName,
            slug: serviceSlug,
            inquiryNotes: message.trim(),
          },
        }),
      });

      const data = await res.json();
      const code = data.requirementCode || data.requirement?.requirementCode;
      if (res.ok && code) {
        setSubmittedCode(code);
      } else {
        setError(data.error || "Failed to submit inquiry. Please try again.");
      }
    } catch (err: any) {
      setError(err.message || "An unexpected error occurred.");
    } finally {
      setLoading(false);
    }
  };

  if (submittedCode) {
    return (
      <div className="bg-white border border-line rounded-3xl p-6 sm:p-7 shadow-sm text-center space-y-4">
        <div className="w-14 h-14 rounded-full bg-emerald-100 border border-emerald-300 text-emerald-600 mx-auto grid place-items-center">
          <Check className="w-7 h-7 stroke-[3]" />
        </div>
        <div className="space-y-1">
          <h3 className="font-serif text-xl font-bold text-primary">Inquiry Registered</h3>
          <p className="text-xs text-slate-500">Your requirement code:</p>
          <div className="bg-slate-900 text-white rounded-xl py-2 px-4 border border-slate-800 font-mono text-sm font-bold tracking-wider inline-block">
            {submittedCode}
          </div>
        </div>
        <p className="text-xs text-slate-600 leading-relaxed font-medium">
          Our assigned {serviceName} team has received your request and will reach out to you shortly.
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmittedCode(null);
            setMessage("");
          }}
          className="text-xs font-bold text-accent hover:underline pt-2 block mx-auto"
        >
          Submit another requirement
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white border border-line rounded-3xl p-6 sm:p-7 shadow-sm space-y-5">
      <div>
        <div className="inline-flex items-center gap-1 text-[10px] font-mono font-bold text-accent uppercase tracking-widest mb-1">
          <Sparkles className="w-3 h-3" /> Quick Connect
        </div>
        <h3 className="font-serif text-lg font-bold text-primary">
          Inquire with {serviceName} Desk
        </h3>
        <p className="text-xs text-slate-500 mt-0.5">
          Submit your requirements to our assigned specialists.
        </p>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 text-xs rounded-xl p-3 flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-3.5 text-xs text-left">
        <div>
          <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1 text-[10px]">
            Your Name
          </label>
          <input
            type="text"
            placeholder="e.g. Ananya Rao"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-3 py-2 rounded-xl border border-line bg-paper text-primary text-xs focus:outline-none focus:ring-1 focus:ring-accent"
          />
        </div>

        <div>
          <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1 text-[10px]">
            Contact Number <span className="text-red-500">*</span>
          </label>
          <div className="relative">
            <Phone className="absolute left-3 top-2.5 w-3.5 h-3.5 text-slate-400" />
            <input
              type="tel"
              placeholder="10-digit number"
              value={contactNumber}
              onChange={(e) => setContactNumber(e.target.value)}
              required
              className="w-full pl-9 pr-3 py-2 rounded-xl border border-line bg-paper text-primary text-xs focus:outline-none focus:ring-1 focus:ring-accent"
            />
          </div>
        </div>

        <div>
          <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1 text-[10px]">
            Email Address (Optional)
          </label>
          <div className="relative">
            <Mail className="absolute left-3 top-2.5 w-3.5 h-3.5 text-slate-400" />
            <input
              type="email"
              placeholder="email@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full pl-9 pr-3 py-2 rounded-xl border border-line bg-paper text-primary text-xs focus:outline-none focus:ring-1 focus:ring-accent"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <div>
            <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1 text-[10px]">
              City <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              placeholder="City"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              required
              className="w-full px-3 py-2 rounded-xl border border-line bg-paper text-primary text-xs focus:outline-none focus:ring-1 focus:ring-accent"
            />
          </div>
          <div>
            <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1 text-[10px]">
              Location <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              placeholder="Locality"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              required
              className="w-full px-3 py-2 rounded-xl border border-line bg-paper text-primary text-xs focus:outline-none focus:ring-1 focus:ring-accent"
            />
          </div>
        </div>

        <div>
          <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1 text-[10px]">
            Requirement Notes / Details
          </label>
          <textarea
            rows={3}
            placeholder={`Describe your ${serviceName.toLowerCase()} requirement...`}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="w-full p-2.5 rounded-xl border border-line bg-paper text-primary text-xs focus:outline-none focus:ring-1 focus:ring-accent"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full py-2.5 rounded-xl bg-accent hover:bg-accent-hover text-primary font-bold text-xs uppercase tracking-wider transition shadow-sm flex items-center justify-center gap-1.5 disabled:opacity-50"
        >
          {loading ? (
            <>
              <RefreshCw className="w-3.5 h-3.5 animate-spin" />
              <span>Sending...</span>
            </>
          ) : (
            <>
              <Send className="w-3.5 h-3.5" />
              <span>Submit Requirement</span>
            </>
          )}
        </button>
      </form>
    </div>
  );
}
