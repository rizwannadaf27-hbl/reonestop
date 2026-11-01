import React, { Suspense } from "react";
import PGSharingWorkflowView from "@/components/pg-sharing/PGSharingWorkflowView";
import ComingSoonView from "@/components/common/ComingSoonView";
import { getEffectiveComingSoonStatus } from "@/lib/comingSoon";
import { getInitialAds } from "@/lib/ads";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "PG / Sharing Accommodation Desk | RE OneStopPage",
  description: "Find verified paying guest accommodations, co-living rooms, and shared flats, or post property advertisements and requirements with auto-matching.",
};

export default async function PGSharingPage() {
  const comingSoonStatus = await getEffectiveComingSoonStatus("pg-sharing");
  if (comingSoonStatus.effectiveStatus) {
    return (
      <ComingSoonView
        pageKey="pg-sharing"
        pageName="PG / Sharing Desk"
        pageType="RE-Service"
        isHomeOverride={comingSoonStatus.isHomeOverride}
        customMessage={comingSoonStatus.remarks}
      />
    );
  }

  const { ads, testMode } = await getInitialAds("inner");

  return (
    <Suspense fallback={<div className="min-h-screen bg-secondary flex items-center justify-center font-mono text-xs">Loading PG / Sharing Services...</div>}>
      <PGSharingWorkflowView initialAds={ads} initialTestMode={testMode} />
    </Suspense>
  );
}
