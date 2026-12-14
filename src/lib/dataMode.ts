import { prisma } from "@/lib/prisma";

export type PlatformDataMode = "DEMO" | "ACTUAL";

export interface PlatformDataModeState {
  mode: PlatformDataMode;
  demoLoginEnabled: boolean;
  actualDataEnabled: boolean;
  updatedAt: string;
  updatedByEmail: string | null;
}

const DATA_MODE_SETTING_KEY = "platform_data_mode";

export const DEMO_NON_ADMIN_EMAILS = [
  "amit.sharma@gmail.com",
  "vikram.singh@agent.com",
  "arjun.das@gmail.com",
];

export const DEMO_ADMIN_EMAIL = "admin@rentahouse.in";

export const ALL_DEMO_EMAILS = [
  ...DEMO_NON_ADMIN_EMAILS,
  DEMO_ADMIN_EMAIL,
];

export function isDemoUserEmail(email?: string | null): boolean {
  if (!email) return false;
  return ALL_DEMO_EMAILS.includes(email.trim().toLowerCase());
}

export function isDemoNonAdminEmail(email?: string | null): boolean {
  if (!email) return false;
  return DEMO_NON_ADMIN_EMAILS.includes(email.trim().toLowerCase());
}

export interface ClassifiableProperty {
  owner?: { email?: string | null } | null;
  images?: Array<{ url?: string | null }> | null;
  isGuestSubmission?: boolean | null;
  guestName?: string | null;
}

export function isDemoProperty(prop: ClassifiableProperty): boolean {
  const ownerEmail = prop.owner?.email?.trim().toLowerCase();
  if (ownerEmail && DEMO_NON_ADMIN_EMAILS.includes(ownerEmail)) {
    return true;
  }
  if (Array.isArray(prop.images) && prop.images.some((img) => (img.url || "").includes("/images/demo/"))) {
    return true;
  }
  if (prop.isGuestSubmission && (prop.guestName || "").toLowerCase().includes("demo")) {
    return true;
  }
  return false;
}

export async function getPlatformDataMode(): Promise<PlatformDataModeState> {
  try {
    const setting = await prisma.systemSetting.findUnique({
      where: { key: DATA_MODE_SETTING_KEY },
    });

    if (setting?.value) {
      const parsed = JSON.parse(setting.value);
      const mode: PlatformDataMode = parsed.mode === "ACTUAL" ? "ACTUAL" : "DEMO";
      return {
        mode,
        demoLoginEnabled: mode === "DEMO",
        actualDataEnabled: mode === "ACTUAL",
        updatedAt: parsed.updatedAt || setting.updatedAt.toISOString(),
        updatedByEmail: parsed.updatedByEmail || null,
      };
    }
  } catch (err) {
    console.warn("[DataMode] Fallback to default DEMO mode:", err);
  }

  return {
    mode: "DEMO",
    demoLoginEnabled: true,
    actualDataEnabled: false,
    updatedAt: new Date().toISOString(),
    updatedByEmail: null,
  };
}

export async function setPlatformDataMode(
  mode: PlatformDataMode,
  updatedByEmail: string
): Promise<PlatformDataModeState> {
  const payload = {
    mode,
    updatedAt: new Date().toISOString(),
    updatedByEmail,
  };

  await prisma.systemSetting.upsert({
    where: { key: DATA_MODE_SETTING_KEY },
    create: {
      key: DATA_MODE_SETTING_KEY,
      value: JSON.stringify(payload),
    },
    update: {
      value: JSON.stringify(payload),
    },
  });

  return {
    mode,
    demoLoginEnabled: mode === "DEMO",
    actualDataEnabled: mode === "ACTUAL",
    updatedAt: payload.updatedAt,
    updatedByEmail,
  };
}

export const ADMIN_LOGIN_PASSWORD_VISIBILITY_KEY = "admin_main_login_password_visibility";

export async function getAdminPasswordVisibilitySetting(): Promise<{
  showAdminPasswordOnMainLogin: boolean;
  updatedAt: string | null;
  updatedByEmail: string | null;
}> {
  try {
    const setting = await prisma.systemSetting.findUnique({
      where: { key: ADMIN_LOGIN_PASSWORD_VISIBILITY_KEY },
    });
    if (setting?.value) {
      const parsed = JSON.parse(setting.value);
      return {
        showAdminPasswordOnMainLogin: Boolean(parsed.showAdminPasswordOnMainLogin),
        updatedAt: parsed.updatedAt || setting.updatedAt.toISOString(),
        updatedByEmail: parsed.updatedByEmail || null,
      };
    }
  } catch (err) {
    console.warn("[DataMode] Admin password visibility fallback:", err);
  }
  return {
    showAdminPasswordOnMainLogin: false,
    updatedAt: null,
    updatedByEmail: null,
  };
}

/**
 * Reusable Prisma `where` clause to isolate Demo vs Actual properties.
 * In ACTUAL mode, all demo-owned or demo-image properties are excluded.
 */
export function getPropertyDataModeWhere(mode: PlatformDataMode) {
  const demoCriteria = {
    OR: [
      { owner: { email: { in: DEMO_NON_ADMIN_EMAILS } } },
      { images: { some: { url: { contains: "/images/demo/" } } } },
    ],
  };
  return mode === "DEMO" ? demoCriteria : { NOT: demoCriteria };
}

/**
 * Reusable Prisma `where` clause to isolate Demo vs Actual user/agent/owner accounts.
 */
export function getUserDataModeWhere(mode: PlatformDataMode) {
  return mode === "DEMO"
    ? { email: { in: ALL_DEMO_EMAILS } }
    : { email: { notIn: ALL_DEMO_EMAILS } };
}

/**
 * Reusable Prisma `where` clause to isolate Demo vs Actual seeker requirements.
 */
export function getRequirementDataModeWhere(mode: PlatformDataMode) {
  const demoReqCriteria = {
    OR: [
      { email: { in: ALL_DEMO_EMAILS } },
      { user: { email: { in: ALL_DEMO_EMAILS } } },
    ],
  };
  return mode === "DEMO" ? demoReqCriteria : { NOT: demoReqCriteria };
}
