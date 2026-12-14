"use client";

import React, { useEffect, useState } from "react";
import {
  Home,
  BadgeCheck,
  Key,
  Building,
  Users,
  Wrench,
  ShieldCheck,
  FileText,
  CheckCircle2,
  Scale,
  Layers,
  Map,
  Factory,
  Building2,
  SlidersHorizontal,
} from "lucide-react";
import {
  DEFAULT_RE_SERVICES,
  PROPERTY_CATEGORIES,
  ServiceOption,
  normalizeServiceSlug,
} from "@/lib/serviceFilter";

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

const CATEGORY_ICONS: Record<string, React.ElementType> = {
  houses: Home,
  lands: Map,
  industrial: Factory,
  commercial: Building2,
};

interface ServiceFilterBarProps {
  selectedService: string;
  onSelectService: (slug: string) => void;
  selectedCategory?: string;
  onSelectCategory?: (categoryKey: string) => void;
  showCategoryFilter?: boolean;
  serviceCounts?: Record<string, number>;
  totalCount?: number;
  onlyEnabledServices?: boolean;
  className?: string;
}

export default function ServiceFilterBar({
  selectedService,
  onSelectService,
  selectedCategory = "all",
  onSelectCategory,
  showCategoryFilter = false,
  serviceCounts,
  totalCount,
  onlyEnabledServices = false,
  className = "",
}: ServiceFilterBarProps) {
  const [services, setServices] = useState<ServiceOption[]>(DEFAULT_RE_SERVICES);

  useEffect(() => {
    let active = true;
    async function loadServices() {
      try {
        const res = await fetch(onlyEnabledServices ? "/api/services" : "/api/services?all=true");
        if (res.ok) {
          const data = await res.json();
          if (active && Array.isArray(data.services) && data.services.length > 0) {
            setServices(
              onlyEnabledServices
                ? data.services.filter((s: ServiceOption) => s.isActive !== false)
                : data.services
            );
          }
        }
      } catch {
        // Fallback to DEFAULT_RE_SERVICES
      }
    }
    loadServices();
    return () => {
      active = false;
    };
  }, [onlyEnabledServices]);

  return (
    <div className={`bg-white p-3.5 rounded-2xl border border-slate-200 shadow-xs space-y-3 ${className}`}>
      {/* Services Row */}
      <div className="space-y-2">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
            <SlidersHorizontal className="w-3.5 h-3.5 text-[#D4AF37]" />
            Filter by RE-Service
          </span>
          {selectedService !== "all" && (
            <button
              type="button"
              onClick={() => onSelectService("all")}
              className="text-[11px] font-semibold text-amber-700 hover:text-amber-900 cursor-pointer"
            >
              Reset Service
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => onSelectService("all")}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer inline-flex items-center gap-1.5 ${
              selectedService === "all"
                ? "bg-[#0F172A] text-white shadow-xs"
                : "bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-200"
            }`}
          >
            <Layers className={`w-3.5 h-3.5 ${selectedService === "all" ? "text-[#D4AF37]" : "text-slate-400"}`} />
            <span>All Services</span>
            {typeof totalCount === "number" && (
              <span
                className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono font-bold ${
                  selectedService === "all" ? "bg-[#D4AF37] text-[#0F172A]" : "bg-slate-200 text-slate-700"
                }`}
              >
                {totalCount}
              </span>
            )}
          </button>

          {services.map((svc) => {
            const norm = normalizeServiceSlug(svc.slug);
            const Icon = SERVICE_ICONS[norm] || Building2;
            const isSelected = normalizeServiceSlug(selectedService) === norm;
            const count = serviceCounts?.[norm];

            return (
              <button
                key={svc.id || svc.slug}
                type="button"
                onClick={() => onSelectService(norm)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer inline-flex items-center gap-1.5 ${
                  isSelected
                    ? "bg-[#0F172A] text-white shadow-xs"
                    : "bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-200"
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isSelected ? "text-[#D4AF37]" : "text-slate-400"}`} />
                <span>{svc.name}</span>
                {typeof count === "number" && (
                  <span
                    className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono font-bold ${
                      isSelected ? "bg-[#D4AF37] text-[#0F172A]" : "bg-slate-200 text-slate-700"
                    }`}
                  >
                    {count}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Optional Category Row */}
      {showCategoryFilter && onSelectCategory && (
        <div className="pt-2.5 border-t border-slate-100 flex flex-wrap items-center gap-1.5">
          <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-400 mr-1">
            Category:
          </span>
          <button
            type="button"
            onClick={() => onSelectCategory("all")}
            className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition cursor-pointer ${
              selectedCategory === "all"
                ? "bg-[#D4AF37] text-[#0F172A]"
                : "bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-200"
            }`}
          >
            All Categories
          </button>
          {PROPERTY_CATEGORIES.map((cat) => {
            const CatIcon = CATEGORY_ICONS[cat.key] || Home;
            const active = selectedCategory === cat.key;
            return (
              <button
                key={cat.key}
                type="button"
                onClick={() => onSelectCategory(cat.key)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition cursor-pointer inline-flex items-center gap-1 ${
                  active
                    ? "bg-[#D4AF37] text-[#0F172A]"
                    : "bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-200"
                }`}
              >
                <CatIcon className="w-3 h-3" />
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
