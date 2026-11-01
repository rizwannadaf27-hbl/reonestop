import ComingSoonView from "@/components/common/ComingSoonView";
import { getEffectiveComingSoonStatus } from "@/lib/comingSoon";
import { getInitialAds } from "@/lib/ads";
import { getContactSettings } from "@/lib/siteSettings";
import ContactFormContent from "./ContactFormContent";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export const metadata = {
  title: "Contact Us | RE OneStopPage",
  description: "Get in touch with our expert real estate advisory team for property inquiries, support, and verified listings.",
};

export default async function ContactPage() {
  const contactStatus = await getEffectiveComingSoonStatus("contact");
  if (contactStatus.effectiveStatus) {
    return (
      <ComingSoonView
        pageKey="contact"
        pageName="Contact Us"
        pageType="Static Page"
        isHomeOverride={contactStatus.isHomeOverride}
        customMessage={contactStatus.remarks}
      />
    );
  }

  const homeStatus = await getEffectiveComingSoonStatus("home");
  const isRestricted = homeStatus.effectiveStatus === true;

  const { ads, testMode } = await getInitialAds("inner");
  const settings = await getContactSettings();

  return (
    <ContactFormContent 
      isRestrictedMode={isRestricted} 
      initialAds={ads} 
      initialTestMode={testMode} 
      settings={settings} 
    />
  );
}
