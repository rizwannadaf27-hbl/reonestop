import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Link from "next/link";
import ComingSoonView from "@/components/common/ComingSoonView";
import { getEffectiveComingSoonStatus } from "@/lib/comingSoon";
import InnerDynamicLayout from "@/components/ads/InnerDynamicLayout";
import { getInitialAds } from "@/lib/ads";
import { getAboutUsSettings } from "@/lib/siteSettings";
import { 
  Building2, Users, Trophy, Target, ArrowRight, ShieldCheck, 
  Gem, Briefcase, Award, Sparkles, ClipboardList, HeadphonesIcon, Building, Search 
} from "lucide-react";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "About Us | Re One Stop Page",
  description: "Learn more about Re One Stop Page, your complete real estate partner.",
};

const ICON_MAP: Record<string, any> = {
  Building2,
  Users,
  Trophy,
  Target,
  ShieldCheck,
  Gem,
  Briefcase,
  Award,
  Sparkles,
  ClipboardList,
  HeadphonesIcon,
  Building,
  Search,
};

function renderHighlightedHeading(heading: string, highlight: string) {
  if (!highlight || !heading.includes(highlight)) {
    return heading;
  }
  const parts = heading.split(highlight);
  return (
    <>
      {parts[0]}
      <span className="text-accent italic">{highlight}</span>
      {parts.slice(1).join(highlight)}
    </>
  );
}

export default async function AboutPage() {
  const comingSoonStatus = await getEffectiveComingSoonStatus("about-us");
  if (comingSoonStatus.effectiveStatus) {
    return (
      <ComingSoonView
        pageKey="about-us"
        pageName="About Us"
        pageType="Static Page"
        isHomeOverride={comingSoonStatus.isHomeOverride}
        customMessage={comingSoonStatus.remarks}
      />
    );
  }

  const settings = await getAboutUsSettings();

  const homeStatus = await getEffectiveComingSoonStatus("home");
  const isRestricted = homeStatus.effectiveStatus === true;

  const { ads, testMode } = await getInitialAds("inner");

  // Dynamic grid class based on number of core values (2 to 6)
  const valCount = settings.coreValues.values.length;
  let coreValuesGridClass = "grid grid-cols-1 md:grid-cols-3 gap-8";
  if (valCount === 2) {
    coreValuesGridClass = "grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto";
  } else if (valCount === 4) {
    coreValuesGridClass = "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6";
  } else if (valCount >= 5) {
    coreValuesGridClass = "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8";
  }

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar isRestrictedMode={isRestricted} />
      
      <main className="flex-grow">
        {/* Hero Section — Reduced in height by approximately one-third */}
        <div className="relative pt-20 pb-28 lg:pt-32 lg:pb-36 overflow-hidden">
          <div className="absolute inset-0 bg-primary z-0">
            <div 
              className="absolute inset-0 bg-cover bg-center opacity-30 mix-blend-overlay"
              style={{
                backgroundImage: `url('${settings.hero.bgImage || "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=2000&q=80"}')`
              }}
            ></div>
            <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/80 to-transparent"></div>
          </div>
          
          <div className="max-w-7xl mx-auto px-5 relative z-10 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/20 backdrop-blur-md border border-accent/30 text-accent text-xs font-bold mb-6 uppercase tracking-widest">
              {settings.hero.badge || "Who We Are"}
            </div>
            <h1 className="font-serif text-4xl md:text-6xl font-bold mb-5 text-white leading-tight">
              {renderHighlightedHeading(settings.hero.heading, settings.hero.headingHighlight)}
            </h1>
            <p className="text-lg text-slate-300 max-w-2xl mx-auto font-light leading-relaxed mb-6">
              {settings.hero.subtitle}
            </p>
          </div>
        </div>

        <InnerDynamicLayout page="inner" maxWidth="max-w-[1440px]" initialAds={ads} initialTestMode={testMode}>
        {/* Stats Section - Floating over the reduced hero */}
        <div className="max-w-7xl mx-auto px-5 relative z-20 -mt-16 lg:-mt-20 mb-20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {settings.stats.map((stat, idx) => {
              const IconComp = ICON_MAP[stat.icon] || Building2;
              return (
                <div key={stat.id || idx} className="bg-white rounded-3xl p-8 shadow-[0_20px_50px_rgb(0,0,0,0.07)] border border-line/50 hover:-translate-y-2 transition-transform duration-300 group">
                  <div className="w-14 h-14 bg-primary/5 rounded-2xl flex items-center justify-center text-primary mb-6 group-hover:bg-accent group-hover:text-primary transition-colors duration-300">
                    <IconComp className="w-7 h-7" />
                  </div>
                  <h3 className="font-serif text-4xl font-bold text-primary mb-2">{stat.count}</h3>
                  <p className="font-bold text-slate-800 mb-1">{stat.label}</p>
                  <p className="text-sm text-slate-500 leading-relaxed">{stat.desc}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Our Story Section */}
        <div className="max-w-7xl mx-auto px-5 py-12 lg:py-20 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="aspect-[4/5] rounded-[2.5rem] overflow-hidden shadow-2xl">
              <img 
                src={settings.story.imageUrl || "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1000&q=80"} 
                alt="Our Team" 
                className="w-full h-full object-cover" 
              />
            </div>
            {settings.story.testimonialText && (
              <div className="absolute -bottom-8 -right-8 bg-white p-8 rounded-3xl shadow-xl border border-line hidden md:block max-w-[280px]">
                <div className="flex gap-1 text-accent mb-3">
                  {[1,2,3,4,5].map(i => (
                    <svg key={i} className="w-5 h-5 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
                  ))}
                </div>
                <p className="font-bold text-primary italic">"{settings.story.testimonialText}"</p>
              </div>
            )}
          </div>
          
          <div className="space-y-8">
            <div>
              <h4 className="text-accent font-bold tracking-wider uppercase text-sm mb-3">
                {settings.story.badge || "Our Story"}
              </h4>
              <h2 className="font-serif text-4xl lg:text-5xl font-bold text-primary leading-tight">
                {settings.story.heading}
              </h2>
            </div>
            <div className="space-y-6 text-lg text-slate-600 leading-relaxed font-light">
              {settings.story.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
            <Link 
              href="/properties" 
              className="inline-flex items-center gap-2 bg-primary text-white font-bold py-4 px-8 rounded-xl hover:bg-accent hover:text-primary transition-all duration-300 group shadow-md"
            >
              <span>Explore Properties</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>

        {/* Core Values Section */}
        <div className="bg-slate-50 py-24 border-t border-line">
          <div className="max-w-7xl mx-auto px-5">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="font-serif text-4xl font-bold text-primary mb-6">
                {settings.coreValues.heading}
              </h2>
              <p className="text-lg text-slate-600">
                {settings.coreValues.subtitle}
              </p>
            </div>
            
            <div className={coreValuesGridClass}>
              {settings.coreValues.values.map((val, idx) => {
                const IconComp = ICON_MAP[val.icon] || ShieldCheck;
                return (
                  <div key={val.id || idx} className="bg-white p-10 rounded-3xl border border-line shadow-sm hover:shadow-xl transition-shadow duration-300">
                    <div className="w-16 h-16 bg-primary/5 rounded-2xl flex items-center justify-center text-accent mb-6">
                      <IconComp className="w-8 h-8" />
                    </div>
                    <h3 className="text-2xl font-bold text-primary mb-4 font-serif">{val.title}</h3>
                    <p className="text-slate-600 leading-relaxed">{val.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
        </InnerDynamicLayout>

        {/* CTA Section */}
        <div className="relative py-20 bg-primary overflow-hidden">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-accent/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/3"></div>
          <div className="max-w-4xl mx-auto px-5 text-center relative z-10">
            <h2 className="font-serif text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">
              {settings.bottomHero.heading}
            </h2>
            <p className="text-slate-300 text-base md:text-lg mb-8 max-w-2xl mx-auto font-light">
              {settings.bottomHero.subtitle}
            </p>
            <Link 
              href="/contact" 
              className="inline-block bg-accent text-primary font-bold py-4 px-10 rounded-xl hover:bg-white transition-colors duration-300 text-lg shadow-[0_0_40px_rgba(212,175,55,0.4)]"
            >
              Contact Our Experts
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
