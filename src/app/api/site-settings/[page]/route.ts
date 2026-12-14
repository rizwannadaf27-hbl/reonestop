import { NextResponse } from "next/server";
import {
  getAboutUsSettings,
  getContactSettings,
  getInquireSettings,
  getHomeSettings,
} from "@/lib/siteSettings";

export const dynamic = "force-dynamic";

type Props = {
  params: Promise<{ page: string }>;
};

export async function GET(req: Request, props: Props) {
  try {
    const { page } = await props.params;

    if (page === "about") {
      const settings = await getAboutUsSettings();
      return NextResponse.json({ success: true, settings });
    } else if (page === "contact") {
      const settings = await getContactSettings();
      return NextResponse.json({ success: true, settings });
    } else if (page === "inquire") {
      const settings = await getInquireSettings();
      return NextResponse.json({ success: true, settings });
    } else if (page === "home") {
      const settings = await getHomeSettings();
      return NextResponse.json({ success: true, settings });
    } else {
      return NextResponse.json(
        { error: `Unknown page identifier: ${page}` },
        { status: 404 }
      );
    }
  } catch (error: any) {
    console.error("Public Site Settings GET error:", error);
    return NextResponse.json(
      { error: "Failed to retrieve site settings" },
      { status: 500 }
    );
  }
}
