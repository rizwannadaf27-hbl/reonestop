import {
  LayoutDashboard,
  Clock,
  Sparkles,
  Database,
  Megaphone,
  LayoutGrid,
  ShieldCheck,
  PhoneCall,
  Users,
  ShieldAlert,
  AlertTriangle,
  Sliders,
  Settings,
  KeyRound,
  LucideIcon,
} from "lucide-react";

export type AdminNavGroupId = 
  | "global-top"
  | "homepage-settings"
  | "property-setting"
  | "property-management"
  | "global-bottom";

export interface AdminNavItem {
  id: string;
  name: string;
  path: string;
  originalPath?: string;
  icon: LucideIcon;
  destinationTitle: string;
  group: string;
  groupId: AdminNavGroupId;
  superAdminOnly?: boolean;
}

export interface AdminNavSection {
  id: AdminNavGroupId;
  title: string;
  icon?: LucideIcon;
  headerPath?: string; // Clickable group header (e.g. HomePage Settings -> /admin/site-settings)
  headerTitle?: string;
  items: AdminNavItem[];
}

/**
 * Master Navigation Configuration for RE OneStopPage Admin Portal
 * Preserves all existing routes, database connections, and role-based permissions.
 */
export const ADMIN_NAVIGATION_SECTIONS: AdminNavSection[] = [
  // 1. Dashboard
  {
    id: "global-top",
    title: "",
    items: [
      {
        id: "nav-dashboard",
        name: "Dashboard",
        path: "/admin/analytics",
        icon: LayoutDashboard,
        destinationTitle: "Executive Analytics Dashboard",
        group: "Dashboard",
        groupId: "global-top",
      },
    ],
  },

  // 2. HomePage Settings (renamed from Site Settings)
  {
    id: "homepage-settings",
    title: "HomePage Settings",
    icon: Sliders,
    headerPath: "/admin/site-settings", // Opens Site Settings CMS under new name
    headerTitle: "HomePage Settings",
    items: [
      {
        id: "nav-coming-soon",
        name: "Coming Soon Controls",
        path: "/admin/coming-soon",
        icon: Clock,
        destinationTitle: "Coming Soon Management System",
        group: "HomePage Settings",
        groupId: "homepage-settings",
      },
      {
        id: "nav-ads-buzz",
        name: "Ads Buzz",
        path: "/admin/ads",
        icon: Sparkles,
        destinationTitle: "Ads Buzz Manager",
        group: "HomePage Settings",
        groupId: "homepage-settings",
      },
    ],
  },

  // 3. Property Setting
  {
    id: "property-setting",
    title: "Property Setting",
    icon: Settings,
    items: [
      {
        id: "nav-platform-config",
        name: "Platform Configuration",
        path: "/admin/database",
        icon: Database,
        destinationTitle: "Platform Configuration",
        group: "Property Setting",
        groupId: "property-setting",
      },
      {
        id: "nav-services-management",
        name: "RE-Services Management",
        path: "/admin/services",
        icon: Megaphone,
        destinationTitle: "RE-Services Management & Permissions CMS",
        group: "Property Setting",
        groupId: "property-setting",
        superAdminOnly: true,
      },
      {
        id: "nav-data-mode",
        name: "Demo vs Actual Data",
        path: "/admin/data-mode",
        icon: Sliders,
        destinationTitle: "Demo vs Actual Data & Login Control",
        group: "Property Setting",
        groupId: "property-setting",
        superAdminOnly: true,
      },
    ],
  },

  // 4. Property Management
  {
    id: "property-management",
    title: "Property Management",
    icon: LayoutGrid,
    items: [
      {
        id: "nav-listed-properties",
        name: "Listed Properties",
        path: "/admin/properties",
        icon: LayoutGrid,
        destinationTitle: "Listed Properties",
        group: "Property Management",
        groupId: "property-management",
      },
      {
        id: "nav-verification-queue",
        name: "Verification Queue",
        path: "/admin/verify",
        icon: ShieldCheck,
        destinationTitle: "Verification Queue",
        group: "Property Management",
        groupId: "property-management",
      },
      {
        id: "nav-property-requirements",
        name: "Property Requirements",
        path: "/admin/requirements",
        icon: PhoneCall,
        destinationTitle: "Requirements & Cross-Check Desk",
        group: "Property Management",
        groupId: "property-management",
      },
      {
        id: "nav-inquiries-leads",
        name: "Inquiries & Leads",
        path: "/admin/inquiries",
        icon: PhoneCall,
        destinationTitle: "Inquiries & Customer Requests",
        group: "Property Management",
        groupId: "property-management",
      },
      {
        id: "nav-property-reports",
        name: "Property Reports",
        path: "/admin/database", // Explicit mapping: Opens existing Platform Configuration page
        originalPath: "/admin/reports", // Preserves underlying reports route
        icon: AlertTriangle,
        destinationTitle: "Platform Configuration",
        group: "Property Management",
        groupId: "property-management",
      },
    ],
  },

  // 5. Global Administrative Items
  {
    id: "global-bottom",
    title: "",
    items: [
      {
        id: "nav-user-directory",
        name: "User Directory",
        path: "/admin/users",
        icon: Users,
        destinationTitle: "User Directory",
        group: "Global",
        groupId: "global-bottom",
      },
      {
        id: "nav-audit-logs",
        name: "Audit Logs",
        path: "/admin/audit-logs",
        icon: ShieldAlert,
        destinationTitle: "System Audit Logs",
        group: "Global",
        groupId: "global-bottom",
        superAdminOnly: true,
      },
      {
        id: "nav-admin-security",
        name: "Admin Security & Password",
        path: "/admin/security",
        icon: KeyRound,
        destinationTitle: "Admin Password & Login Visibility",
        group: "Global",
        groupId: "global-bottom",
      },
    ],
  },
];

/**
 * Returns true if the current route matches the nav item path or its active scope
 */
export function isNavItemActive(item: AdminNavItem, currentPath: string): boolean {
  if (item.id === "nav-property-reports") {
    // Active if on original reports page
    return currentPath === "/admin/reports";
  }
  if (item.id === "nav-platform-config") {
    return currentPath === "/admin/database";
  }
  if (item.path === "/admin/analytics" || item.path === "/admin") {
    return currentPath === "/admin/analytics" || currentPath === "/admin";
  }
  return currentPath === item.path || currentPath.startsWith(item.path + "/");
}
