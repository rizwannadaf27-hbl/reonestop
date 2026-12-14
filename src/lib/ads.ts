import { prisma } from "@/lib/prisma";
import { getPlatformDataMode } from "@/lib/dataMode";

export async function getInitialAds(page: "home" | "properties" | "property_detail" | "inner" = "inner") {
  try {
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

    const [testModeSetting, dataMode] = await Promise.all([
      prisma.systemSetting.findUnique({ where: { key: "ads_test_mode" } }),
      getPlatformDataMode(),
    ]);
    const isTestMode = dataMode.mode === "DEMO" && testModeSetting?.value === "true";

    const ads = await prisma.advertisement.findMany({
      where: {
        isActive: true,
        placement: placementCondition,
        ...(isTestMode ? {} : { isTest: false }),
      },
      orderBy: [{ isExclusive: "desc" }, { displayOrder: "asc" }, { createdAt: "desc" }],
    });

    const safeAds = ads.map(a => ({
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

    return { ads: safeAds, testMode: isTestMode };
  } catch (err) {
    return { ads: [], testMode: false };
  }
}
