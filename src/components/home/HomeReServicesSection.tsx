"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { 
  Home, BadgeCheck, Key, Building, Users, Wrench, 
  ShieldCheck, FileText, Scale, Sparkles, ArrowRight, 
  CheckCircle2, Compass, Clock
} from "lucide-react";

interface ReServiceData {
  id: string;
  slug: string;
  name: string;
  description: string | null;
  icon: string | null;
  displayOrder: number;
}

const SERVICE_ICONS: Record<string, React.ElementType> = {
  buying: Home,
  selling: BadgeCheck,
  renting: Key,
  leasing: Building,
  pg_sharing: Users,
  maintenance: Wrench,
  inspection: ShieldCheck,
  document_drafting: FileText,
  documentation: CheckCircle2,
  legal_reference: Scale,
};

export default function HomeReServicesSection({
  services,
  sectionHeader,
}: {
  services: ReServiceData[];
  sectionHeader?: { badge: string; heading: string; subtitle: string };
}) {
  const [comingSoonStatuses, setComingSoonStatuses] = useState<Record<string, { effective: boolean }>>({});

  useEffect(() => {
    async function fetchComingSoon() {
      try {
        const res = await fetch("/api/coming-soon/status", { cache: "no-store" });
        if (res.ok) {
          const data = await res.json();
          if (data.statuses) {
            setComingSoonStatuses(data.statuses);
          }
        }
      } catch (err) {
        // ignore
      }
    }
    fetchComingSoon();

    const onFocus = () => fetchComingSoon();
    window.addEventListener("focus", onFocus);
    return () => window.removeEventListener("focus", onFocus);
  }, []);

  const getComingSoonStatus = (slug: string) => {
    let key = slug.toLowerCase().replace(/_/g, "-");
    if (key === "pg") key = "pg-sharing";
    return comingSoonStatuses[key]?.effective === true;
  };

  if (!services || services.length === 0) return null;

  return (
    <section className="py-16 bg-gradient-to-b from-white via-slate-50 to-white border-y border-line">
      <div className="max-w-7xl mx-auto px-5 md:px-8 space-y-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 border border-accent/25 text-accent text-xs font-bold font-mono tracking-wider uppercase">
              <Sparkles className="w-3.5 h-3.5" /> {sectionHeader?.badge || "RE-Services Suite"}
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-primary tracking-tight">
              {sectionHeader?.heading || "Comprehensive Real Estate Services"}
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 max-w-2xl font-medium">
              {sectionHeader?.subtitle ||
                "Explore our dynamic suite of end-to-end property solutions. Managed by assigned specialists with full administrative and legal backing."}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 self-start md:self-auto">
            <Link
              href="/services/selling"
              className="inline-flex items-center gap-2 bg-[#D4AF37] hover:bg-amber-500 text-slate-950 font-bold text-xs px-5 py-3 rounded-full transition shadow-sm hover:shadow"
            >
              <span>Selling Workflow</span>
              <ArrowRight className="w-3.5 h-3.5 text-slate-950" />
            </Link>
            <Link
              href="/services/buying"
              className="inline-flex items-center gap-2 bg-primary hover:bg-slate-800 text-white font-bold text-xs px-5 py-3 rounded-full transition shadow-sm hover:shadow"
            >
              <span>Buying Workflow</span>
              <ArrowRight className="w-3.5 h-3.5 text-accent" />
            </Link>
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5">
          {services.map((service, index) => {
            const IconComponent = SERVICE_ICONS[service.slug.toLowerCase()] || Compass;
            const isBuying = service.slug.toLowerCase() === "buying";
            const isSelling = service.slug.toLowerCase() === "selling";
            const isComingSoon = getComingSoonStatus(service.slug);
            const targetHref = isBuying 
              ? "/services/buying" 
              : isSelling 
              ? "/services/selling" 
              : service.slug === "pg_sharing" || service.slug === "pg-sharing"
              ? "/services/pg-sharing"
              : `/services/${service.slug}`;

            return (
              <div
                key={service.id || service.slug}
                className={`relative group rounded-2xl p-5 border transition-all duration-300 flex flex-col justify-between ${
                  isComingSoon
                    ? "bg-amber-50/40 text-primary border-amber-300 hover:border-amber-400 hover:shadow-md hover:-translate-y-1"
                    : isBuying
                    ? "bg-gradient-to-br from-slate-900 to-primary text-white border-accent/40 shadow-md hover:shadow-xl hover:-translate-y-1"
                    : "bg-white text-primary border-line hover:border-accent/40 hover:shadow-md hover:-translate-y-1"
                }`}
              >
                {/* Badge if Coming Soon or Flagship */}
                {isComingSoon ? (
                  <span className="absolute top-3.5 right-3.5 text-[9px] font-mono font-bold uppercase tracking-wider bg-amber-500 text-slate-950 px-2 py-0.5 rounded-full shadow-2xs">
                    Coming Soon
                  </span>
                ) : isBuying ? (
                  <span className="absolute top-3.5 right-3.5 text-[9px] font-mono font-bold uppercase tracking-wider bg-accent text-primary px-2 py-0.5 rounded-full shadow-xs">
                    Flagship
                  </span>
                ) : null}

                <div>
                  {/* Icon */}
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-transform group-hover:scale-110 ${
                      isComingSoon
                        ? "bg-amber-100 border border-amber-300 text-amber-800"
                        : isBuying
                        ? "bg-accent/20 border border-accent/40 text-accent"
                        : "bg-paper border border-line text-accent group-hover:bg-accent group-hover:text-primary"
                    }`}
                  >
                    <IconComponent className="w-6 h-6" />
                  </div>

                  {/* Title */}
                  <h3
                    className={`font-serif text-lg font-bold mb-1.5 ${
                      isComingSoon ? "text-slate-900 group-hover:text-amber-800" : isBuying ? "text-white" : "text-primary group-hover:text-accent transition-colors"
                    }`}
                  >
                    {service.name}
                  </h3>

                  {/* Description */}
                  <p
                    className={`text-xs leading-relaxed line-clamp-3 mb-5 font-medium ${
                      isComingSoon ? "text-slate-600" : isBuying ? "text-slate-300" : "text-slate-500"
                    }`}
                  >
                    {service.description || "Certified property solution tailored to your personal or commercial requirements."}
                  </p>
                </div>

                {/* Card CTA */}
                <Link
                  href={targetHref}
                  className={`inline-flex items-center justify-between text-xs font-bold pt-3 border-t transition-colors ${
                    isComingSoon
                      ? "text-amber-800 border-amber-200 group-hover:text-amber-950"
                      : isBuying
                      ? "text-accent border-white/10 group-hover:text-accent-hover"
                      : "text-accent border-line group-hover:text-accent-hover"
                  }`}
                >
                  <span>{isComingSoon ? "Coming Soon Screen" : isBuying ? "Launch Matchmaker" : "Explore Service"}</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
