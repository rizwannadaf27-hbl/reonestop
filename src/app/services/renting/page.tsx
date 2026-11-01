import React, { Suspense } from "react";
import RentingLeasingWorkflowView from "@/components/renting-leasing/RentingLeasingWorkflowView";
import ComingSoonView from "@/components/common/ComingSoonView";
import { getEffectiveComingSoonStatus } from "@/lib/comingSoon";
import { getInitialAds } from "@/lib/ads";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Renting Services | RE OneStopPage",
  description: "Explore verified rental properties or post property advertisements and requirements with automated matching.",
};

export default async function RentingPage() {
  const comingSoonStatus = await getEffectiveComingSoonStatus("renting");
  if (comingSoonStatus.effectiveStatus) {
    return (
      <ComingSoonView
        pageKey="renting"
        pageName="Renting Desk"
        pageType="RE-Service"
        isHomeOverride={comingSoonStatus.isHomeOverride}
        customMessage={comingSoonStatus.remarks}
      />
    );
  }

  const { ads, testMode } = await getInitialAds("inner");

  return (
    <Suspense fallback={<div className="min-h-screen bg-secondary flex items-center justify-center font-mono text-xs">Loading Renting Services...</div>}>
      <RentingLeasingWorkflowView service="Renting" initialAds={ads} initialTestMode={testMode} />
    </Suspense>
  );
}
