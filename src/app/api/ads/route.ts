import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getPlatformDataMode } from "@/lib/dataMode";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const page = searchParams.get("page"); // "home", "properties", "property_detail", "inner"
    const preview = searchParams.get("preview") === "true";

    let placementCondition: any = {};
    if (page === "home") {
      placementCondition = { in: ["HOME_ONLY", "BOTH"] };
    } else if (page === "properties") {
      placementCondition = { in: ["PROPERTIES_ONLY", "INNER_ONLY", "BOTH"] };
    } else if (page === "property_detail") {
      placementCondition = { in: ["PROPERTY_DETAIL_ONLY", "INNER_ONLY", "BOTH"] };
    } else if (page === "inner") {
      placementCondition = { in: ["INNER_ONLY", "PROPERTIES_ONLY", "PROPERTY_DETAIL_ONLY", "BOTH"] };
    }

    // Check system-wide Ads Buzz test mode & platform data mode
    const [testModeSetting, dataMode] = await Promise.all([
      prisma.systemSetting.findUnique({ where: { key: "ads_test_mode" } }),
      getPlatformDataMode(),
    ]);
    const isTestMode = preview || (dataMode.mode === "DEMO" && testModeSetting?.value === "true");

    // Filter condition:
    // If test mode or preview is active: include active test ads as well as active real ads
    // If normal live public mode: strictly exclude test ads (isTest: false)
    const ads = await prisma.advertisement.findMany({
      where: {
        isActive: true,
        ...(page && { placement: placementCondition }),
        ...(isTestMode ? {} : { isTest: false }),
      },
      orderBy: [{ isExclusive: "desc" }, { displayOrder: "asc" }, { createdAt: "desc" }],
    });

    return NextResponse.json(
      { ads, testMode: isTestMode },
      {
        headers: {
          "Cache-Control": "no-store, no-cache, must-revalidate",
        },
      }
    );
  } catch (error) {
    console.error("Public ads fetch error:", error);
    return NextResponse.json({ ads: [], testMode: false });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { id } = body;

    if (!id) {
      return NextResponse.json({ error: "Ad ID required" }, { status: 400 });
    }

    await prisma.advertisement.update({
      where: { id },
      data: { clickCount: { increment: 1 } },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Ad click increment error:", error);
    return NextResponse.json({ error: "Failed to log ad click" }, { status: 500 });
  }
}
