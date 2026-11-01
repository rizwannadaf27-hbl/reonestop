import { prisma } from "@/lib/prisma";

export interface LogAuditParams {
  userId: string;
  userName: string;
  userRole: string;
  action: string;
  serviceId?: string | null;
  serviceName?: string | null;
  recordId?: string | null;
  status?: "SUCCESS" | "FAILED";
  details?: any;
  req?: Request;
}

/**
 * Sanitizes details to ensure sensitive information (passwords, tokens, secrets) is never persisted in audit logs
 */
function sanitizeAuditDetails(details: any): any {
  if (!details) return null;
  if (typeof details !== "object") return details;

  try {
    const sanitized = JSON.parse(JSON.stringify(details));
    const SENSITIVE_KEYS = ["password", "passwordHash", "plainPassword", "token", "jwt", "secret", "auth_token"];

    function maskObject(obj: any) {
      if (!obj || typeof obj !== "object") return;
      for (const key of Object.keys(obj)) {
        if (SENSITIVE_KEYS.some(k => key.toLowerCase().includes(k))) {
          obj[key] = "[PROTECTED]";
        } else if (typeof obj[key] === "object") {
          maskObject(obj[key]);
        }
      }
    }

    maskObject(sanitized);
    return sanitized;
  } catch (err) {
    return { summary: "Details serialization error" };
  }
}

/**
 * Records an immutable administrative or service-management transaction to the AuditLog table
 */
export async function logAuditEvent({
  userId,
  userName,
  userRole,
  action,
  serviceId,
  serviceName,
  recordId,
  status = "SUCCESS",
  details,
  req,
}: LogAuditParams) {
  try {
    let ipAddress: string | null = null;
    let userAgent: string | null = null;

    if (req) {
      ipAddress = req.headers.get("x-forwarded-for") || req.headers.get("x-real-ip") || null;
      userAgent = req.headers.get("user-agent") || null;
    }

    const cleanDetails = sanitizeAuditDetails(details);

    const log = await prisma.auditLog.create({
      data: {
        userId,
        userName,
        userRole,
        action,
        serviceId: serviceId || null,
        serviceName: serviceName || null,
        recordId: recordId || null,
        status,
        details: cleanDetails,
        ipAddress,
        userAgent,
      },
    });

    return log;
  } catch (error) {
    console.error("Audit log recording error:", error);
    // Never crash the primary flow due to logging, but report to console
    return null;
  }
}
