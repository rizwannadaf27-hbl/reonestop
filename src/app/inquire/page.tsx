import ComingSoonView from "@/components/common/ComingSoonView";
import { getEffectiveComingSoonStatus } from "@/lib/comingSoon";
import { getInitialAds } from "@/lib/ads";
import { getInquireSettings } from "@/lib/siteSettings";
import InquireFormContent from "./InquireFormContent";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export const metadata = {
  title: "Property Inquiry | RE OneStopPage Concierge",
  description: "Tell us exactly what property you are looking for, and our concierge advisors will handpick verified listings matching your requirements.",
};

export default async function InquirePage() {
  const homeStatus = await getEffectiveComingSoonStatus("home");
  if (homeStatus.effectiveStatus) {
    return (
      <ComingSoonView
        pageKey="inquire"
        pageName="Property Inquiry"
        pageType="Public Section"
        isHomeOverride={true}
        customMessage={homeStatus.remarks || "Our concierge property inquiry service is currently in preparation while the platform undergoes updates."}
      />
    );
  }

  const { ads, testMode } = await getInitialAds("inner");
  const settings = await getInquireSettings();

  return (
    <InquireFormContent
      isRestrictedMode={false}
      initialAds={ads}
      initialTestMode={testMode}
      initialSettings={settings}
    />
  );
}
