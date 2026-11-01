"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { 
  ShieldAlert, Sparkles, ChevronRight, LayoutDashboard, Sliders
} from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import { ADMIN_NAVIGATION_SECTIONS, isNavItemActive } from "@/lib/adminNavigation";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [loading, setLoading] = useState(true);
  const [isSuperAdminUser, setIsSuperAdminUser] = useState(false);

  useEffect(() => {
    // Skip verification on admin login page
    if (pathname === "/admin/login") {
      setLoading(false);
      return;
    }

    async function verifyAdmin() {
      try {
        const res = await fetch("/api/auth/me");
        if (res.ok) {
          const data = await res.json();
          if (data.user.role !== "ADMIN") {
            router.push("/admin/login?callbackUrl=" + pathname + "&error=Admin privileges required.");
          } else {
            setIsSuperAdminUser(data.user.isSuperAdmin === true || data.user.email === "admin@rentahouse.in");
          }
        } else {
          router.push("/admin/login?callbackUrl=" + pathname);
        }
      } catch (err) {
        console.error(err);
        router.push("/admin/login?callbackUrl=" + pathname);
      } finally {
        setLoading(false);
      }
    }
    verifyAdmin();
  }, [pathname, router]);

  // Bypass admin sidebar layout completely on login page
  if (pathname === "/admin/login") {
    return <>{children}</>;
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-900 text-white">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-accent border-t-transparent rounded-full animate-spin"></div>
          <p className="font-serif text-lg text-slate-200">Verifying Admin Privileges...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 font-sans">
      <Navbar />

      <div className="flex-1 flex flex-col md:flex-row w-full max-w-[1440px] mx-auto px-4 md:px-8 py-6 gap-6 items-stretch">
        
        {/* Admin Navigation Sidebar (ILMIKA Dark Luxury Theme) */}
        <aside className="w-full md:w-[275px] bg-[#0F172A] text-slate-200 border border-slate-800 rounded-3xl p-4 sm:p-5 shadow-xl shrink-0 flex flex-col justify-between min-h-[620px]">
          {/* Header */}
          <div className="flex flex-col min-h-0">
            <div className="flex items-center gap-3 mb-4 px-1 pb-4 border-b border-slate-800 shrink-0">
              <div className="w-9.5 h-9.5 rounded-2xl bg-[#D4AF37]/20 border border-[#D4AF37]/40 grid place-items-center text-[#D4AF37] shadow-xs shrink-0">
                <ShieldAlert className="w-5 h-5 text-[#D4AF37]" />
              </div>
              <div>
                <h3 className="font-serif font-bold text-white text-base tracking-tight flex items-center gap-1.5">
                  Admin Portal
                </h3>
                <p className="text-[10px] font-mono font-bold text-[#D4AF37] uppercase tracking-widest flex items-center gap-1 mt-0.5">
                  <Sparkles className="w-3 h-3 text-[#D4AF37]" /> RE ONE STOP OPS
                </p>
              </div>
            </div>

            {/* Structured Navigation Groups */}
            <nav className="space-y-4 mb-4 overflow-y-auto max-h-[calc(100vh-230px)] pr-1 custom-scrollbar">
              {ADMIN_NAVIGATION_SECTIONS.map((section) => {
                const visibleItems = section.items.filter(
                  (item) => !item.superAdminOnly || isSuperAdminUser
                );

                if (visibleItems.length === 0 && !section.headerPath) {
                  return null;
                }

                const SectionIcon = section.icon;
                const isHeaderActive = section.headerPath 
                  ? (pathname === section.headerPath || pathname.startsWith(section.headerPath + "/"))
                  : false;

                return (
                  <div key={section.id} className="space-y-1.5">
                    {/* Section Header */}
                    {section.title && (
                      <div className="pt-1">
                        {section.headerPath ? (
                          <Link
                            href={section.headerPath}
                            className={`flex items-center justify-between px-3 py-1.5 rounded-xl transition-all duration-200 text-[10.5px] font-mono font-bold tracking-wider uppercase group ${
                              isHeaderActive
                                ? "text-[#0F172A] bg-[#D4AF37] shadow-xs font-bold"
                                : "text-[#D4AF37]/90 hover:text-white hover:bg-white/5"
                            }`}
                            title="Open HomePage Settings"
                          >
                            <span className="flex items-center gap-2">
                              {SectionIcon ? (
                                <SectionIcon className={`w-3.5 h-3.5 ${isHeaderActive ? "text-[#0F172A]" : "text-[#D4AF37]"}`} />
                              ) : (
                                <Sliders className={`w-3.5 h-3.5 ${isHeaderActive ? "text-[#0F172A]" : "text-[#D4AF37]"}`} />
                              )}
                              <span>{section.title}</span>
                            </span>
                            <ChevronRight className={`w-3 h-3 transition-transform ${isHeaderActive ? "text-[#0F172A] rotate-90" : "opacity-40 group-hover:opacity-100"}`} />
                          </Link>
                        ) : (
                          <div className="px-3 py-1 text-[10px] font-mono font-bold tracking-widest uppercase text-slate-400 flex items-center gap-1.5">
                            {SectionIcon && <SectionIcon className="w-3 h-3 text-slate-400" />}
                            <span>{section.title}</span>
                          </div>
                        )}
                      </div>
                    )}

                    {/* Section Items */}
                    <div className="space-y-1">
                      {visibleItems.map((item) => {
                        const isCurrent = isNavItemActive(item, pathname);
                        const Icon = item.icon;

                        return (
                          <Link
                            key={item.id}
                            href={item.path}
                            className={`relative flex items-center justify-between px-3.5 py-2.5 rounded-2xl transition-all duration-200 text-xs font-semibold group ${
                              isCurrent 
                                ? "bg-[#D4AF37] text-[#0F172A] font-bold shadow-md shadow-[#D4AF37]/20 scale-[1.01]" 
                                : "text-slate-300 hover:bg-slate-800/80 hover:text-white"
                            }`}
                            title={item.destinationTitle}
                          >
                            <div className="flex items-center gap-2.5 min-w-0 pr-1">
                              <Icon className={`w-4 h-4 shrink-0 transition-colors ${isCurrent ? "text-[#0F172A]" : "text-slate-400 group-hover:text-[#D4AF37]"}`} />
                              <span className="truncate">{item.name}</span>
                            </div>
                            {isCurrent && <ChevronRight className="w-3.5 h-3.5 text-[#0F172A] shrink-0" />}
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </nav>
          </div>

          {/* Bottom Return Button */}
          <div className="pt-3 border-t border-slate-800 shrink-0">
            <Link
              href="/dashboard"
              className="flex items-center gap-2 px-3.5 py-2.5 w-full rounded-2xl bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white transition-all duration-200 text-xs font-bold border border-slate-700/60"
            >
              <LayoutDashboard className="w-4 h-4 text-accent" />
              <span>User Portal Dashboard</span>
            </Link>
          </div>
        </aside>

        {/* Main Content Viewport */}
        <main className="flex-1 min-w-0 w-full bg-white border border-slate-200/80 rounded-3xl p-6 sm:p-8 shadow-sm text-left">
          {children}
        </main>

      </div>
    </div>
  );
}
