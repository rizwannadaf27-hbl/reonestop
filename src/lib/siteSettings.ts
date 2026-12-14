import { prisma } from "@/lib/prisma";
import { logAuditEvent } from "@/lib/audit";

// ==========================================
// 1. ABOUT US TYPES & DEFAULTS
// ==========================================
export interface AboutStatItem {
  id: string;
  icon: string;
  count: string;
  label: string;
  desc: string;
}

export interface AboutCoreValueItem {
  id: string;
  icon: string;
  title: string;
  desc: string;
}

export interface AboutUsSettings {
  hero: {
    badge: string;
    heading: string;
    headingHighlight: string;
    subtitle: string;
    bgImage: string;
  };
  stats: [AboutStatItem, AboutStatItem, AboutStatItem, AboutStatItem];
  story: {
    badge: string;
    heading: string;
    paragraphs: string[];
    imageUrl: string;
    testimonialText: string;
    ctaText: string;
    ctaLink: string;
  };
  coreValues: {
    heading: string;
    subtitle: string;
    values: AboutCoreValueItem[];
  };
  bottomHero: {
    heading: string;
    subtitle: string;
    ctaText: string;
    ctaLink: string;
    bgImage?: string;
  };
}

export const DEFAULT_ABOUT_US_SETTINGS: AboutUsSettings = {
  hero: {
    badge: "Who We Are",
    heading: "Redefining Real Estate Excellence.",
    headingHighlight: "Real Estate",
    subtitle: "Your trusted partner in navigating the complex world of real estate. We make buying, selling, and renting seamless, transparent, and rewarding.",
    bgImage: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=2000&q=80",
  },
  stats: [
    { id: "stat-1", icon: "Building2", count: "5,000+", label: "Premium Properties", desc: "Curated listings across the country" },
    { id: "stat-2", icon: "Users", count: "10,000+", label: "Happy Clients", desc: "Families and businesses served" },
    { id: "stat-3", icon: "Trophy", count: "15+", label: "Years Experience", desc: "Industry-leading expertise" },
    { id: "stat-4", icon: "Target", count: "12", label: "Major Cities", desc: "Expanding our footprint globally" },
  ],
  story: {
    badge: "Our Story",
    heading: "A Legacy of Trust & Excellence",
    paragraphs: [
      "Founded with a vision to revolutionize the real estate experience, Re One Stop Page has grown from a small local agency into a comprehensive property platform. We recognized early on that clients were tired of bouncing between different specialists.",
      "That's why we built a unified ecosystem. Whether you're a first-time homebuyer, a business looking for warehouse space, or an investor seeking prime commercial land, our platform and dedicated experts provide everything you need under one roof."
    ],
    imageUrl: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1000&q=80",
    testimonialText: "The most professional real estate agency we've ever worked with.",
    ctaText: "Explore Properties",
    ctaLink: "/properties",
  },
  coreValues: {
    heading: "Our Core Values",
    subtitle: "The principles that guide every interaction, negotiation, and decision we make at Re One Stop Page.",
    // Preserves existing 3 values for current migration
    values: [
      { id: "val-1", icon: "ShieldCheck", title: "Trust & Transparency", desc: "Every transaction is an open book. We believe in building relationships through absolute honesty." },
      { id: "val-2", icon: "Gem", title: "Premium Quality", desc: "We curate only the finest properties, ensuring that our listings meet the highest standards of luxury." },
      { id: "val-3", icon: "Briefcase", title: "Expert Guidance", desc: "Our experienced agents provide unmatched market insights to help you make the best decisions." }
    ],
  },
  bottomHero: {
    heading: "Ready to find your perfect property?",
    subtitle: "Contact our advisory team today for exclusive property deals and tailored consulting.",
    ctaText: "Contact Our Experts",
    ctaLink: "/contact",
  },
};

// 2-value reset default as required by specification
export const RESET_DEFAULT_CORE_VALUES: AboutCoreValueItem[] = [
  { id: "val-1", icon: "ShieldCheck", title: "Trust & Transparency", desc: "Every transaction is an open book. We believe in building relationships through absolute honesty." },
  { id: "val-2", icon: "Gem", title: "Premium Quality", desc: "We curate only the finest properties, ensuring that our listings meet the highest standards of luxury." },
];

// ==========================================
// 2. CONTACT US TYPES & DEFAULTS
// ==========================================
export interface ContactSettings {
  hero: {
    badge: string;
    heading: string;
    subtitle: string;
  };
  getInTouch: {
    heading: string;
    description: string;
    callUs: {
      heading: string;
      phone: string;
      hours: string;
    };
    emailSupport: {
      heading: string;
      email: string;
      responseNote: string;
    };
    headquarters: {
      heading: string;
      orgName: string;
      building: string;
      street: string;
      locality: string;
      city: string;
      state: string;
      postalCode: string;
      country: string;
    };
    privacyText: string;
  };
  sendUsMessage: {
    heading: string;
    description: string;
    buttonText: string;
  };
}

export const DEFAULT_CONTACT_SETTINGS: ContactSettings = {
  hero: {
    badge: "We are here to help",
    heading: "Let's Start a Conversation",
    subtitle: "Have questions about our premium property services, verified requirements, or legal assistance? Our dedicated advisory team is always available.",
  },
  getInTouch: {
    heading: "Get in Touch",
    description: "Fill out the form and our property specialist will reach out within 24 hours. For urgent inquiries, use our direct telephone line.",
    callUs: {
      heading: "CALL US DIRECTLY",
      phone: "+91 8000 123 456",
      hours: "Mon – Sat, 9:00 AM – 7:00 PM IST",
    },
    emailSupport: {
      heading: "EMAIL SUPPORT",
      email: "support@rentahouse.in",
      responseNote: "Typical response within 2 hours",
    },
    headquarters: {
      heading: "HEADQUARTERS",
      orgName: "RE OneStopPage",
      building: "Corporate Towers",
      street: "Outer Ring Road",
      locality: "Level 8",
      city: "Bengaluru",
      state: "Karnataka",
      postalCode: "560103",
      country: "India",
    },
    privacyText: "Your contact details are never shared with unauthorized third parties or unverified brokers.",
  },
  sendUsMessage: {
    heading: "Send Us a Message",
    description: "Please provide your details below and specify what you need help with.",
    buttonText: "Send Contact Message",
  },
};

// ==========================================
// 3. INQUIRE TYPES & DEFAULTS
// ==========================================
export interface InquireFeatureItem {
  id: string;
  icon: string;
  title: string;
  desc: string;
}

export interface InquireSettings {
  hero: {
    badge: string;
    heading: string;
    headingHighlight: string;
    subtitle: string;
  };
  propertyRequirements: {
    heading: string;
    instructions: string;
  };
  whyInquire: {
    heading: string;
    description: string;
    features: InquireFeatureItem[];
    ownerCard: {
      title: string;
      description: string;
      ctaText: string;
      ctaLink: string;
    };
  };
}

export const DEFAULT_INQUIRE_SETTINGS: InquireSettings = {
  hero: {
    badge: "PROPERTY INQUIRY",
    heading: "Let our experts find your perfect match.",
    headingHighlight: "perfect",
    subtitle: "Tell us exactly what you're looking for, and our dedicated team will handpick the best options that meet your unique requirements.",
  },
  propertyRequirements: {
    heading: "Property Requirements",
    instructions: "Select your preferred purpose, property category, and location specifications.",
  },
  whyInquire: {
    heading: "Why Inquire?",
    description: "Our premium concierge service helps you skip the scrolling and get directly to properties that matter.",
    features: [
      { id: "feat-1", icon: "ClipboardList", title: "Tailored Matches", desc: "Get properties that exactly match your criteria." },
      { id: "feat-2", icon: "ShieldCheck", title: "Verified Listings", desc: "100% verified properties and owners." },
      { id: "feat-3", icon: "HeadphonesIcon", title: "Expert Advice", desc: "Dedicated relationship manager for guidance." },
    ],
    ownerCard: {
      title: "Are you a property owner?",
      description: "List your property with us and reach thousands of verified buyers and tenants.",
      ctaText: "List Property Free",
      ctaLink: "/services/selling",
    },
  },
};

// ==========================================
// 4. STORAGE KEYS & GETTERS/SAVERS
// ==========================================
const KEY_ABOUT = "site_settings_about";
const KEY_CONTACT = "site_settings_contact";
const KEY_INQUIRE = "site_settings_inquire";

/**
 * Retrieves About Us page settings from database or fallback to default
 */
export async function getAboutUsSettings(): Promise<AboutUsSettings> {
  try {
    const setting = await prisma.systemSetting.findUnique({
      where: { key: KEY_ABOUT },
    });
    if (setting?.value) {
      const parsed = JSON.parse(setting.value);
      return {
        hero: { ...DEFAULT_ABOUT_US_SETTINGS.hero, ...parsed.hero },
        stats: Array.isArray(parsed.stats) && parsed.stats.length === 4
          ? (parsed.stats as [AboutStatItem, AboutStatItem, AboutStatItem, AboutStatItem])
          : DEFAULT_ABOUT_US_SETTINGS.stats,
        story: {
          ...DEFAULT_ABOUT_US_SETTINGS.story,
          ...parsed.story,
          paragraphs: Array.isArray(parsed.story?.paragraphs) ? parsed.story.paragraphs : DEFAULT_ABOUT_US_SETTINGS.story.paragraphs,
          ctaText: DEFAULT_ABOUT_US_SETTINGS.story.ctaText,
          ctaLink: DEFAULT_ABOUT_US_SETTINGS.story.ctaLink, // Protected link
        },
        coreValues: {
          heading: parsed.coreValues?.heading || DEFAULT_ABOUT_US_SETTINGS.coreValues.heading,
          subtitle: parsed.coreValues?.subtitle || DEFAULT_ABOUT_US_SETTINGS.coreValues.subtitle,
          values: Array.isArray(parsed.coreValues?.values) && parsed.coreValues.values.length >= 2
            ? parsed.coreValues.values
            : DEFAULT_ABOUT_US_SETTINGS.coreValues.values,
        },
        bottomHero: {
          ...DEFAULT_ABOUT_US_SETTINGS.bottomHero,
          ...parsed.bottomHero,
          ctaText: DEFAULT_ABOUT_US_SETTINGS.bottomHero.ctaText,
          ctaLink: DEFAULT_ABOUT_US_SETTINGS.bottomHero.ctaLink, // Protected link
        },
      };
    }
  } catch (err) {
    console.error("Error reading About Us settings:", err);
  }
  return DEFAULT_ABOUT_US_SETTINGS;
}

export async function saveAboutUsSettings(
  data: Partial<AboutUsSettings>,
  user?: { id: string; name: string; role: string; email?: string }
): Promise<AboutUsSettings> {
  const current = await getAboutUsSettings();
  
  // Enforce Core Values bounds: min 2, max 6
  let valuesToSave = data.coreValues?.values || current.coreValues.values;
  if (!Array.isArray(valuesToSave) || valuesToSave.length < 2) {
    valuesToSave = valuesToSave?.length === 1 
      ? [...valuesToSave, RESET_DEFAULT_CORE_VALUES[1]]
      : RESET_DEFAULT_CORE_VALUES;
  }
  if (valuesToSave.length > 6) {
    valuesToSave = valuesToSave.slice(0, 6);
  }

  const updated: AboutUsSettings = {
    hero: {
      badge: data.hero?.badge?.trim() || current.hero.badge,
      heading: data.hero?.heading?.trim() || current.hero.heading,
      headingHighlight: data.hero?.headingHighlight?.trim() || current.hero.headingHighlight,
      subtitle: data.hero?.subtitle?.trim() || current.hero.subtitle,
      bgImage: data.hero?.bgImage || current.hero.bgImage,
    },
    stats: (Array.isArray(data.stats) && data.stats.length === 4
      ? data.stats
      : current.stats) as [AboutStatItem, AboutStatItem, AboutStatItem, AboutStatItem],
    story: {
      badge: data.story?.badge?.trim() || current.story.badge,
      heading: data.story?.heading?.trim() || current.story.heading,
      paragraphs: Array.isArray(data.story?.paragraphs) && data.story.paragraphs.length > 0
        ? data.story.paragraphs.filter(p => p.trim().length > 0)
        : current.story.paragraphs,
      imageUrl: data.story?.imageUrl || current.story.imageUrl,
      testimonialText: data.story?.testimonialText?.trim() || current.story.testimonialText,
      ctaText: "Explore Properties",
      ctaLink: "/properties", // Strict preservation
    },
    coreValues: {
      heading: data.coreValues?.heading?.trim() || current.coreValues.heading,
      subtitle: data.coreValues?.subtitle?.trim() || current.coreValues.subtitle,
      values: valuesToSave,
    },
    bottomHero: {
      heading: data.bottomHero?.heading?.trim() || current.bottomHero.heading,
      subtitle: data.bottomHero?.subtitle?.trim() || current.bottomHero.subtitle,
      ctaText: "Contact Our Experts",
      ctaLink: "/contact", // Strict preservation
      bgImage: data.bottomHero?.bgImage || current.bottomHero.bgImage,
    },
  };

  await prisma.systemSetting.upsert({
    where: { key: KEY_ABOUT },
    create: { key: KEY_ABOUT, value: JSON.stringify(updated) },
    update: { value: JSON.stringify(updated) },
  });

  if (user) {
    await logAuditEvent({
      userId: user.id,
      userName: user.name,
      userRole: user.role,
      action: "UPDATE_SITE_SETTINGS_ABOUT",
      status: "SUCCESS",
      details: { summary: "Updated About Us public page content via Site Settings CMS" },
    });
  }

  return updated;
}

/**
 * Retrieves Contact Us page settings from database or fallback to default
 */
export async function getContactSettings(): Promise<ContactSettings> {
  try {
    const setting = await prisma.systemSetting.findUnique({
      where: { key: KEY_CONTACT },
    });
    if (setting?.value) {
      const parsed = JSON.parse(setting.value);
      return {
        hero: { ...DEFAULT_CONTACT_SETTINGS.hero, ...parsed.hero },
        getInTouch: {
          ...DEFAULT_CONTACT_SETTINGS.getInTouch,
          ...parsed.getInTouch,
          callUs: { ...DEFAULT_CONTACT_SETTINGS.getInTouch.callUs, ...parsed.getInTouch?.callUs },
          emailSupport: { ...DEFAULT_CONTACT_SETTINGS.getInTouch.emailSupport, ...parsed.getInTouch?.emailSupport },
          headquarters: { ...DEFAULT_CONTACT_SETTINGS.getInTouch.headquarters, ...parsed.getInTouch?.headquarters },
        },
        sendUsMessage: { ...DEFAULT_CONTACT_SETTINGS.sendUsMessage, ...parsed.sendUsMessage },
      };
    }
  } catch (err) {
    console.error("Error reading Contact settings:", err);
  }
  return DEFAULT_CONTACT_SETTINGS;
}

export async function saveContactSettings(
  data: Partial<ContactSettings>,
  user?: { id: string; name: string; role: string; email?: string }
): Promise<ContactSettings> {
  const current = await getContactSettings();

  const updated: ContactSettings = {
    hero: {
      badge: data.hero?.badge?.trim() || current.hero.badge,
      heading: data.hero?.heading?.trim() || current.hero.heading,
      subtitle: data.hero?.subtitle?.trim() || current.hero.subtitle,
    },
    getInTouch: {
      heading: data.getInTouch?.heading?.trim() || current.getInTouch.heading,
      description: data.getInTouch?.description?.trim() || current.getInTouch.description,
      callUs: {
        heading: data.getInTouch?.callUs?.heading?.trim() || current.getInTouch.callUs.heading,
        phone: data.getInTouch?.callUs?.phone?.trim() || current.getInTouch.callUs.phone,
        hours: data.getInTouch?.callUs?.hours?.trim() || current.getInTouch.callUs.hours,
      },
      emailSupport: {
        heading: data.getInTouch?.emailSupport?.heading?.trim() || current.getInTouch.emailSupport.heading,
        email: data.getInTouch?.emailSupport?.email?.trim() || current.getInTouch.emailSupport.email,
        responseNote: data.getInTouch?.emailSupport?.responseNote?.trim() || current.getInTouch.emailSupport.responseNote,
      },
      headquarters: {
        heading: data.getInTouch?.headquarters?.heading?.trim() || current.getInTouch.headquarters.heading,
        orgName: data.getInTouch?.headquarters?.orgName?.trim() || current.getInTouch.headquarters.orgName,
        building: data.getInTouch?.headquarters?.building?.trim() || current.getInTouch.headquarters.building,
        street: data.getInTouch?.headquarters?.street?.trim() || current.getInTouch.headquarters.street,
        locality: data.getInTouch?.headquarters?.locality?.trim() || current.getInTouch.headquarters.locality,
        city: data.getInTouch?.headquarters?.city?.trim() || current.getInTouch.headquarters.city,
        state: data.getInTouch?.headquarters?.state?.trim() || current.getInTouch.headquarters.state,
        postalCode: data.getInTouch?.headquarters?.postalCode?.trim() || current.getInTouch.headquarters.postalCode,
        country: data.getInTouch?.headquarters?.country?.trim() || current.getInTouch.headquarters.country,
      },
      privacyText: data.getInTouch?.privacyText?.trim() || current.getInTouch.privacyText,
    },
    sendUsMessage: {
      heading: data.sendUsMessage?.heading?.trim() || current.sendUsMessage.heading,
      description: data.sendUsMessage?.description?.trim() || current.sendUsMessage.description,
      buttonText: "Send Contact Message", // Strict preservation
    },
  };

  await prisma.systemSetting.upsert({
    where: { key: KEY_CONTACT },
    create: { key: KEY_CONTACT, value: JSON.stringify(updated) },
    update: { value: JSON.stringify(updated) },
  });

  if (user) {
    await logAuditEvent({
      userId: user.id,
      userName: user.name,
      userRole: user.role,
      action: "UPDATE_SITE_SETTINGS_CONTACT",
      status: "SUCCESS",
      details: { summary: "Updated Contact Us public page content via Site Settings CMS" },
    });
  }

  return updated;
}

/**
 * Retrieves Inquire page settings from database or fallback to default
 */
export async function getInquireSettings(): Promise<InquireSettings> {
  try {
    const setting = await prisma.systemSetting.findUnique({
      where: { key: KEY_INQUIRE },
    });
    if (setting?.value) {
      const parsed = JSON.parse(setting.value);
      return {
        hero: { ...DEFAULT_INQUIRE_SETTINGS.hero, ...parsed.hero },
        propertyRequirements: { ...DEFAULT_INQUIRE_SETTINGS.propertyRequirements, ...parsed.propertyRequirements },
        whyInquire: {
          ...DEFAULT_INQUIRE_SETTINGS.whyInquire,
          ...parsed.whyInquire,
          features: Array.isArray(parsed.whyInquire?.features) && parsed.whyInquire.features.length > 0
            ? parsed.whyInquire.features
            : DEFAULT_INQUIRE_SETTINGS.whyInquire.features,
          ownerCard: { ...DEFAULT_INQUIRE_SETTINGS.whyInquire.ownerCard, ...parsed.whyInquire?.ownerCard },
        },
      };
    }
  } catch (err) {
    console.error("Error reading Inquire settings:", err);
  }
  return DEFAULT_INQUIRE_SETTINGS;
}

export async function saveInquireSettings(
  data: Partial<InquireSettings>,
  user?: { id: string; name: string; role: string; email?: string }
): Promise<InquireSettings> {
  const current = await getInquireSettings();

  const updated: InquireSettings = {
    hero: {
      badge: data.hero?.badge?.trim() || current.hero.badge,
      heading: data.hero?.heading?.trim() || current.hero.heading,
      headingHighlight: data.hero?.headingHighlight?.trim() || current.hero.headingHighlight,
      subtitle: data.hero?.subtitle?.trim() || current.hero.subtitle,
    },
    propertyRequirements: {
      heading: data.propertyRequirements?.heading?.trim() || current.propertyRequirements.heading,
      instructions: data.propertyRequirements?.instructions?.trim() || current.propertyRequirements.instructions,
    },
    whyInquire: {
      heading: data.whyInquire?.heading?.trim() || current.whyInquire.heading,
      description: data.whyInquire?.description?.trim() || current.whyInquire.description,
      features: Array.isArray(data.whyInquire?.features) && data.whyInquire.features.length === 3
        ? data.whyInquire.features
        : current.whyInquire.features,
      ownerCard: {
        title: data.whyInquire?.ownerCard?.title?.trim() || current.whyInquire.ownerCard.title,
        description: data.whyInquire?.ownerCard?.description?.trim() || current.whyInquire.ownerCard.description,
        ctaText: data.whyInquire?.ownerCard?.ctaText?.trim() || current.whyInquire.ownerCard.ctaText,
        ctaLink: "/services/selling", // Strict preservation
      },
    },
  };

  await prisma.systemSetting.upsert({
    where: { key: KEY_INQUIRE },
    create: { key: KEY_INQUIRE, value: JSON.stringify(updated) },
    update: { value: JSON.stringify(updated) },
  });

  if (user) {
    await logAuditEvent({
      userId: user.id,
      userName: user.name,
      userRole: user.role,
      action: "UPDATE_SITE_SETTINGS_INQUIRE",
      status: "SUCCESS",
      details: { summary: "Updated Inquire public page content via Site Settings CMS" },
    });
  }

  return updated;
}

// ==========================================
// 4. HOME PAGE TYPES, DEFAULTS & HELPERS
// ==========================================
export interface HomeSectorCard {
  id: "homes" | "land" | "commercial" | "industry";
  title: string;
  subtitle: string;
  imageUrl: string;
}

export interface HomeFeatureCard {
  id: string;
  title: string;
  description: string;
}

export interface HomeTestimonialItem {
  id: string;
  quote: string;
  name: string;
  role: string;
}

export interface HomeSettings {
  hero: {
    brandPrefix: string;
    brandMain: string;
    brandSuffix: string;
    tagline: string;
    subtitle: string;
    ctaText: string;
    sectors: [HomeSectorCard, HomeSectorCard, HomeSectorCard, HomeSectorCard];
  };
  reServicesSection: {
    badge: string;
    heading: string;
    subtitle: string;
  };
  popularCities: {
    heading: string;
    subtitle: string;
    defaultCityImage: string;
    cityImages: Record<string, string>;
  };
  featuredProperties: {
    heading: string;
    subtitle: string;
  };
  pgSpaces: {
    heading: string;
    subtitle: string;
  };
  commercialSpaces: {
    heading: string;
    subtitle: string;
  };
  recentProperties: {
    heading: string;
    subtitle: string;
  };
  popularLocalities: {
    heading: string;
    subtitle: string;
  };
  trendingProperties: {
    heading: string;
    subtitle: string;
  };
  whyChooseUs: {
    features: [HomeFeatureCard, HomeFeatureCard, HomeFeatureCard];
  };
  topAgents: {
    heading: string;
    subtitle: string;
  };
  testimonials: {
    heading: string;
    subtitle: string;
    items: [HomeTestimonialItem, HomeTestimonialItem, HomeTestimonialItem];
  };
  finalCta: {
    heading: string;
    subtitle: string;
    primaryCtaText: string;
    secondaryCtaText: string;
  };
}

export const DEFAULT_HOME_SETTINGS: HomeSettings = {
  hero: {
    brandPrefix: "RE",
    brandMain: "OneStop",
    brandSuffix: "Page",
    tagline: "One Page. All Real Estate Solutions.",
    subtitle:
      "Your complete real estate partner for Home, Land, Commercial & Industrial properties. Search, Explore and Find the perfect space for your needs.",
    ctaText: "Explore Properties",
    sectors: [
      {
        id: "homes",
        title: "HOMES",
        subtitle: "Find your dream home for a better life",
        imageUrl: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80",
      },
      {
        id: "land",
        title: "LAND",
        subtitle: "Invest in the right land for your future",
        imageUrl: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=80",
      },
      {
        id: "commercial",
        title: "COMMERCIAL",
        subtitle: "Grow your business with the right space",
        imageUrl: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80",
      },
      {
        id: "industry",
        title: "INDUSTRY",
        subtitle: "Premium industrial spaces for your business",
        imageUrl: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80",
      },
    ],
  },
  reServicesSection: {
    badge: "RE-Services Suite",
    heading: "Comprehensive Real Estate Services",
    subtitle:
      "Explore our dynamic suite of end-to-end property solutions. Managed by assigned specialists with full administrative and legal backing.",
  },
  popularCities: {
    heading: "Popular Cities",
    subtitle: "Explore verified rental options across India's primary metropolitan zones.",
    defaultCityImage: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=400&q=80",
    cityImages: {
      bengaluru: "https://images.unsplash.com/photo-1596176530529-78163a4f7af2?auto=format&fit=crop&w=400&q=80",
      mumbai: "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?auto=format&fit=crop&w=400&q=80",
      delhi: "https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=400&q=80",
    },
  },
  featuredProperties: {
    heading: "Featured Verified Listings",
    subtitle: "RERA registered and physical-site audited properties ready for tenancy.",
  },
  pgSpaces: {
    heading: "PG & Co-Living Spaces",
    subtitle: "Shared accommodations and budget PGs for young professionals.",
  },
  commercialSpaces: {
    heading: "Commercial Workspaces",
    subtitle: "Offices, coworking spots, and retail shops in prime business centers.",
  },
  recentProperties: {
    heading: "Recently Added Properties",
    subtitle: "Explore the latest properties added to our Indian marketplace.",
  },
  popularLocalities: {
    heading: "Popular Localities",
    subtitle: "Explore India's most active rental micro-markets by neighbourhood.",
  },
  trendingProperties: {
    heading: "Trending Right Now",
    subtitle: "Most-viewed properties this week — popular with seekers like you.",
  },
  whyChooseUs: {
    features: [
      {
        id: "feat-1",
        title: "Verified & RERA Inspected",
        description:
          "We require valid RERA IDs and run site verification audits on premium listings to block spam, fake locations, or duplicate posts.",
      },
      {
        id: "feat-2",
        title: "Multi-Step Post Wizard",
        description:
          "List your rental property with our 12-step structured creation engine. Auto-save drafts and resume publishing at any time.",
      },
      {
        id: "feat-3",
        title: "Direct Landlord Messaging",
        description:
          "Skip the middleman and communicate directly with landlords, owners, or verified agents using our database-backed secure inbox threads.",
      },
    ],
  },
  topAgents: {
    heading: "Top Verified Agents & Owners",
    subtitle: "Connect with Indian PropTech specialists and verified property owners carrying top credentials.",
  },
  testimonials: {
    heading: "What Our Seekers Say",
    subtitle: "Read verified reviews from tenants who discovered their dream home.",
    items: [
      {
        id: "test-1",
        quote:
          "Renting an apartment in Whitefield was always a hassle due to broker fees. Re One Stop Page saved me from that. Found a verified listing, contacted the owner, and booked a visit tour instantly!",
        name: "Rahul Sharma",
        role: "Software Engineer, Bengaluru",
      },
      {
        id: "test-2",
        quote:
          "The EMI calculator and comparison tools are incredibly helpful. I compared four duplex villas in Bandra West side-by-side on specs, floor numbers, and parking details before purchasing.",
        name: "Priya Patel",
        role: "Business Owner, Mumbai",
      },
      {
        id: "test-3",
        quote:
          "Listing my builder floor in Karol Bagh took less than 10 minutes. The multi-step wizard saved my progress automatically as a draft. Superb interface.",
        name: "Amit Gupta",
        role: "Property Owner, New Delhi",
      },
    ],
  },
  finalCta: {
    heading: "Own a property in India?",
    subtitle:
      "Post your residential flat, villa, PG, or commercial shop and connect with thousands of verified seekers. Start listing your home now.",
    primaryCtaText: "Post Your Listing",
    secondaryCtaText: "Create Free Account",
  },
};

const KEY_HOME = "site_settings_home";

export async function getHomeSettings(): Promise<HomeSettings> {
  try {
    const setting = await prisma.systemSetting.findUnique({ where: { key: KEY_HOME } });
    if (setting?.value) {
      const parsed = JSON.parse(setting.value) as Partial<HomeSettings>;
      return {
        hero: {
          ...DEFAULT_HOME_SETTINGS.hero,
          ...(parsed.hero || {}),
          sectors:
            Array.isArray(parsed.hero?.sectors) && parsed.hero!.sectors.length === 4
              ? parsed.hero!.sectors
              : DEFAULT_HOME_SETTINGS.hero.sectors,
        },
        reServicesSection: { ...DEFAULT_HOME_SETTINGS.reServicesSection, ...(parsed.reServicesSection || {}) },
        popularCities: {
          ...DEFAULT_HOME_SETTINGS.popularCities,
          ...(parsed.popularCities || {}),
          cityImages: {
            ...DEFAULT_HOME_SETTINGS.popularCities.cityImages,
            ...(parsed.popularCities?.cityImages || {}),
          },
        },
        featuredProperties: { ...DEFAULT_HOME_SETTINGS.featuredProperties, ...(parsed.featuredProperties || {}) },
        pgSpaces: { ...DEFAULT_HOME_SETTINGS.pgSpaces, ...(parsed.pgSpaces || {}) },
        commercialSpaces: { ...DEFAULT_HOME_SETTINGS.commercialSpaces, ...(parsed.commercialSpaces || {}) },
        recentProperties: { ...DEFAULT_HOME_SETTINGS.recentProperties, ...(parsed.recentProperties || {}) },
        popularLocalities: { ...DEFAULT_HOME_SETTINGS.popularLocalities, ...(parsed.popularLocalities || {}) },
        trendingProperties: { ...DEFAULT_HOME_SETTINGS.trendingProperties, ...(parsed.trendingProperties || {}) },
        whyChooseUs: {
          features:
            Array.isArray(parsed.whyChooseUs?.features) && parsed.whyChooseUs!.features.length === 3
              ? parsed.whyChooseUs!.features
              : DEFAULT_HOME_SETTINGS.whyChooseUs.features,
        },
        topAgents: { ...DEFAULT_HOME_SETTINGS.topAgents, ...(parsed.topAgents || {}) },
        testimonials: {
          ...DEFAULT_HOME_SETTINGS.testimonials,
          ...(parsed.testimonials || {}),
          items:
            Array.isArray(parsed.testimonials?.items) && parsed.testimonials!.items.length === 3
              ? parsed.testimonials!.items
              : DEFAULT_HOME_SETTINGS.testimonials.items,
        },
        finalCta: { ...DEFAULT_HOME_SETTINGS.finalCta, ...(parsed.finalCta || {}) },
      };
    }
  } catch (err) {
    console.warn("[SiteSettings] Error reading Home settings, using defaults:", err);
  }
  return DEFAULT_HOME_SETTINGS;
}

export async function saveHomeSettings(
  data: Partial<HomeSettings>,
  user?: { id: string; name: string; role: string; email?: string }
): Promise<HomeSettings> {
  const current = await getHomeSettings();
  const updated: HomeSettings = {
    hero: {
      brandPrefix: data.hero?.brandPrefix?.trim() || current.hero.brandPrefix,
      brandMain: data.hero?.brandMain?.trim() || current.hero.brandMain,
      brandSuffix: data.hero?.brandSuffix?.trim() || current.hero.brandSuffix,
      tagline: data.hero?.tagline?.trim() || current.hero.tagline,
      subtitle: data.hero?.subtitle?.trim() || current.hero.subtitle,
      ctaText: data.hero?.ctaText?.trim() || current.hero.ctaText,
      sectors:
        Array.isArray(data.hero?.sectors) && data.hero!.sectors.length === 4
          ? data.hero!.sectors
          : current.hero.sectors,
    },
    reServicesSection: {
      badge: data.reServicesSection?.badge?.trim() || current.reServicesSection.badge,
      heading: data.reServicesSection?.heading?.trim() || current.reServicesSection.heading,
      subtitle: data.reServicesSection?.subtitle?.trim() || current.reServicesSection.subtitle,
    },
    popularCities: {
      heading: data.popularCities?.heading?.trim() || current.popularCities.heading,
      subtitle: data.popularCities?.subtitle?.trim() || current.popularCities.subtitle,
      defaultCityImage: data.popularCities?.defaultCityImage?.trim() || current.popularCities.defaultCityImage,
      cityImages: {
        ...current.popularCities.cityImages,
        ...(data.popularCities?.cityImages || {}),
      },
    },
    featuredProperties: {
      heading: data.featuredProperties?.heading?.trim() || current.featuredProperties.heading,
      subtitle: data.featuredProperties?.subtitle?.trim() || current.featuredProperties.subtitle,
    },
    pgSpaces: {
      heading: data.pgSpaces?.heading?.trim() || current.pgSpaces.heading,
      subtitle: data.pgSpaces?.subtitle?.trim() || current.pgSpaces.subtitle,
    },
    commercialSpaces: {
      heading: data.commercialSpaces?.heading?.trim() || current.commercialSpaces.heading,
      subtitle: data.commercialSpaces?.subtitle?.trim() || current.commercialSpaces.subtitle,
    },
    recentProperties: {
      heading: data.recentProperties?.heading?.trim() || current.recentProperties.heading,
      subtitle: data.recentProperties?.subtitle?.trim() || current.recentProperties.subtitle,
    },
    popularLocalities: {
      heading: data.popularLocalities?.heading?.trim() || current.popularLocalities.heading,
      subtitle: data.popularLocalities?.subtitle?.trim() || current.popularLocalities.subtitle,
    },
    trendingProperties: {
      heading: data.trendingProperties?.heading?.trim() || current.trendingProperties.heading,
      subtitle: data.trendingProperties?.subtitle?.trim() || current.trendingProperties.subtitle,
    },
    whyChooseUs: {
      features:
        Array.isArray(data.whyChooseUs?.features) && data.whyChooseUs!.features.length === 3
          ? data.whyChooseUs!.features
          : current.whyChooseUs.features,
    },
    topAgents: {
      heading: data.topAgents?.heading?.trim() || current.topAgents.heading,
      subtitle: data.topAgents?.subtitle?.trim() || current.topAgents.subtitle,
    },
    testimonials: {
      heading: data.testimonials?.heading?.trim() || current.testimonials.heading,
      subtitle: data.testimonials?.subtitle?.trim() || current.testimonials.subtitle,
      items:
        Array.isArray(data.testimonials?.items) && data.testimonials!.items.length === 3
          ? data.testimonials!.items
          : current.testimonials.items,
    },
    finalCta: {
      heading: data.finalCta?.heading?.trim() || current.finalCta.heading,
      subtitle: data.finalCta?.subtitle?.trim() || current.finalCta.subtitle,
      primaryCtaText: data.finalCta?.primaryCtaText?.trim() || current.finalCta.primaryCtaText,
      secondaryCtaText: data.finalCta?.secondaryCtaText?.trim() || current.finalCta.secondaryCtaText,
    },
  };

  await prisma.systemSetting.upsert({
    where: { key: KEY_HOME },
    create: { key: KEY_HOME, value: JSON.stringify(updated) },
    update: { value: JSON.stringify(updated) },
  });

  if (user) {
    await logAuditEvent({
      userId: user.id,
      userName: user.name,
      userRole: user.role,
      action: "UPDATE_SITE_SETTINGS_HOME",
      status: "SUCCESS",
      details: { summary: "Updated Home public page content via Site Settings CMS" },
    });
  }

  return updated;
}
