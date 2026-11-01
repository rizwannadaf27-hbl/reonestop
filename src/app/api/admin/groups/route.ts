import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getAuthenticatedUser } from "@/lib/auth";
import { isSuperAdmin } from "@/lib/permissions";
import { logAuditEvent } from "@/lib/audit";

export async function GET(req: Request) {
  try {
    const user = await getAuthenticatedUser(req);
    if (!user || !isSuperAdmin(user)) {
      return NextResponse.json({ error: "Access restricted to Super Admin only." }, { status: 403 });
    }

    const groups = await prisma.userGroup.findMany({
      orderBy: { name: "asc" },
      include: {
        members: {
          select: { id: true, name: true, email: true, role: true, avatar: true },
        },
        _count: {
          select: { assignments: true },
        },
      },
    });

    return NextResponse.json({ groups });
  } catch (error) {
    console.error("Fetch user groups error:", error);
    return NextResponse.json({ error: "Failed to fetch user groups." }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const user = await getAuthenticatedUser(req);
    if (!user || !isSuperAdmin(user)) {
      return NextResponse.json({ error: "Access restricted to Super Admin only." }, { status: 403 });
    }

    const body = await req.json();
    const { action, name, description, groupId, userIds } = body;

    // ── ACTION: UPDATE GROUP MEMBERS ──
    if (action === "updateMembers") {
      if (!groupId || !Array.isArray(userIds)) {
        return NextResponse.json({ error: "Group ID and userIds array required." }, { status: 400 });
      }

      const group = await prisma.userGroup.update({
        where: { id: groupId },
        data: {
          members: {
            set: userIds.map((id: string) => ({ id })),
          },
        },
        include: {
          members: { select: { id: true, name: true, email: true } },
        },
      });

      await logAuditEvent({
        userId: user.id,
        userName: user.name,
        userRole: user.role,
        action: "GROUP_MEMBERSHIP_UPDATED",
        recordId: groupId,
        status: "SUCCESS",
        details: { groupName: group.name, memberCount: group.members.length },
        req,
      });

      return NextResponse.json({ message: "Group members updated successfully.", group });
    }

    // ── CREATE NEW USER GROUP ──
    if (!name) {
      return NextResponse.json({ error: "Group name is required." }, { status: 400 });
    }

    const cleanName = name.trim();
    const existing = await prisma.userGroup.findUnique({ where: { name: cleanName } });
    if (existing) {
      return NextResponse.json({ error: `Group '${cleanName}' already exists.` }, { status: 400 });
    }

    const newGroup = await prisma.userGroup.create({
      data: {
        name: cleanName,
        description: description?.trim() || null,
        ...(Array.isArray(userIds) && userIds.length > 0
          ? { members: { connect: userIds.map((id: string) => ({ id })) } }
          : {}),
      },
      include: {
        members: { select: { id: true, name: true, email: true } },
      },
    });

    await logAuditEvent({
      userId: user.id,
      userName: user.name,
      userRole: user.role,
      action: "USER_GROUP_CREATED",
      recordId: newGroup.id,
      status: "SUCCESS",
      details: { name: newGroup.name, description: newGroup.description },
      req,
    });

    return NextResponse.json({ message: "User group created successfully.", group: newGroup });
  } catch (error: any) {
    console.error("User group POST error:", error);
    return NextResponse.json({ error: error.message || "Failed to process group." }, { status: 500 });
  }
}

export async function PUT(req: Request) {
  try {
    const user = await getAuthenticatedUser(req);
    if (!user || !isSuperAdmin(user)) {
      return NextResponse.json({ error: "Access restricted to Super Admin only." }, { status: 403 });
    }

    const body = await req.json();
    const { id, name, description } = body;

    if (!id || !name) {
      return NextResponse.json({ error: "Group ID and name are required." }, { status: 400 });
    }

    const updated = await prisma.userGroup.update({
      where: { id },
      data: {
        name: name.trim(),
        description: description?.trim() || null,
      },
    });

    await logAuditEvent({
      userId: user.id,
      userName: user.name,
      userRole: user.role,
      action: "USER_GROUP_UPDATED",
      recordId: updated.id,
      status: "SUCCESS",
      details: { name: updated.name, description: updated.description },
      req,
    });

    return NextResponse.json({ message: "User group updated successfully.", group: updated });
  } catch (error: any) {
    console.error("User group PUT error:", error);
    return NextResponse.json({ error: error.message || "Failed to update group." }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  try {
    const user = await getAuthenticatedUser(req);
    if (!user || !isSuperAdmin(user)) {
      return NextResponse.json({ error: "Access restricted to Super Admin only." }, { status: 403 });
    }

    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json({ error: "Group ID is required." }, { status: 400 });
    }

    const group = await prisma.userGroup.findUnique({ where: { id } });
    if (!group) {
      return NextResponse.json({ error: "Group not found." }, { status: 404 });
    }

    await prisma.userGroup.delete({ where: { id } });

    await logAuditEvent({
      userId: user.id,
      userName: user.name,
      userRole: user.role,
      action: "USER_GROUP_DELETED",
      recordId: id,
      status: "SUCCESS",
      details: { name: group.name },
      req,
    });

    return NextResponse.json({ message: `Group '${group.name}' deleted successfully.` });
  } catch (error: any) {
    console.error("User group DELETE error:", error);
    return NextResponse.json({ error: error.message || "Failed to delete group." }, { status: 500 });
  }
}
