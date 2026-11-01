import { prisma } from "@/lib/prisma";

export interface EffectivePermissions {
  canView: boolean;
  canCreate: boolean;
  canEdit: boolean;
  canUpdate: boolean;
  canDelete: boolean;
  canPublish: boolean;
  canRespondEmail: boolean;
  isSuperAdmin: boolean;
  serviceId?: string;
  serviceName?: string;
}

export function isSuperAdmin(user: { id?: string; email?: string; role?: string; isSuperAdmin?: boolean } | null | undefined): boolean {
  if (!user) return false;
  if (user.isSuperAdmin === true) return true;
  if (user.role === "ADMIN" && user.email === "admin@rentahouse.in") return true;
  return false;
}

/**
 * Calculates effective permissions for a user on a given service.
 * Super Admin gets all permissions.
 * Assigned users combine direct permissions + any group permissions they belong to (least-privilege safe union).
 */
export async function getEffectivePermissions(
  userId: string,
  serviceSlug: string
): Promise<EffectivePermissions> {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    include: {
      groups: {
        select: { id: true },
      },
    },
  });

  if (!user) {
    return {
      canView: false,
      canCreate: false,
      canEdit: false,
      canUpdate: false,
      canDelete: false,
      canPublish: false,
      canRespondEmail: false,
      isSuperAdmin: false,
    };
  }

  // Super Admin bypass: has complete authority over all services
  if (isSuperAdmin(user)) {
    const service = await prisma.reService.findUnique({
      where: { slug: serviceSlug },
      select: { id: true, name: true },
    });
    return {
      canView: true,
      canCreate: true,
      canEdit: true,
      canUpdate: true,
      canDelete: true,
      canPublish: true,
      canRespondEmail: true,
      isSuperAdmin: true,
      serviceId: service?.id,
      serviceName: service?.name,
    };
  }

  // Locate the service
  const service = await prisma.reService.findFirst({
    where: {
      OR: [{ slug: serviceSlug }, { id: serviceSlug }],
    },
  });

  if (!service) {
    return {
      canView: false,
      canCreate: false,
      canEdit: false,
      canUpdate: false,
      canDelete: false,
      canPublish: false,
      canRespondEmail: false,
      isSuperAdmin: false,
    };
  }

  const groupIds = user.groups.map(g => g.id);

  // Fetch all assignments for this user or their groups
  const assignments = await prisma.serviceAssignment.findMany({
    where: {
      serviceId: service.id,
      OR: [
        { userId: user.id },
        { groupId: { in: groupIds } },
      ],
    },
  });

  // Calculate union of permissions
  const permissions: EffectivePermissions = {
    canView: assignments.some(a => a.canView),
    canCreate: assignments.some(a => a.canCreate),
    canEdit: assignments.some(a => a.canEdit),
    canUpdate: assignments.some(a => a.canUpdate),
    canDelete: assignments.some(a => a.canDelete),
    canPublish: assignments.some(a => a.canPublish),
    canRespondEmail: assignments.some(a => a.canRespondEmail),
    isSuperAdmin: false,
    serviceId: service.id,
    serviceName: service.name,
  };

  return permissions;
}
