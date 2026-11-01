import React, { Suspense } from "react";
import ComingSoonView from "@/components/common/ComingSoonView";
import { getEffectiveComingSoonStatus } from "@/lib/comingSoon";
import { getInitialAds } from "@/lib/ads";
import BuyingWorkflowView from "./BuyingWorkflowView";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export const metadata = {
  title: "Buying Services & Requirements | RE OneStopPage",
  description: "Browse verified residential, commercial, industrial, and land properties or post your specific property requirement with auto-matching.",
};

export default async function BuyingPage() {
  const comingSoonStatus = await getEffectiveComingSoonStatus("buying");
  if (comingSoonStatus.effectiveStatus) {
    return (
      <ComingSoonView
        pageKey="buying"
        pageName="Buying Desk"
        pageType="RE-Service"
        isHomeOverride={comingSoonStatus.isHomeOverride}
        customMessage={comingSoonStatus.remarks}
      />
    );
  }

  const { ads, testMode } = await getInitialAds("inner");

  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-slate-900 text-white">
          <div className="flex flex-col items-center gap-4">
            <div className="w-12 h-12 border-4 border-accent border-t-transparent rounded-full animate-spin"></div>
            <p className="font-serif text-lg text-slate-200">Loading Buying Workflow...</p>
          </div>
        </div>
      }
    >
      <BuyingWorkflowView initialAds={ads} initialTestMode={testMode} />
    </Suspense>
  );
}
