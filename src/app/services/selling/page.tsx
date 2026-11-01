import React, { Suspense } from "react";
import ComingSoonView from "@/components/common/ComingSoonView";
import { getEffectiveComingSoonStatus } from "@/lib/comingSoon";
import { getInitialAds } from "@/lib/ads";
import SellingWorkflowView from "./SellingWorkflowView";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export const metadata = {
  title: "Sell Property | RE OneStopPage",
  description: "List and sell your property with verified buyers, category-specific forms, and dedicated administrative support.",
};

export default async function SellingPage() {
  const comingSoonStatus = await getEffectiveComingSoonStatus("selling");
  if (comingSoonStatus.effectiveStatus) {
    return (
      <ComingSoonView
        pageKey="selling"
        pageName="Selling Desk"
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
        <div className="min-h-screen flex items-center justify-center bg-[#FDFBF7]">
          <div className="w-8 h-8 border-3 border-accent border-t-transparent rounded-full animate-spin"></div>
        </div>
      }
    >
      <SellingWorkflowView initialAds={ads} initialTestMode={testMode} />
    </Suspense>
  );
}
