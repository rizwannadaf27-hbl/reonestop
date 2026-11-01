import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getAuthenticatedUser } from "@/lib/auth";
import { revalidatePath } from "next/cache";

export const DUMMY_AD_PRESETS = [
  {
    name: "HDFC Reach Home Loans @ 8.35%",
    description: "Instant approval on residential property loans with zero processing fees.",
    imageUrl: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=800&q=80",
    targetUrl: "https://www.hdfcbank.com",
    placement: "BOTH" as const,
    format: "FULL_WIDTH" as const,
  },
  {
    name: "Sobha Dream Acres - Luxury 2 & 3 BHK",
    description: "Premium lakefront residences in Panathur, Bengaluru. Ready to move in.",
    imageUrl: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80",
    targetUrl: "https://www.sobha.com",
    placement: "HOME_ONLY" as const,
    format: "FULL_WIDTH" as const,
  },
  {
    name: "Livspace Full Home Interiors - 20% Off",
    description: "Modular kitchens, wardrobes, and designer living room makeovers.",
    imageUrl: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=800&q=80",
    targetUrl: "https://www.livspace.com",
    placement: "BOTH" as const,
    format: "HALF_WIDTH" as const,
  },
  {
    name: "Urban Company Deep Home Cleaning",
    description: "Professional sanitization and pest control before tenant move-in.",
    imageUrl: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=800&q=80",
    targetUrl: "https://www.urbancompany.com",
    placement: "BOTH" as const,
    format: "HALF_WIDTH" as const,
  },
  {
    name: "Tata Capital Business & Commercial Loans",
    description: "Commercial shop and office space leasing finance with flexible EMI.",
    imageUrl: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80",
    targetUrl: "https://www.tatacapital.com",
    placement: "PROPERTIES_ONLY" as const,
    format: "QUAD_GRID" as const,
  },
];

export async function GET(req: Request) {
  try {
    const user = await getAuthenticatedUser(req);
    if (!user || user.role !== "ADMIN") {
      return NextResponse.json({ error: "Unauthorized access" }, { status: 403 });
    }

    const ads = await prisma.advertisement.findMany({
      orderBy: [{ isExclusive: "desc" }, { displayOrder: "asc" }, { createdAt: "desc" }],
    });

    const testModeSetting = await prisma.systemSetting.findUnique({
      where: { key: "ads_test_mode" },
    });
    const isTestMode = testModeSetting?.value === "true";

    return NextResponse.json({ ads, testMode: isTestMode });
  } catch (error) {
    console.error("Fetch ads error:", error);
    return NextResponse.json({ error: "Failed to fetch advertisements" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const user = await getAuthenticatedUser(req);
    if (!user || user.role !== "ADMIN") {
      return NextResponse.json({ error: "Unauthorized access" }, { status: 403 });
    }

    const body = await req.json();
    const { action } = body;

    // ── ACTION: TOGGLE TEST MODE ──
    if (action === "toggleTestMode") {
      const { enabled } = body;
      const updatedSetting = await prisma.systemSetting.upsert({
        where: { key: "ads_test_mode" },
        update: { value: enabled ? "true" : "false" },
        create: { key: "ads_test_mode", value: enabled ? "true" : "false" },
      });
      revalidatePath("/");
      return NextResponse.json({ 
        message: `Ads test mode ${enabled ? "enabled" : "disabled"}`, 
        testMode: updatedSetting.value === "true" 
      });
    }

    // ── ACTION: CREATE DUMMY / TEST AD ──
    if (action === "createDummyAd") {
      const { presetIndex, name, description, imageUrl, targetUrl, placement, format, isExclusive, isTest } = body;
      const idx = typeof presetIndex === "number" ? presetIndex : 0;
      const preset = DUMMY_AD_PRESETS[idx % DUMMY_AD_PRESETS.length];

      // Check current test mode
      const testModeSetting = await prisma.systemSetting.findUnique({
        where: { key: "ads_test_mode" },
      });
      const currentTestMode = testModeSetting?.value === "true";
      // If isTest is explicitly provided in body, respect it; otherwise if test mode is ON make it test, if OFF make it live
      const targetIsTest = isTest !== undefined ? Boolean(isTest) : currentTestMode;

      const count = await prisma.advertisement.count();

      const dummyAd = await prisma.advertisement.create({
        data: {
          name: name || preset.name,
          description: description || preset.description,
          imageUrl: imageUrl || preset.imageUrl,
          targetUrl: targetUrl || preset.targetUrl,
          placement: placement || preset.placement,
          format: format || preset.format,
          isExclusive: Boolean(isExclusive),
          isTest: targetIsTest,
          isActive: true,
          displayOrder: count + 1,
        },
      });

      revalidatePath("/");
      return NextResponse.json({ 
        message: targetIsTest 
          ? "Test ad created (visible when Test Mode is ON)" 
          : "Live ad created successfully (visible on website)", 
        ad: dummyAd 
      });
    }

    // ── ACTION: SEED DEFAULT CAMPAIGNS (5 Standard Ads) ──
    if (action === "seedDefaultCampaigns") {
      const seeded = [];
      for (let i = 0; i < DUMMY_AD_PRESETS.length; i++) {
        const p = DUMMY_AD_PRESETS[i];
        const existing = await prisma.advertisement.findFirst({ where: { name: p.name } });
        if (!existing) {
          const created = await prisma.advertisement.create({
            data: {
              name: p.name,
              description: p.description,
              imageUrl: p.imageUrl,
              targetUrl: p.targetUrl,
              placement: p.placement,
              format: p.format,
              displayOrder: i + 1,
              isExclusive: false,
              isActive: true,
              isTest: false,
            },
          });
          seeded.push(created);
        } else {
          const updated = await prisma.advertisement.update({
            where: { id: existing.id },
            data: {
              isTest: false,
              isActive: true,
              isExclusive: false,
              displayOrder: i + 1,
            },
          });
          seeded.push(updated);
        }
      }
      revalidatePath("/");
      return NextResponse.json({
        message: "Successfully seeded 5 standard live Ads Buzz campaigns",
        count: seeded.length,
      });
    }

    // ── ACTION: TOGGLE ALL TEST ADS ──
    if (action === "toggleAllTestAds") {
      const { activate } = body;
      await prisma.advertisement.updateMany({
        where: { isTest: true },
        data: { isActive: Boolean(activate) },
      });
      revalidatePath("/");
      return NextResponse.json({ message: `All test ads ${activate ? "activated" : "deactivated"}` });
    }

    // ── ACTION: RESET TEST DATA (Safely deletes ONLY isTest: true) ──
    if (action === "resetTestData") {
      const result = await prisma.advertisement.deleteMany({
        where: { isTest: true },
      });
      revalidatePath("/");
      return NextResponse.json({ 
        message: `Successfully cleared ${result.count} test advertisements. All real campaigns preserved.`, 
        deletedCount: result.count 
      });
    }

    // ── STANDARD CREATE ADVERTISEMENT ──
    const { name, description, imageUrl, targetUrl, placement, format, isExclusive, displayOrder, isActive, isTest } = body;

    if (!name || !imageUrl || !targetUrl) {
      return NextResponse.json({ error: "Name, Image URL, and Target URL are required" }, { status: 400 });
    }

    if (isExclusive) {
      await prisma.advertisement.updateMany({
        data: { isExclusive: false },
      });
    }

    const ad = await prisma.advertisement.create({
      data: {
        name,
        description: description || null,
        imageUrl,
        targetUrl,
        placement: placement || "BOTH",
        format: format || "FULL_WIDTH",
        isExclusive: Boolean(isExclusive),
        isTest: Boolean(isTest),
        displayOrder: isExclusive ? 1 : (Number(displayOrder) || 1),
        isActive: isActive !== undefined ? Boolean(isActive) : true,
      },
    });

    revalidatePath("/");
    return NextResponse.json({ message: "Advertisement created successfully", ad });
  } catch (error) {
    console.error("Create ad error:", error);
    return NextResponse.json({ error: "Failed to create advertisement" }, { status: 500 });
  }
}

export async function PUT(req: Request) {
  try {
    const user = await getAuthenticatedUser(req);
    if (!user || user.role !== "ADMIN") {
      return NextResponse.json({ error: "Unauthorized access" }, { status: 403 });
    }

    const body = await req.json();
    const { id, name, description, imageUrl, targetUrl, placement, format, isExclusive, displayOrder, isActive, isTest } = body;

    if (!id) {
      return NextResponse.json({ error: "Ad ID is required" }, { status: 400 });
    }

    if (isExclusive) {
      await prisma.advertisement.updateMany({
        where: { id: { not: id } },
        data: { isExclusive: false },
      });
    }

    const updateData: any = {};
    if (name !== undefined) updateData.name = name;
    if (description !== undefined) updateData.description = description;
    if (imageUrl !== undefined) updateData.imageUrl = imageUrl;
    if (targetUrl !== undefined) updateData.targetUrl = targetUrl;
    if (placement !== undefined) updateData.placement = placement;
    if (format !== undefined) updateData.format = format;
    if (isTest !== undefined) updateData.isTest = Boolean(isTest);
    if (isExclusive !== undefined) {
      updateData.isExclusive = Boolean(isExclusive);
      if (isExclusive) {
        updateData.isActive = true;
        updateData.displayOrder = 1;
      }
    }
    if (displayOrder !== undefined && !isExclusive) updateData.displayOrder = Number(displayOrder);
    if (isActive !== undefined && !isExclusive) updateData.isActive = Boolean(isActive);

    const ad = await prisma.advertisement.update({
      where: { id },
      data: updateData,
    });

    revalidatePath("/");
    return NextResponse.json({ message: "Advertisement updated successfully", ad });
  } catch (error) {
    console.error("Update ad error:", error);
    return NextResponse.json({ error: "Failed to update advertisement" }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  try {
    const user = await getAuthenticatedUser(req);
    if (!user || user.role !== "ADMIN") {
      return NextResponse.json({ error: "Unauthorized access" }, { status: 403 });
    }

    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json({ error: "Ad ID is required" }, { status: 400 });
    }

    await prisma.advertisement.delete({ where: { id } });

    revalidatePath("/");
    return NextResponse.json({ message: "Advertisement deleted successfully" });
  } catch (error) {
    console.error("Delete ad error:", error);
    return NextResponse.json({ error: "Failed to delete advertisement" }, { status: 500 });
  }
}
