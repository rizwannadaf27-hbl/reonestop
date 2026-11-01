"use client";

import React, { useState, useEffect, Suspense } from "react";
import AdSidebarColumn from "@/components/ads/AdSidebarColumn";
import { useSearchParams } from "next/navigation";
import { FlaskConical, ExternalLink } from "lucide-react";
import Link from "next/link";

interface HomeDynamicLayoutProps {
  initialAds: any[];
  initialTestMode: boolean;
  children: React.ReactNode;
}

function HomeDynamicLayoutInner({
  initialAds,
  initialTestMode,
  children,
}: HomeDynamicLayoutProps) {
  const searchParams = useSearchParams();
  const isPreviewParam = searchParams.get("preview") === "true";

  const [ads, setAds] = useState<any[]>(initialAds || []);
  const [testMode, setTestMode] = useState<boolean>(initialTestMode || isPreviewParam);

  // Client-side synchronization to keep preview and test mode reactive
  useEffect(() => {
    let isMounted = true;
    async function syncAds() {
      try {
        const query = isPreviewParam ? "?page=home&preview=true" : "?page=home";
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
        // Fallback to initial server-rendered ads
      }
    }

    // Always synchronize on client mount so latest ads appear without delay
    syncAds();

    return () => {
      isMounted = false;
    };
  }, [isPreviewParam]);

  const hasAds = ads && ads.length > 0;

  return (
    <>
      {/* 🧪 Admin Ads Buzz Test Mode / Preview Notice */}
      {testMode && (
        <div className="bg-amber-400 text-slate-950 px-4 py-2 border-b border-amber-500 text-center text-xs font-bold font-mono flex items-center justify-center gap-3 shadow-xs">
          <div className="flex items-center gap-1.5">
            <FlaskConical className="w-4 h-4 text-slate-950 animate-bounce" />
            <span>ADS BUZZ TEST MODE ACTIVE</span>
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

      {/* ── DYNAMIC HOME BODY LAYOUT ── */}
      {hasAds ? (
        /* Feature 1b: When Ads Buzz ads are available, display alongside content in two-column grid on desktop, and below content on mobile */
        <div className="max-w-[1440px] mx-auto w-full px-4 sm:px-6 md:px-8 py-6 grid grid-cols-1 lg:grid-cols-[1fr_300px] xl:grid-cols-[1fr_320px] gap-8 items-start">
          <div className="space-y-12 min-w-0 w-full">
            {children}
          </div>
          <AdSidebarColumn page="home" className="w-full" title="FEATURED BUZZ" initialAds={ads} />
        </div>
      ) : (
        /* Feature 1a: When no ads are available, expand to full width and collapse ad container completely */
        <div className="max-w-[1440px] mx-auto w-full px-4 sm:px-6 md:px-8 py-6 flex flex-col">
          <div className="space-y-12 min-w-0 w-full">
            {children}
          </div>
        </div>
      )}
    </>
  );
}

function HomeFallbackLayout({ initialAds, children }: { initialAds: any[]; children: React.ReactNode }) {
  const hasAds = initialAds && initialAds.length > 0;
  if (hasAds) {
    return (
      <div className="max-w-[1440px] mx-auto w-full px-4 sm:px-6 md:px-8 py-6 grid grid-cols-1 lg:grid-cols-[1fr_300px] xl:grid-cols-[1fr_320px] gap-8 items-start">
        <div className="space-y-12 min-w-0 w-full">{children}</div>
        <AdSidebarColumn page="home" className="w-full" title="FEATURED BUZZ" initialAds={initialAds} />
      </div>
    );
  }
  return (
    <div className="max-w-[1440px] mx-auto w-full px-4 sm:px-6 md:px-8 py-6 flex flex-col">
      <div className="space-y-12 min-w-0 w-full">{children}</div>
    </div>
  );
}

export default function HomeDynamicLayout(props: HomeDynamicLayoutProps) {
  return (
    <Suspense fallback={<HomeFallbackLayout initialAds={props.initialAds}>{props.children}</HomeFallbackLayout>}>
      <HomeDynamicLayoutInner {...props} />
    </Suspense>
  );
}
