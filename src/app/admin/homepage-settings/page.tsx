import { redirect } from "next/navigation";

export default function HomePageSettingsRedirect() {
  redirect("/admin/site-settings");
}
