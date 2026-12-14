import React from "react";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PropertyCard from "@/components/property/PropertyCard";
import PostListingButton from "@/components/ui/PostListingButton";
import HomeDynamicLayout from "@/components/home/HomeDynamicLayout";
import HomeReServicesSection from "@/components/home/HomeReServicesSection";
import ComingSoonView from "@/components/common/ComingSoonView";
import { getEffectiveComingSoonStatus } from "@/lib/comingSoon";
import { getHomeSettings } from "@/lib/siteSettings";
import {
  getPlatformDataMode,
  getPropertyDataModeWhere,
  getUserDataModeWhere,
} from "@/lib/dataMode";
import { 
  Building, MapPin, Search, ShieldCheck, Heart, ArrowRight, 
  Sparkles, Layers, Users, PhoneCall, CheckCircle2, Star, Award,
  Home, Map, Building2, Factory
} from "lucide-react";

export const dynamic = "force-dynamic";
export const revalidate = 0; // Dynamic check for Coming Soon status

export default async function HomePage() {
  // Check centralized Coming Soon rule engine
  const comingSoonStatus = await getEffectiveComingSoonStatus("home");
  if (comingSoonStatus.effectiveStatus) {
    return (
      <ComingSoonView
        pageKey="home"
        pageName="Home Page"
        pageType="Home Page"
        isHomeOverride={true}
        customMessage={comingSoonStatus.remarks}
      />
    );
  }

  const dataMode = await getPlatformDataMode();
  const homeSettings = await getHomeSettings();
  const propModeWhere = getPropertyDataModeWhere(dataMode.mode);
  const userModeWhere = getUserDataModeWhere(dataMode.mode);

  const propertyInclude = {
    city: true,
    locality: true,
    images: { take: 1, orderBy: { sortOrder: "asc" as const } },
    owner: { include: { agentProfile: true } },
  };

  const rawFeatured = await prisma.property.findMany({
    where: { status: "ACTIVE", isVerified: true, ...propModeWhere },
    include: propertyInclude,
    orderBy: [{ isFeatured: "desc" }, { createdAt: "desc" }],
    take: 12,
  });

  const rawRecent = await prisma.property.findMany({
    where: { status: "ACTIVE", ...propModeWhere },
    include: propertyInclude,
    orderBy: [{ isFeatured: "desc" }, { createdAt: "desc" }],
    take: 12,
  });

  const cities = await prisma.city.findMany({
    include: {
      localities: { take: 3 },
      _count: {
        select: { properties: { where: { status: "ACTIVE", ...propModeWhere } } }
      }
    },
    take: 6,
  });

  const rawPgs = await prisma.property.findMany({
    where: { status: "ACTIVE", propertyType: { in: ["PG", "CO_LIVING", "SHARED_ROOM"] }, ...propModeWhere },
    include: propertyInclude,
    orderBy: [{ isFeatured: "desc" }, { createdAt: "desc" }],
    take: 8,
  });

  const rawCommercials = await prisma.property.findMany({
    where: { status: "ACTIVE", propertyType: { in: ["OFFICE_SPACE", "COWORKING_SPACE", "SHOP"] }, ...propModeWhere },
    include: propertyInclude,
    orderBy: [{ isFeatured: "desc" }, { createdAt: "desc" }],
    take: 8,
  });

  const sortByFeaturedOwnerFirst = <T extends { isFeatured?: boolean; owner?: { agentProfile?: { isFeatured?: boolean } | null } | null }>(items: T[]) => {
    return [...items].sort((a, b) => {
      const aIsFeatured = (a.isFeatured ?? false) || (a.owner?.agentProfile?.isFeatured ?? false);
      const bIsFeatured = (b.isFeatured ?? false) || (b.owner?.agentProfile?.isFeatured ?? false);
      if (aIsFeatured && !bIsFeatured) return -1;
      if (!aIsFeatured && bIsFeatured) return 1;
      return 0;
    });
  };

  const featured = sortByFeaturedOwnerFirst(rawFeatured).slice(0, 6);
  const recent = sortByFeaturedOwnerFirst(rawRecent).slice(0, 6);
  const pgs = sortByFeaturedOwnerFirst(rawPgs).slice(0, 4);
  const commercials = sortByFeaturedOwnerFirst(rawCommercials).slice(0, 4);

  const agents = await prisma.user.findMany({
    where: { 
      role: { in: ["AGENT", "OWNER"] }, 
      isApproved: true,
      isSuspended: false,
      agentProfile: { isFeatured: true },
      ...userModeWhere,
    },
    include: { agentProfile: true },
    take: 4,
  });

  const localities = await prisma.locality.findMany({
    include: {
      city: { select: { name: true } },
      _count: {
        select: { properties: { where: { status: "ACTIVE", ...propModeWhere } } }
      }
    },
    orderBy: { properties: { _count: "desc" } },
    take: 8,
  });

  const trending = await prisma.property.findMany({
    where: { status: "ACTIVE", ...propModeWhere },
    include: { city: true, locality: true, images: { take: 1, orderBy: { sortOrder: "asc" } } },
    take: 6,
    orderBy: { viewCount: "desc" },
  });

  // Helper: Prisma Decimal → plain number so Client Components don't crash
  const serializeProperty = (p: any) => ({
    ...p,
    price: p.price ? Number(p.price) : null,
    monthlyRent: p.monthlyRent ? Number(p.monthlyRent) : null,
    securityDeposit: p.securityDeposit ? Number(p.securityDeposit) : null,
    maintenanceCharges: p.maintenanceCharges ? Number(p.maintenanceCharges) : null,
    carpetArea: p.carpetArea ? Number(p.carpetArea) : null,
    builtUpArea: p.builtUpArea ? Number(p.builtUpArea) : null,
    superBuiltUpArea: p.superBuiltUpArea ? Number(p.superBuiltUpArea) : null,
    plotArea: p.plotArea ? Number(p.plotArea) : null,
    latitude: p.latitude ? Number(p.latitude) : null,
    longitude: p.longitude ? Number(p.longitude) : null,
    leaseDuration: p.leaseDuration ? Number(p.leaseDuration) : null,
    availableFrom: p.availableFrom ? p.availableFrom.toISOString() : null,
    createdAt: p.createdAt ? p.createdAt.toISOString() : null,
    updatedAt: p.updatedAt ? p.updatedAt.toISOString() : null,
  });

  const featuredSafe = featured.map(serializeProperty);
  const recentSafe = recent.map(serializeProperty);
  const pgsSafe = pgs.map(serializeProperty);
  const commercialsSafe = commercials.map(serializeProperty);
  const trendingSafe = trending.map(serializeProperty);

  // City cover photo fallbacks (CMS configurable)
  const cityCovers: Record<string, string> = {
    bengaluru: homeSettings.popularCities.cityImages.bengaluru || "https://images.unsplash.com/photo-1596176530529-78163a4f7af2?auto=format&fit=crop&w=400&q=80",
    mumbai: homeSettings.popularCities.cityImages.mumbai || "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?auto=format&fit=crop&w=400&q=80",
    delhi: homeSettings.popularCities.cityImages.delhi || "https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=400&q=80",
    default: homeSettings.popularCities.defaultCityImage || "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=400&q=80"
  };

  const activeCities = cities.filter((c) => c._count.properties > 0);
  const activeLocalities = localities.filter((l) => l._count.properties > 0);

  // Check Ads Buzz ads for Home Page (in ACTUAL mode, strictly exclude test/demo ads)
  const testModeSetting = await prisma.systemSetting.findUnique({
    where: { key: "ads_test_mode" },
  });
  const isTestMode = dataMode.mode === "DEMO" && testModeSetting?.value === "true";

  const rawHomeAds = await prisma.advertisement.findMany({
    where: {
      isActive: true,
      placement: { in: ["HOME_ONLY", "BOTH"] },
      ...(isTestMode ? {} : { isTest: false }),
    },
    orderBy: [{ isExclusive: "desc" }, { displayOrder: "asc" }, { createdAt: "desc" }],
  });

  const homeAdsSafe = rawHomeAds.map((a) => ({
    id: a.id,
    name: a.name,
    description: a.description,
    imageUrl: a.imageUrl,
    targetUrl: a.targetUrl,
    placement: a.placement,
    format: a.format,
    isExclusive: a.isExclusive,
    isActive: a.isActive,
    isTest: a.isTest,
    displayOrder: a.displayOrder,
    clickCount: a.clickCount,
  }));

  // Fetch active RE-Services configured by Super Admin
  const reServices = await prisma.reService.findMany({
    where: { isActive: true, showOnHome: true },
    orderBy: [{ displayOrder: "asc" }, { createdAt: "asc" }],
  });

  return (
    <div className="min-h-screen bg-secondary flex flex-col text-left">
      <Navbar />

      {/* ── DYNAMIC MAIN BODY & RIGHT AD SIDEBAR (Auto-adapts to ad availability) ── */}
      <HomeDynamicLayout initialAds={homeAdsSafe} initialTestMode={isTestMode}>

          {/* 1. HERO SECTION */}
      <section className="relative w-full h-[600px] bg-primary overflow-hidden flex flex-col md:flex-row">
        {/* Left Text Content */}
        <div className="absolute left-0 top-0 bottom-0 w-full md:w-[45%] z-20 flex flex-col justify-center px-8 md:px-12 lg:px-20 bg-gradient-to-r from-primary via-primary/95 to-transparent pointer-events-none">
          <div className="pointer-events-auto mt-20 md:mt-0">
            <h1 className="font-serif text-5xl md:text-[3.5rem] lg:text-[4.5rem] font-bold tracking-tight leading-[1.15] mb-5 drop-shadow-md">
              <span className="text-accent">{homeSettings.hero.brandPrefix}</span>{" "}
              <span className="text-white">{homeSettings.hero.brandMain}</span>
              <span className="text-accent">{homeSettings.hero.brandSuffix}</span>
            </h1>
            <div className="flex items-center gap-3 mb-6 max-w-max">
              <div className="w-8 h-[2px] bg-accent rounded-full"></div>
              <p className="text-white font-mono text-[10px] md:text-xs tracking-[0.25em] uppercase font-semibold opacity-90">
                {homeSettings.hero.tagline}
              </p>
            </div>
            <p className="text-slate-300 text-sm md:text-base leading-relaxed mb-10 max-w-md font-medium">
              {homeSettings.hero.subtitle}
            </p>
            <Link href="/properties" className="bg-accent hover:bg-accent-hover text-primary font-bold px-8 py-4 rounded-full inline-flex items-center gap-3 max-w-max transition-all shadow-[0_8px_20px_-6px_rgba(212,175,55,0.4)] hover:shadow-[0_12px_24px_-8px_rgba(212,175,55,0.6)] hover:-translate-y-1 text-sm uppercase tracking-wider">
              {homeSettings.hero.ctaText} <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>

        {/* Right Slanted Sections */}
        <div className="absolute left-0 md:left-[35%] right-0 top-0 bottom-0 z-10 flex flex-row opacity-30 md:opacity-100">
          {homeSettings.hero.sectors.map((sector, idx) => {
            const href = `/properties?category=${sector.id}`;
            const SectorIcon =
              sector.id === "homes"
                ? Home
                : sector.id === "land"
                ? Map
                : sector.id === "commercial"
                ? Building2
                : Factory;
            const clipPath =
              idx === 3
                ? "polygon(20% 0, 100% 0, 100% 100%, 0% 100%)"
                : "polygon(20% 0, 100% 0, 80% 100%, 0% 100%)";
            const extraPad = idx === 2 ? "pl-4" : idx === 3 ? "pl-8" : "";

            return (
              <Link
                key={sector.id}
                href={href}
                className="relative flex-1 group overflow-hidden cursor-pointer"
                style={{ clipPath, marginLeft: "-10%" }}
              >
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                  style={{ backgroundImage: `url('${sector.imageUrl}')` }}
                ></div>
                <div className="absolute inset-0 bg-primary/60 group-hover:bg-primary/20 transition-colors duration-500"></div>
                <div className={`absolute inset-x-0 bottom-16 flex flex-col items-center justify-end text-center z-20 ${extraPad}`}>
                  <div className="w-14 h-14 rounded-full border-2 border-accent flex items-center justify-center mb-4 bg-primary/80 backdrop-blur-sm group-hover:bg-accent group-hover:text-primary transition-all duration-300 text-accent">
                    <SectorIcon className="w-6 h-6" />
                  </div>
                  <h3 className="text-accent font-bold tracking-widest text-base mb-1">{sector.title}</h3>
                  <p className="text-white text-[10px] px-4 opacity-90 max-w-[150px] hidden lg:block">{sector.subtitle}</p>
                </div>
                <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-accent/40 z-30 transform -skew-x-[20deg]"></div>
              </Link>
            );
          })}
        </div>
        
        {/* Decorative gradient overlay at bottom */}
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-primary to-transparent z-30 pointer-events-none"></div>
      </section>

      {/* 2. RE-SERVICES SUITE */}
      <HomeReServicesSection services={reServices} sectionHeader={homeSettings.reServicesSection} />

      {/* 3. POPULAR CITIES (Hidden if no active properties exist) */}
      {activeCities.length > 0 && (
      <section className="py-16 max-w-7xl mx-auto w-full px-5 md:px-8 space-y-8">
        <div className="flex justify-between items-end">
          <div>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-primary">{homeSettings.popularCities.heading}</h2>
            <p className="text-xs text-slate-500 mt-1">{homeSettings.popularCities.subtitle}</p>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {activeCities.map((city) => {
            const cover = cityCovers[city.name.toLowerCase()] || cityCovers.default;
            return (
              <Link 
                key={city.id}
                href={`/properties?cityId=${city.id}`} 
                className="group relative aspect-[3/4] rounded-2xl overflow-hidden border border-line shadow-xs transition hover:shadow"
              >
                <img 
                  src={cover} 
                  alt={city.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10"></div>
                <div className="absolute bottom-4 left-4 right-4 z-20 text-white space-y-0.5">
                  <p className="font-serif text-sm font-bold">{city.name}</p>
                  {city.localities && city.localities.length > 0 && (
                    <p className="text-[9px] font-mono opacity-90 truncate w-full">
                      {city.localities.map((l: any) => l.name).join(", ")}
                    </p>
                  )}
                  <p className="text-[9px] font-mono font-bold tracking-wider opacity-85 pt-1">
                    {city._count.properties} ACTIVE LISTINGS
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
      )}

      {/* 3. FEATURED PROPERTIES */}
      {featuredSafe.length > 0 && (
        <section className="py-16 bg-white border-y border-line">
          <div className="max-w-7xl mx-auto px-5 md:px-8 space-y-8">
            <div className="flex justify-between items-end">
              <div>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-primary flex items-center gap-2">
                  <ShieldCheck className="w-7 h-7 text-accent" /> {homeSettings.featuredProperties.heading}
                </h2>
                <p className="text-xs text-slate-500 mt-1">{homeSettings.featuredProperties.subtitle}</p>
              </div>
              <Link href="/properties?isVerified=true" className="text-xs font-bold text-accent hover:underline flex items-center gap-1 font-mono uppercase">
                View All <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredSafe.map(p => (
                <PropertyCard key={p.id} property={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 4. CATEGORIES SECTIONS: PG & COMMERCIAL (Hidden when empty) */}
      {(pgsSafe.length > 0 || commercialsSafe.length > 0) && (
      <section className="py-16 max-w-7xl mx-auto w-full px-5 md:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* PG & Co-living */}
        {pgsSafe.length > 0 && (
        <div className="space-y-6">
          <div className="flex justify-between items-end border-b border-line pb-3">
            <div>
              <h3 className="font-serif text-xl font-bold text-primary">{homeSettings.pgSpaces.heading}</h3>
              <p className="text-xs text-slate-500 mt-0.5">{homeSettings.pgSpaces.subtitle}</p>
            </div>
            <Link href="/properties?propertyType=PG" className="text-[10px] font-bold text-slate-400 hover:text-accent font-mono uppercase">
              See All
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {pgsSafe.map(p => (
              <PropertyCard key={p.id} property={p} />
            ))}
          </div>
        </div>
        )}

        {/* Commercial Workspaces */}
        {commercialsSafe.length > 0 && (
        <div className="space-y-6">
          <div className="flex justify-between items-end border-b border-line pb-3">
            <div>
              <h3 className="font-serif text-xl font-bold text-primary">{homeSettings.commercialSpaces.heading}</h3>
              <p className="text-xs text-slate-500 mt-0.5">{homeSettings.commercialSpaces.subtitle}</p>
            </div>
            <Link href="/properties?propertyType=OFFICE_SPACE" className="text-[10px] font-bold text-slate-400 hover:text-accent font-mono uppercase">
              See All
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {commercialsSafe.map(p => (
              <PropertyCard key={p.id} property={p} />
            ))}
          </div>
        </div>
        )}
      </section>
      )}

      {/* 5. RECENTLY ADDED (Hidden when empty) */}
      {recentSafe.length > 0 && (
      <section className="py-16 bg-white border-t border-line">
        <div className="max-w-7xl mx-auto px-5 md:px-8 space-y-8">
          <div className="flex justify-between items-end">
            <div>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-primary">{homeSettings.recentProperties.heading}</h2>
              <p className="text-xs text-slate-500 mt-1">{homeSettings.recentProperties.subtitle}</p>
            </div>
            <Link href="/properties" className="text-xs font-bold text-accent hover:underline flex items-center gap-1 font-mono uppercase">
              Browse Listings <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {recentSafe.map(p => (
              <PropertyCard key={p.id} property={p} />
            ))}
          </div>
        </div>
      </section>
      )}

      {/* 5a. POPULAR LOCALITIES (Hidden when empty) */}
      {activeLocalities.length > 0 && (
        <section className="py-16 max-w-7xl mx-auto w-full px-5 md:px-8 space-y-8">
          <div className="flex justify-between items-end">
            <div>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-primary flex items-center gap-2">
                <MapPin className="w-7 h-7 text-accent" /> {homeSettings.popularLocalities.heading}
              </h2>
              <p className="text-xs text-slate-500 mt-1">{homeSettings.popularLocalities.subtitle}</p>
            </div>
            <Link href="/properties" className="text-xs font-bold text-accent hover:underline flex items-center gap-1 font-mono uppercase">
              View All <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {activeLocalities.map((locality) => (
              <Link
                key={locality.id}
                href={`/properties?localityId=${locality.id}`}
                className="group bg-white border border-line rounded-xl px-4 py-3.5 hover:shadow-sm hover:border-accent/30 transition flex items-center justify-between"
              >
                <div>
                  <p className="font-semibold text-xs text-primary group-hover:text-accent transition">{locality.name}</p>
                  <p className="text-[10px] text-slate-400 font-mono mt-0.5">{locality.city.name}</p>
                </div>
                <span className="text-[10px] font-bold font-mono bg-secondary border border-line text-slate-500 px-2 py-0.5 rounded-full">
                  {locality._count.properties}
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* 5b. TRENDING PROPERTIES */}
      {trendingSafe.length > 0 && (
        <section className="py-16 bg-white border-t border-line">
          <div className="max-w-7xl mx-auto px-5 md:px-8 space-y-8">
            <div className="flex justify-between items-end">
              <div>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-primary flex items-center gap-2">
                  <Sparkles className="w-7 h-7 text-accent" /> {homeSettings.trendingProperties.heading}
                </h2>
                <p className="text-xs text-slate-500 mt-1">{homeSettings.trendingProperties.subtitle}</p>
              </div>
              <Link href="/properties" className="text-xs font-bold text-accent hover:underline flex items-center gap-1 font-mono uppercase">
                Explore More <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {trendingSafe.map(p => (
                <PropertyCard key={p.id} property={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 6. HOW IT WORKS / WHY CHOOSE US */}
      <section className="py-16 max-w-7xl mx-auto w-full px-5 md:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
        {homeSettings.whyChooseUs.features.map((feat, idx) => {
          const FeatIcon = idx === 0 ? CheckCircle2 : idx === 1 ? Layers : Users;
          return (
            <div key={feat.id} className="bg-white border border-line rounded-2xl p-6 shadow-xs space-y-4">
              <div className="w-10 h-10 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent">
                <FeatIcon className="w-5 h-5" />
              </div>
              <h4 className="font-serif text-base font-bold text-primary">{feat.title}</h4>
              <p className="text-xs text-slate-500 leading-relaxed font-medium">{feat.description}</p>
            </div>
          );
        })}
      </section>

      {/* 7. TOP AGENTS */}
      {agents.length > 0 && (
        <section className="py-16 bg-white border-t border-line">
          <div className="max-w-7xl mx-auto px-5 md:px-8 space-y-8">
            <div className="text-center max-w-xl mx-auto space-y-2">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-primary">{homeSettings.topAgents.heading}</h2>
              <p className="text-xs text-slate-500 leading-relaxed">{homeSettings.topAgents.subtitle}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {agents.map((agent) => {
                const cleanName = agent.name.replace(/\s*\([^)]*\)/g, "").trim();
                return (
                  <Link 
                    key={agent.id}
                    href={`/agent/${agent.id}`} 
                    className="bg-secondary border border-line rounded-2xl p-5 text-center hover:shadow-xs transition duration-300 space-y-4 flex flex-col items-center"
                  >
                    {agent.avatar ? (
                      <img src={agent.avatar} alt={cleanName} className="w-16 h-16 rounded-full object-cover border border-line" />
                    ) : (
                      <span className="w-16 h-16 rounded-full bg-primary text-secondary flex items-center justify-center font-bold text-xl uppercase border border-line">
                        {cleanName.charAt(0)}
                      </span>
                    )}
                    <div>
                      <h4 className="font-semibold text-sm text-primary">{cleanName}</h4>
                      <p className="text-[10px] text-slate-400 font-mono mt-0.5 uppercase tracking-wide">
                        {agent.agentProfile?.companyName || "Independent Agent"}
                      </p>
                    </div>
                    
                    <div className="flex items-center gap-1 text-[11px] font-bold text-slate-600 bg-white border border-line px-3 py-1 rounded-full">
                      <Star className="w-3.5 h-3.5 text-accent fill-accent" />
                      <span>{agent.agentProfile?.ratingAverage || 0} Rating</span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* 8. TESTIMONIALS */}
      <section className="py-16 max-w-7xl mx-auto w-full px-5 md:px-8 space-y-8">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-primary">{homeSettings.testimonials.heading}</h2>
          <p className="text-xs text-slate-500">{homeSettings.testimonials.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {homeSettings.testimonials.items.map((item) => (
            <div key={item.id} className="bg-white border border-line rounded-2xl p-6 space-y-4">
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 text-accent fill-accent" />)}
              </div>
              <p className="text-xs text-slate-600 italic leading-relaxed">&ldquo;{item.quote}&rdquo;</p>
              <div className="flex items-center gap-2.5">
                <span className="w-7 h-7 rounded-full bg-slate-200 text-slate-700 flex items-center justify-center font-bold text-xs uppercase">
                  {item.name.charAt(0)}
                </span>
                <div>
                  <p className="text-[11px] font-bold text-primary">{item.name}</p>
                  <p className="text-[9px] text-slate-400 font-mono uppercase">{item.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
      </HomeDynamicLayout>

      {/* 9. FINAL CTA SECTION */}
      <section className="py-16 bg-primary text-secondary border-t border-line text-center">
        <div className="max-w-xl mx-auto px-5 space-y-6">
          <h2 className="font-serif text-3xl font-bold text-white">{homeSettings.finalCta.heading}</h2>
          <p className="text-xs text-slate-300 leading-relaxed font-medium">
            {homeSettings.finalCta.subtitle}
          </p>
          <div className="flex items-center justify-center gap-3">
            <PostListingButton className="bg-accent hover:bg-accent-hover text-primary font-bold text-xs px-7 py-3 rounded-full transition cursor-pointer">
              {homeSettings.finalCta.primaryCtaText}
            </PostListingButton>
            <Link 
              href="/auth/register" 
              className="border border-white/20 hover:bg-white/5 text-white font-bold text-xs px-7 py-3 rounded-full transition"
            >
              {homeSettings.finalCta.secondaryCtaText}
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
