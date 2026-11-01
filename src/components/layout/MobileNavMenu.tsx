"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Sparkles } from "lucide-react";
import { ReServiceItem } from "./NavMenu";

export default function MobileNavMenu({ closeMenu, isRestrictedMode: propRestrictedMode }: { closeMenu: () => void; isRestrictedMode?: boolean }) {
  const pathname = usePathname();
  const [comingSoonStatuses, setComingSoonStatuses] = useState<Record<string, { effective: boolean; isOverriddenByHome: boolean }>>({});
  const [homeOverrideActive, setHomeOverrideActive] = useState<boolean>(propRestrictedMode || false);

  useEffect(() => {
    if (propRestrictedMode !== undefined) {
      setHomeOverrideActive(propRestrictedMode);
    }
  }, [propRestrictedMode]);
  const [services, setServices] = useState<ReServiceItem[]>([
    { slug: "buying", name: "Buying", displayOrder: 1 },
    { slug: "selling", name: "Selling", displayOrder: 2 },
    { slug: "renting", name: "Renting", displayOrder: 3 },
    { slug: "leasing", name: "Leasing", displayOrder: 4 },
    { slug: "pg_sharing", name: "PG/Sharing", displayOrder: 5 },
    { slug: "maintenance", name: "Maintenance", displayOrder: 6 },
    { slug: "inspection", name: "Inspection", displayOrder: 7 },
    { slug: "document_drafting", name: "Document Drafting", displayOrder: 8 },
    { slug: "documentation", name: "Documentation", displayOrder: 9 },
    { slug: "legal_reference", name: "Legal Reference", displayOrder: 10 },
  ]);

  useEffect(() => {
    async function fetchServices() {
      try {
        const res = await fetch("/api/services");
        if (res.ok) {
          const data = await res.json();
          if (data.services && data.services.length > 0) {
            setServices(data.services);
          }
        }
      } catch (err) {
        console.error("Failed to fetch RE-Services for mobile menu:", err);
      }
    }

    async function fetchComingSoon() {
      try {
        const res = await fetch("/api/coming-soon/status", { cache: "no-store" });
        if (res.ok) {
          const data = await res.json();
          setHomeOverrideActive(Boolean(data.homeOverrideActive));
          if (data.statuses) {
            setComingSoonStatuses(data.statuses);
          }
        }
      } catch (err) {
        console.error("Failed to fetch Coming Soon status in mobile menu:", err);
      }
    }

    fetchServices();
    fetchComingSoon();

    const onFocus = () => fetchComingSoon();
    window.addEventListener("focus", onFocus);
    return () => window.removeEventListener("focus", onFocus);
  }, []);

  const getComingSoonStatusForSlug = (slug: string) => {
    let key = slug.toLowerCase().replace(/_/g, "-");
    if (key === "pg") key = "pg-sharing";
    return comingSoonStatuses[key];
  };

  const isHomeComingSoon = homeOverrideActive || comingSoonStatuses["home"]?.effective === true;
  const areAllServicesComingSoon = services.length > 0 && services.every((s) => {
    const k = s.slug.toLowerCase().replace(/_/g, "-");
    return comingSoonStatuses[k]?.effective === true;
  });
  const isRestrictedMode = isHomeComingSoon || areAllServicesComingSoon;

  const isAboutAvailable = comingSoonStatuses["about-us"] ? comingSoonStatuses["about-us"].effective === false : true;
  const isContactAvailable = comingSoonStatuses["contact"] ? comingSoonStatuses["contact"].effective === false : true;

  // When "Contact" and "About us" Coming Soon is OFF during Coming Soon mode,
  // make sure only About Us, Contact, and Home Page tabs are seen.
  if (isRestrictedMode) {
    return (
      <div className="flex flex-col gap-1.5 pt-3 text-[15px] font-semibold text-primary/80">
        <Link 
          href="/" 
          onClick={closeMenu} 
          className={`py-3 border-b border-line/30 flex items-center justify-between ${pathname === "/" ? "text-accent font-bold" : ""}`}
        >
          <span>Home Page</span>
        </Link>

        {isAboutAvailable && (
          <Link 
            href="/about" 
            onClick={closeMenu} 
            className={`py-3 border-b border-line/30 flex items-center justify-between ${pathname === "/about" ? "text-accent font-bold" : ""}`}
          >
            <span>About Us</span>
          </Link>
        )}

        {isContactAvailable && (
          <Link 
            href="/contact" 
            onClick={closeMenu} 
            className={`py-3 border-b border-line/30 flex items-center justify-between ${pathname === "/contact" ? "text-accent font-bold" : ""}`}
          >
            <span>Contact</span>
          </Link>
        )}
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-1.5 pt-3 text-[15px] font-semibold text-primary/80">
      <Link href="/" onClick={closeMenu} className="py-2.5 border-b border-line/30">
        Home
      </Link>

      <div className="border-b border-line/30">
        <div className="py-2.5 text-primary flex items-center gap-1.5 font-bold">
          <Sparkles className="w-4 h-4 text-accent" />
          <span>RE-Services</span>
        </div>
        <div className="pl-4 pb-2 flex flex-col gap-2">
          {services.map((service) => (
            <div key={service.slug} className="border-l-2 border-line/50 pl-3">
              <div className="flex items-center justify-between w-full">
                <Link
                  href={
                    service.slug === "buying" 
                      ? "/services/buying" 
                      : service.slug === "selling"
                      ? "/services/selling"
                      : service.slug === "renting"
                      ? "/services/renting"
                      : service.slug === "leasing"
                      ? "/services/leasing"
                      : (service.slug === "pg_sharing" || service.slug === "pg-sharing")
                      ? "/services/pg-sharing"
                      : `/services/${service.slug}`
                  }
                  onClick={closeMenu}
                  className="font-semibold text-slate-700 hover:text-accent transition text-sm flex items-center justify-between w-full py-2 pr-2"
                >
                  <span>{service.name === "PG/Sharing" || service.slug === "pg_sharing" ? "PG / Sharing" : service.name}</span>
                  {getComingSoonStatusForSlug(service.slug)?.effective === true && (
                    <span className="text-[9px] font-mono font-bold bg-amber-500 text-slate-950 px-1.5 py-0.2 rounded-full uppercase tracking-wider shadow-2xs">
                      Coming Soon
                    </span>
                  )}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      <Link href="/about" onClick={closeMenu} className="py-2.5 border-b border-line/30 flex items-center justify-between">
        <span>About Us</span>
        {comingSoonStatuses["about-us"]?.effective === true && (
          <span className="text-[9px] font-mono font-bold bg-amber-500 text-slate-950 px-1.5 py-0.2 rounded-full uppercase tracking-wider shadow-2xs">
            Coming Soon
          </span>
        )}
      </Link>
      <Link href="/contact" onClick={closeMenu} className="py-2.5 border-b border-line/30 flex items-center justify-between">
        <span>Contact</span>
        {comingSoonStatuses["contact"]?.effective === true && (
          <span className="text-[9px] font-mono font-bold bg-amber-500 text-slate-950 px-1.5 py-0.2 rounded-full uppercase tracking-wider shadow-2xs">
            Coming Soon
          </span>
        )}
      </Link>
      <Link href="/inquire" onClick={closeMenu} className="py-2">
        Inquire
      </Link>
    </div>
  );
}
