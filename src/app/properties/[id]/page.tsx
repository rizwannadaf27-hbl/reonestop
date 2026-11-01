import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import { cookies } from "next/headers";
import { prisma } from "@/lib/prisma";
import { verifyToken } from "@/lib/auth";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PropertyDetailClient from "@/components/property/PropertyDetailClient";
import ComingSoonView from "@/components/common/ComingSoonView";
import { getEffectiveComingSoonStatus } from "@/lib/comingSoon";
import { notFound } from "next/navigation";
import { ShieldAlert } from "lucide-react";

interface PageProps {
  params: Promise<{ id: string }>;
}

// Generate SEO Dynamic Metadata
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const property = await prisma.property.findUnique({
    where: { id },
    include: { city: true, locality: true },
  });

  if (!property) {
    return {
      title: "Property Not Found | Re One Stop Page",
    };
  }

  const bhkPrefix = property.bhk ? `${property.bhk} BHK ` : "";
  const typeName = property.propertyType.replace("_", " ").toLowerCase();
  const locationName = `${property.locality.name}, ${property.city.name}`;
  const purposeWord = property.transactionType.toLowerCase();

  const title = `${bhkPrefix}${property.propertyType.replace("_", " ")} for ${property.transactionType} in ${locationName} | Re One Stop Page`;
  const furnishingText = property.furnishingStatus ? property.furnishingStatus.replace("_", " ") : "Not Specified";
  const description = `Browse this verified ${bhkPrefix}${typeName} available for ${purposeWord} in ${locationName}. Details: Carpet Area ${property.carpetArea} sqft, Furnishing ${furnishingText}, Price ₹${parseFloat(property.price.toString()).toLocaleString("en-IN")}.`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url: `https://rentahouse.in/properties/${id}`,
      type: "website",
    },
  };
}

export default async function PropertyDetailPage({ params }: PageProps) {
  const comingSoonStatus = await getEffectiveComingSoonStatus("properties");
  if (comingSoonStatus.effectiveStatus) {
    return (
      <ComingSoonView
        pageKey="properties"
        pageName="Property Details"
        pageType="Public Section"
        isHomeOverride={comingSoonStatus.isHomeOverride}
        customMessage={comingSoonStatus.remarks}
      />
    );
  }

  const { id } = await params;

  // Retrieve property with all related models
  const property = await prisma.property.findUnique({
    where: { id },
    include: {
      city: true,
      locality: true,
      images: {
        orderBy: { sortOrder: "asc" },
      },
      amenities: {
        include: {
          amenity: true,
        },
      },
      owner: {
        select: {
          id: true,
          name: true,
          email: true,
          phone: true,
          avatar: true,
          role: true,
          customId: true,
          agentProfile: {
            include: {
              reviews: {
                orderBy: { createdAt: "desc" },
                include: {
                  reviewer: {
                    select: {
                      id: true,
                      name: true,
                      avatar: true,
                    },
                  },
                },
              },
            },
          },
        },
      },
    },
  });

  if (!property) {
    return notFound();
  }

  // Check public availability for Non-Active (Pending, Changes Requested, Rejected, Suspended or Archived) listings
  if (property.status !== "ACTIVE") {
    const cookieStore = await cookies();
    const token = cookieStore.get("auth_token")?.value;
    const decoded = token ? verifyToken(token) : null;
    const isOwnerOrAdmin = decoded && (decoded.userId === property.ownerId || decoded.role === "ADMIN");

    if (!isOwnerOrAdmin) {
      if (property.status === "ARCHIVED" || property.status === "REJECTED") {
        return notFound();
      }

      const isPending = property.status === "PENDING_VERIFICATION" || property.status === "CHANGES_REQUESTED" || property.status === "APPROVED" || property.status === "DRAFT";

      return (
        <div className="min-h-screen flex flex-col bg-[#fdfbf7]">
          <Navbar />
          <div className="flex-1 max-w-xl mx-auto px-4 py-20 text-center flex flex-col items-center justify-center">
            <div className={`w-16 h-16 rounded-3xl ${isPending ? "bg-blue-50 border-blue-200 text-blue-600" : "bg-amber-50 border-amber-200 text-amber-600"} border grid place-items-center mb-4 shadow-sm`}>
              <ShieldAlert className={`w-8 h-8 ${isPending ? "text-blue-600" : "text-amber-600"}`} />
            </div>
            <span className={`px-3 py-1 rounded-full text-xs font-bold font-mono tracking-wider ${isPending ? "bg-blue-100 text-blue-800 border-blue-300" : "bg-amber-100 text-amber-800 border-amber-300"} border uppercase mb-3`}>
              {isPending ? "Under Verification" : "Listing Suspended"}
            </span>
            <h1 className="font-serif text-2xl font-bold text-[#0F172A] mb-2">
              {isPending ? "Property Pending Administrative Approval" : "Property Currently Unavailable"}
            </h1>
            <p className="text-xs text-slate-500 leading-relaxed max-w-md mb-6">
              {isPending 
                ? "This property submission has been received and is currently under review by our administration team. It will become publicly available once verified and approved."
                : "This property listing has been temporarily suspended by administration and is not currently available for public viewings or inquiries."}
            </p>
            <Link
              href="/properties"
              className="px-5 py-2.5 rounded-xl bg-[#D4AF37] hover:bg-amber-500 text-[#0F172A] font-bold text-xs shadow-sm transition"
            >
              Browse Active Properties
            </Link>
          </div>
          <Footer />
        </div>
      );
    }
  }

  // Fetch similar properties in the same city for recommendation carousel
  const similarProperties = await prisma.property.findMany({
    where: {
      cityId: property.cityId,
      transactionType: property.transactionType,
      id: { not: property.id },
      status: "ACTIVE",
    },
    take: 4,
    include: {
      city: true,
      locality: true,
      images: {
        orderBy: { sortOrder: "asc" },
      },
    },
  });

  // Convert Decimals to serializable numbers for React props
  // CRITICAL PRIVACY: Strip confidential internal selling reason from public property page props
  const { privateSellingReason: _omitPrivateReason, ...safeProperty } = property;

  const serializableProperty = {
    ...safeProperty,
    price: parseFloat(property.price.toString()),
    monthlyRent: property.monthlyRent ? parseFloat(property.monthlyRent.toString()) : null,
    securityDeposit: property.securityDeposit ? parseFloat(property.securityDeposit.toString()) : null,
    maintenanceCharges: property.maintenanceCharges ? parseFloat(property.maintenanceCharges.toString()) : null,
  };

  const serializableSimilar = similarProperties.map(p => ({
    ...p,
    price: parseFloat(p.price.toString()),
    monthlyRent: p.monthlyRent ? parseFloat(p.monthlyRent.toString()) : null,
    securityDeposit: p.securityDeposit ? parseFloat(p.securityDeposit.toString()) : null,
    maintenanceCharges: p.maintenanceCharges ? parseFloat(p.maintenanceCharges.toString()) : null,
  }));

  // JSON-LD Structured Data
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SingleFamilyResidence",
    "name": property.title,
    "description": property.description,
    "address": {
      "@type": "PostalAddress",
      "addressLocality": property.locality.name,
      "addressRegion": property.state,
      "addressCountry": "IN",
      "postalCode": property.pincode,
    },
    "geo": property.latitude && property.longitude ? {
      "@type": "GeoCoordinates",
      "latitude": property.latitude,
      "longitude": property.longitude,
    } : undefined,
  };

  return (
    <div className="min-h-screen flex flex-col bg-secondary">
      <Navbar />
      
      {/* Inject Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <main className="flex-1">
        <PropertyDetailClient 
          property={serializableProperty} 
          similarProperties={serializableSimilar} 
        />
      </main>

      <Footer />
    </div>
  );
}
