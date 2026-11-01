import { NextResponse } from "next/server";
import { getAllEvaluatedComingSoon } from "@/lib/comingSoon";

export const dynamic = "force-dynamic";
export const revalidate = 0;

/**
 * Public endpoint to fetch current evaluated Coming Soon statuses.
 * Used by navbars, link components, home page, and public pages.
 * Includes explicit no-store headers to prevent any intermediate caching.
 */
export async function GET() {
  try {
    const evaluated = await getAllEvaluatedComingSoon();

    const homeItem = evaluated.find((e) => e.pageKey === "home");
    const isHomeOn = homeItem?.effectiveStatus === true;

    const statuses: Record<
      string,
      {
        saved: boolean;
        effective: boolean;
        name: string;
        isOverriddenByHome: boolean;
        remarks?: string | null;
        route: string;
      }
    > = {};

    for (const item of evaluated) {
      statuses[item.pageKey] = {
        saved: item.isComingSoon,
        effective: item.effectiveStatus,
        name: item.pageName,
        isOverriddenByHome: item.isOverriddenByHome,
        remarks: item.remarks,
        route: item.route,
      };
    }

    return NextResponse.json(
      {
        success: true,
        homeOverrideActive: isHomeOn,
        statuses,
      },
      {
        headers: {
          "Cache-Control": "no-store, no-cache, must-revalidate, proxy-revalidate, max-age=0",
          "Pragma": "no-cache",
          "Expires": "0",
        },
      }
    );
  } catch (error: any) {
    console.error("Public Coming Soon status fetch error:", error);
    return NextResponse.json(
      { error: "Failed to fetch Coming Soon status" },
      {
        status: 500,
        headers: {
          "Cache-Control": "no-store, no-cache, must-revalidate",
        },
      }
    );
  }
}
