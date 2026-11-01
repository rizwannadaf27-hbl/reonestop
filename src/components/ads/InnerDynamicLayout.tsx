"use client";

import React, { useState, useEffect, Suspense } from "react";
import AdSidebarColumn from "@/components/ads/AdSidebarColumn";
import { useSearchParams } from "next/navigation";
import { FlaskConical, ExternalLink } from "lucide-react";
import Link from "next/link";

interface InnerDynamicLayoutProps {
  page?: "inner" | "properties" | "property_detail" | "home";
  initialAds?: any[];
  initialTestMode?: boolean;
  maxWidth?: string;
  sidebarTitle?: string;
  className?: string;
  children: React.ReactNode;
}

function InnerDynamicLayoutInner({
  page = "inner",
  initialAds,
  initialTestMode = false,
  maxWidth = "max-w-[1440px]",
  sidebarTitle = "FEATURED BUZZ",
  className = "",
  children,
}: InnerDynamicLayoutProps) {
  const searchParams = useSearchParams();
  const isPreviewParam = searchParams.get("preview") === "true";

  const [ads, setAds] = useState<any[]>(initialAds || []);
  const [testMode, setTestMode] = useState<boolean>(initialTestMode || isPreviewParam);
  const [loading, setLoading] = useState<boolean>(!initialAds);

  // Client-side synchronization to keep preview, live ads, and test mode reactive
  useEffect(() => {
    let isMounted = true;
    async function syncAds() {
      try {
        const query = isPreviewParam ? `?page=${page}&preview=true` : `?page=${page}`;
        const res = await fetch(`/api/ads${query}`, { cache: "no-store" });
        if (res.ok) {
          const data = await res.json();
          if (isMounted) {
            setAds(data.ads || []);
            if (data.testMode !== undefined) {
              setTestMode(Boolean(data.testMode) || isPreviewParam);
            }
          }
        }
      } catch (err) {
        // Fallback to initial ads
      } finally {
        if (isMounted) setLoading(false);
      }
    }

    syncAds();

    return () => {
      isMounted = false;
    };
  }, [page, isPreviewParam]);

  const hasAds = ads && ads.length > 0;

  return (
    <>
      {/* 🧪 Admin Ads Buzz Test Mode / Preview Notice */}
      {testMode && (
        <div className="bg-amber-400 text-slate-950 px-4 py-2 border-b border-amber-500 text-center text-xs font-bold font-mono flex items-center justify-center gap-3 shadow-xs">
          <div className="flex items-center gap-1.5">
            <FlaskConical className="w-4 h-4 text-slate-950 animate-bounce" />
            <span>ADS BUZZ TEST MODE ACTIVE (INNER PAGES)</span>
          </div>
          <span className="font-normal opacity-90 hidden md:inline">
            — {hasAds ? `Displaying ${ads.length} ad banner(s) for verification.` : "All ads disabled / absent. Layout is in full-width mode."}
          </span>
          <Link
            href="/admin/ads"
            className="inline-flex items-center gap-1 bg-slate-950 text-amber-400 px-2.5 py-0.5 rounded-full text-[11px] font-bold hover:bg-slate-900 transition ml-2"
          >
            <span>Admin Controls</span>
            <ExternalLink className="w-3 h-3" />
          </Link>
        </div>
      )}

      {/* ── DYNAMIC INNER BODY LAYOUT ── */}
      {hasAds ? (
        /* Feature: When Ads Buzz ads are available, display alongside content in two-column grid on desktop, and below content on mobile */
        <div className={`${maxWidth} mx-auto w-full px-4 sm:px-6 md:px-8 py-6 grid grid-cols-1 lg:grid-cols-[1fr_300px] xl:grid-cols-[1fr_320px] gap-8 items-start ${className}`}>
          <div className="min-w-0 w-full space-y-8">
            {children}
          </div>
          <AdSidebarColumn page={page} className="w-full" title={sidebarTitle} initialAds={ads} />
        </div>
      ) : (
        /* Feature: When no ads are available, expand to full width and collapse ad container completely (zero blank space) */
        <div className={`${maxWidth} mx-auto w-full px-4 sm:px-6 md:px-8 py-6 flex flex-col ${className}`}>
          <div className="min-w-0 w-full">
            {children}
          </div>
        </div>
      )}
    </>
  );
}

function InnerFallbackLayout({
  page = "inner",
  initialAds,
  maxWidth = "max-w-[1440px]",
  sidebarTitle = "FEATURED BUZZ",
  className = "",
  children,
}: InnerDynamicLayoutProps) {
  const hasAds = initialAds && initialAds.length > 0;
  if (hasAds) {
    return (
      <div className={`${maxWidth} mx-auto w-full px-4 sm:px-6 md:px-8 py-6 grid grid-cols-1 lg:grid-cols-[1fr_300px] xl:grid-cols-[1fr_320px] gap-8 items-start ${className}`}>
        <div className="min-w-0 w-full space-y-8">{children}</div>
        <AdSidebarColumn page={page} className="w-full" title={sidebarTitle} initialAds={initialAds} />
      </div>
    );
  }
  return (
    <div className={`${maxWidth} mx-auto w-full px-4 sm:px-6 md:px-8 py-6 flex flex-col ${className}`}>
      <div className="min-w-0 w-full">{children}</div>
    </div>
  );
}

export default function InnerDynamicLayout(props: InnerDynamicLayoutProps) {
  return (
    <Suspense fallback={<InnerFallbackLayout {...props} />}>
      <InnerDynamicLayoutInner {...props} />
    </Suspense>
  );
}
