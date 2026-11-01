import React from "react";
import { notFound, redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ServiceInquiryForm from "./ServiceInquiryForm";
import ComingSoonView from "@/components/common/ComingSoonView";
import InnerDynamicLayout from "@/components/ads/InnerDynamicLayout";
import { getEffectiveComingSoonStatus } from "@/lib/comingSoon";
import { getInitialAds } from "@/lib/ads";
import { 
  Sparkles, CheckCircle2, ShieldCheck, ArrowRight, 
  Users, Building, PhoneCall, Scale, FileText, Wrench
} from "lucide-react";

export const dynamic = "force-dynamic";
export const revalidate = 0; // Dynamic check for Coming Soon status

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function ServiceDetailsPage({ params }: PageProps) {
  const { slug } = await params;

  if (slug === "buying") {
    redirect("/services/buying");
  }

  if (slug === "selling") {
    redirect("/services/selling");
  }

  if (slug === "renting") {
    redirect("/services/renting");
  }

  if (slug === "leasing") {
    redirect("/services/leasing");
  }

  if (slug === "pg_sharing" || slug === "pg-sharing" || slug === "pg") {
    redirect("/services/pg-sharing");
  }

  // Check centralized Coming Soon rule engine for dynamic services (Maintenance, Inspection, etc.)
  const comingSoonStatus = await getEffectiveComingSoonStatus(slug);
  if (comingSoonStatus.effectiveStatus) {
    return (
      <ComingSoonView
        pageKey={slug}
        pageName={comingSoonStatus.pageName}
        pageType="RE-Service"
        isHomeOverride={comingSoonStatus.isHomeOverride}
        customMessage={comingSoonStatus.remarks}
      />
    );
  }

  const service = await prisma.reService.findUnique({
    where: { slug },
    include: {
      assignments: {
        include: {
          user: { select: { id: true, name: true, email: true, role: true } },
          group: { select: { id: true, name: true, description: true } },
        },
      },
    },
  });

  if (!service || !service.isActive) {
    notFound();
  }

  const assignedGroups = service.assignments
    .filter((a) => a.group)
    .map((a) => a.group!.name);

  const assignedUsers = service.assignments
    .filter((a) => a.user)
    .map((a) => a.user!.name);

  const { ads, testMode } = await getInitialAds("inner");

  return (
    <div className="min-h-screen bg-secondary flex flex-col font-sans">
      <Navbar />

      {/* Header */}
      <div className="bg-gradient-to-r from-slate-950 via-[#0B132B] to-[#0A1128] text-white border-b border-slate-800 py-14 px-5 md:px-8">
        <div className="max-w-5xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/15 border border-accent/30 text-accent text-xs font-mono font-bold tracking-widest uppercase">
            <Sparkles className="w-3.5 h-3.5" /> RE-Services Desk
          </div>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight">
            {service.name} Services
          </h1>
          <p className="text-slate-300 text-sm sm:text-base max-w-2xl leading-relaxed font-medium">
            {service.description || "Comprehensive proptech and real estate solutions tailored to your specific requirements."}
          </p>

          {(assignedGroups.length > 0 || assignedUsers.length > 0) && (
            <div className="pt-2 flex flex-wrap items-center gap-3 text-xs text-slate-300">
              <span className="text-accent font-mono uppercase font-bold text-[10px] tracking-wider">Assigned Team:</span>
              {assignedGroups.map((g) => (
                <span key={g} className="bg-white/10 px-3 py-1 rounded-full border border-white/15">
                  Group: {g}
                </span>
              ))}
              {assignedUsers.map((u) => (
                <span key={u} className="bg-white/10 px-3 py-1 rounded-full border border-white/15">
                  Officer: {u}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1 w-full">
        <InnerDynamicLayout page="inner" maxWidth="max-w-[1440px]" initialAds={ads} initialTestMode={testMode}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
            {/* Left 2 Cols: Details & Highlights */}
            <div className="md:col-span-2 space-y-8">
              <div className="bg-white border border-line rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
                <h2 className="font-serif text-xl sm:text-2xl font-bold text-primary">
                  About Our {service.name} Solutions
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed font-medium">
                  RE OneStopPage connects you directly with certified specialists, property inspectors, legal advocates, and field executives for seamless execution of {service.name.toLowerCase()} workflows.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div className="bg-paper border border-line rounded-2xl p-4 space-y-2">
                    <div className="w-8 h-8 rounded-xl bg-accent/15 border border-accent/30 text-accent grid place-items-center">
                      <ShieldCheck className="w-4 h-4" />
                    </div>
                    <h4 className="font-bold text-xs text-primary">Verified Standards</h4>
                    <p className="text-xs text-slate-500">
                      Every request is audited against standard operating procedures and government compliance.
                    </p>
                  </div>

                  <div className="bg-paper border border-line rounded-2xl p-4 space-y-2">
                    <div className="w-8 h-8 rounded-xl bg-accent/15 border border-accent/30 text-accent grid place-items-center">
                      <CheckCircle2 className="w-4 h-4" />
                    </div>
                    <h4 className="font-bold text-xs text-primary">Dedicated Desk Response</h4>
                    <p className="text-xs text-slate-500">
                      Direct assignment to authorized officers who monitor and update your requirement status.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Col: Instant Requirement / Inquiry Submission Form */}
            <div className="md:col-span-1">
              <ServiceInquiryForm serviceName={service.name} serviceSlug={service.slug} />
            </div>
          </div>
        </InnerDynamicLayout>
      </main>

      <Footer />
    </div>
  );
}
