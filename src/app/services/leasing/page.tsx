import React, { Suspense } from "react";
import RentingLeasingWorkflowView from "@/components/renting-leasing/RentingLeasingWorkflowView";
import ComingSoonView from "@/components/common/ComingSoonView";
import { getEffectiveComingSoonStatus } from "@/lib/comingSoon";
import { getInitialAds } from "@/lib/ads";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Leasing Services | RE OneStopPage",
  description: "Corporate and commercial property leasing solutions, lease advertisement posting, and verified requirements matching.",
};

export default async function LeasingPage() {
  const comingSoonStatus = await getEffectiveComingSoonStatus("leasing");
  if (comingSoonStatus.effectiveStatus) {
    return (
      <ComingSoonView
        pageKey="leasing"
        pageName="Leasing Desk"
        pageType="RE-Service"
        isHomeOverride={comingSoonStatus.isHomeOverride}
        customMessage={comingSoonStatus.remarks}
      />
    );
  }

  const { ads, testMode } = await getInitialAds("inner");

  return (
    <Suspense fallback={<div className="min-h-screen bg-secondary flex items-center justify-center font-mono text-xs">Loading Leasing Services...</div>}>
      <RentingLeasingWorkflowView service="Leasing" initialAds={ads} initialTestMode={testMode} />
    </Suspense>
  );
}
