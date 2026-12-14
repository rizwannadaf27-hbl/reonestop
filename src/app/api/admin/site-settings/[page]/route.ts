import { NextResponse } from "next/server";
import { getAuthenticatedUser } from "@/lib/auth";
import {
  getAboutUsSettings,
  saveAboutUsSettings,
  getContactSettings,
  saveContactSettings,
  getInquireSettings,
  saveInquireSettings,
  getHomeSettings,
  saveHomeSettings,
  DEFAULT_ABOUT_US_SETTINGS,
  DEFAULT_CONTACT_SETTINGS,
  DEFAULT_INQUIRE_SETTINGS,
  DEFAULT_HOME_SETTINGS,
  RESET_DEFAULT_CORE_VALUES,
} from "@/lib/siteSettings";

export const dynamic = "force-dynamic";

type Props = {
  params: Promise<{ page: string }>;
};

/**
 * GET - Retrieve settings for a specific page (about, contact, inquire)
 */
export async function GET(req: Request, props: Props) {
  try {
    const user = await getAuthenticatedUser(req);
    if (!user || user.role !== "ADMIN") {
      return NextResponse.json(
        { error: "Access denied. Administrator privileges required." },
        { status: 403 }
      );
    }

    const { page } = await props.params;

    if (page === "about") {
      const settings = await getAboutUsSettings();
      return NextResponse.json({ success: true, page, settings });
    } else if (page === "contact") {
      const settings = await getContactSettings();
      return NextResponse.json({ success: true, page, settings });
    } else if (page === "inquire") {
      const settings = await getInquireSettings();
      return NextResponse.json({ success: true, page, settings });
    } else if (page === "home") {
      const settings = await getHomeSettings();
      return NextResponse.json({ success: true, page, settings });
    } else {
      return NextResponse.json(
        { error: `Unknown page identifier: ${page}. Supported pages: about, contact, inquire, home` },
        { status: 404 }
      );
    }
  } catch (error: any) {
    console.error("Admin Site Settings GET error:", error);
    return NextResponse.json(
      { error: error.message || "Failed to retrieve site settings" },
      { status: 500 }
    );
  }
}

/**
 * PUT - Update settings for a specific page
 */
export async function PUT(req: Request, props: Props) {
  try {
    const user = await getAuthenticatedUser(req);
    if (!user || user.role !== "ADMIN") {
      return NextResponse.json(
        { error: "Access denied. Administrator privileges required." },
        { status: 403 }
      );
    }

    const { page } = await props.params;
    const body = await req.json();

    const userInfo = {
      id: user.id,
      name: user.name || "Administrator",
      role: user.role,
      email: user.email,
    };

    if (page === "about") {
      const updated = await saveAboutUsSettings(body, userInfo);
      return NextResponse.json({
        success: true,
        message: "About Us settings updated successfully.",
        settings: updated,
      });
    } else if (page === "contact") {
      const updated = await saveContactSettings(body, userInfo);
      return NextResponse.json({
        success: true,
        message: "Contact settings updated successfully.",
        settings: updated,
      });
    } else if (page === "inquire") {
      const updated = await saveInquireSettings(body, userInfo);
      return NextResponse.json({
        success: true,
        message: "Inquire settings updated successfully.",
        settings: updated,
      });
    } else if (page === "home") {
      const updated = await saveHomeSettings(body, userInfo);
      return NextResponse.json({
        success: true,
        message: "Home Page settings updated successfully.",
        settings: updated,
      });
    } else {
      return NextResponse.json(
        { error: `Unknown page identifier: ${page}` },
        { status: 404 }
      );
    }
  } catch (error: any) {
    console.error("Admin Site Settings PUT error:", error);
    return NextResponse.json(
      { error: error.message || "Failed to update site settings" },
      { status: 500 }
    );
  }
}

/**
 * POST - Reset settings to defaults (e.g. action: "reset")
 */
export async function POST(req: Request, props: Props) {
  try {
    const user = await getAuthenticatedUser(req);
    if (!user || user.role !== "ADMIN") {
      return NextResponse.json(
        { error: "Access denied. Administrator privileges required." },
        { status: 403 }
      );
    }

    const { page } = await props.params;
    let action = "reset";
    try {
      const body = await req.json();
      if (body.action) action = body.action;
    } catch {
      // Body might be empty
    }

    if (action !== "reset") {
      return NextResponse.json({ error: "Unsupported action" }, { status: 400 });
    }

    const userInfo = {
      id: user.id,
      name: user.name || "Administrator",
      role: user.role,
      email: user.email,
    };

    if (page === "about") {
      // For reset, specification mentions resetting Core Values to default 2 items
      const resetAbout = {
        ...DEFAULT_ABOUT_US_SETTINGS,
        coreValues: {
          ...DEFAULT_ABOUT_US_SETTINGS.coreValues,
          values: RESET_DEFAULT_CORE_VALUES,
        },
      };
      const updated = await saveAboutUsSettings(resetAbout, userInfo);
      return NextResponse.json({
        success: true,
        message: "About Us page reset to defaults successfully (2 Core Values applied).",
        settings: updated,
      });
    } else if (page === "contact") {
      const updated = await saveContactSettings(DEFAULT_CONTACT_SETTINGS, userInfo);
      return NextResponse.json({
        success: true,
        message: "Contact page reset to defaults successfully.",
        settings: updated,
      });
    } else if (page === "inquire") {
      const updated = await saveInquireSettings(DEFAULT_INQUIRE_SETTINGS, userInfo);
      return NextResponse.json({
        success: true,
        message: "Inquire page reset to defaults successfully.",
        settings: updated,
      });
    } else if (page === "home") {
      const updated = await saveHomeSettings(DEFAULT_HOME_SETTINGS, userInfo);
      return NextResponse.json({
        success: true,
        message: "Home page reset to defaults successfully.",
        settings: updated,
      });
    } else {
      return NextResponse.json(
        { error: `Unknown page identifier: ${page}` },
        { status: 404 }
      );
    }
  } catch (error: any) {
    console.error("Admin Site Settings POST error:", error);
    return NextResponse.json(
      { error: error.message || "Failed to process site settings action" },
      { status: 500 }
    );
  }
}
