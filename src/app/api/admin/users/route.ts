import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getAuthenticatedUser, hashPassword } from "@/lib/auth";
import { Role } from "@prisma/client";

// GET - List all users OR single user details (Admin Only)
export async function GET(req: Request) {
  try {
    const user = await getAuthenticatedUser(req);
    if (!user || user.role !== "ADMIN") {
      return NextResponse.json(
        { error: "Access denied. Administrator privileges required." },
        { status: 403 }
      );
    }

    const { searchParams } = new URL(req.url);
    const requestedUserId = searchParams.get("id") || searchParams.get("userId");

    // Fetch single user with complete details if ID is provided
    if (requestedUserId) {
      const singleUser = await prisma.user.findUnique({
        where: { id: requestedUserId },
        select: {
          id: true,
          customId: true,
          name: true,
          email: true,
          phone: true,
          role: true,
          avatar: true,
          isEmailVerified: true,
          isApproved: true,
          isSuspended: true,
          createdAt: true,
          updatedAt: true,
          plainPassword: true,
          properties: {
            select: {
              id: true,
              title: true,
              price: true,
              city: { select: { name: true } },
              locality: { select: { name: true } },
            },
          },
          agentProfile: {
            select: {
              id: true,
              companyName: true,
              experienceYears: true,
              licenseNumber: true,
              bio: true,
              ratingAverage: true,
              isFeatured: true,
            },
          },
          _count: {
            select: {
              properties: true,
              enquiries: true,
              visits: true,
            },
          },
        },
      });

      if (!singleUser) {
        return NextResponse.json(
          { error: "User not found." },
          { status: 404 }
        );
      }

      return NextResponse.json({ user: singleUser });
    }

    // List all users
    const users = await prisma.user.findMany({
      select: {
        id: true,
        customId: true,
        name: true,
        email: true,
        phone: true,
        role: true,
        avatar: true,
        isEmailVerified: true,
        isApproved: true,
        isSuspended: true,
        createdAt: true,
        updatedAt: true,
        plainPassword: true,
        properties: {
          select: {
            city: {
              select: { name: true }
            }
          },
          take: 1
        },
        agentProfile: {
          select: {
            id: true,
            companyName: true,
            experienceYears: true,
            licenseNumber: true,
            bio: true,
            ratingAverage: true,
            isFeatured: true,
          },
        },
        _count: {
          select: {
            properties: true,
            enquiries: true,
            visits: true,
          },
        },
      },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json({ users });
  } catch (error: any) {
    console.error("Fetch admin users error:", error);
    return NextResponse.json(
      { error: "Failed to retrieve user directory" },
      { status: 500 }
    );
  }
}

// PUT - Update user role & complete profile details (Admin Only)
export async function PUT(req: Request) {
  try {
    const user = await getAuthenticatedUser(req);
    if (!user || user.role !== "ADMIN") {
      return NextResponse.json(
        { error: "Access denied. Administrator privileges required." },
        { status: 403 }
      );
    }

    const body = await req.json();
    const { 
      targetUserId, 
      name, 
      email, 
      phone, 
      role, 
      isApproved, 
      isSuspended, 
      isEmailVerified, 
      companyName, 
      experienceYears, 
      licenseNumber, 
      bio, 
      isAgentFeatured, 
      password 
    } = body;

    if (!targetUserId) {
      return NextResponse.json(
        { error: "User ID is required." },
        { status: 400 }
      );
    }

    // Check if target user exists
    const existingTargetUser = await prisma.user.findUnique({
      where: { id: targetUserId },
      include: { agentProfile: true }
    });

    if (!existingTargetUser) {
      return NextResponse.json(
        { error: "Target user not found." },
        { status: 404 }
      );
    }

    // Check if target user is last admin attempting self-demotion
    if (targetUserId === user.id && role !== undefined && role !== "ADMIN") {
      return NextResponse.json(
        { error: "Cannot self-demote. You must remain an Administrator." },
        { status: 400 }
      );
    }

    // Validate Name if provided
    if (name !== undefined) {
      if (typeof name !== "string" || name.trim().length < 2) {
        return NextResponse.json(
          { error: "Full name must be at least 2 characters long." },
          { status: 400 }
        );
      }
    }

    // Validate Email if provided
    if (email !== undefined) {
      const emailTrimmed = email.trim().toLowerCase();
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(emailTrimmed)) {
        return NextResponse.json(
          { error: "Please enter a valid email address." },
          { status: 400 }
        );
      }

      // Check for collision with another account
      const collision = await prisma.user.findFirst({
        where: {
          email: emailTrimmed,
          id: { not: targetUserId },
        },
      });

      if (collision) {
        return NextResponse.json(
          { error: "This email address is already in use by another account." },
          { status: 400 }
        );
      }
    }

    // Validate Phone if provided
    if (phone !== undefined && phone !== null && phone.trim() !== "") {
      const phoneTrimmed = phone.trim();
      const phoneRegex = /^[6-9]\d{9}$/;
      if (!phoneRegex.test(phoneTrimmed) && phoneTrimmed.length !== 10) {
        return NextResponse.json(
          { error: "Please enter a valid 10-digit Indian mobile number." },
          { status: 400 }
        );
      }
    }

    // Validate Password if provided
    if (password !== undefined && password.trim() !== "") {
      if (password.length < 8) {
        return NextResponse.json(
          { error: "Password must be at least 8 characters long." },
          { status: 400 }
        );
      }
    }

    // Update fields dynamically in transaction
    const updated = await prisma.$transaction(async (tx) => {
      const updateData: any = {};
      if (name !== undefined) updateData.name = name.trim();
      if (email !== undefined) updateData.email = email.trim().toLowerCase();
      if (phone !== undefined) updateData.phone = phone ? phone.trim() : null;
      if (role !== undefined) updateData.role = role as Role;
      if (isApproved !== undefined) updateData.isApproved = Boolean(isApproved);
      if (isSuspended !== undefined) updateData.isSuspended = Boolean(isSuspended);
      if (isEmailVerified !== undefined) updateData.isEmailVerified = Boolean(isEmailVerified);
      if (password !== undefined && password.trim() !== "") {
        updateData.plainPassword = password;
        updateData.passwordHash = await hashPassword(password);
      }

      await tx.user.update({
        where: { id: targetUserId },
        data: updateData,
      });

      // Handle Agent Profile updates
      const effectiveRole = role || existingTargetUser.role;
      const isAgentOrOwner = effectiveRole === "AGENT" || effectiveRole === "OWNER";

      if (isAgentOrOwner || companyName !== undefined || experienceYears !== undefined || licenseNumber !== undefined || bio !== undefined || isAgentFeatured !== undefined) {
        const existingProfile = await tx.agentProfile.findUnique({
          where: { userId: targetUserId },
        });

        if (existingProfile) {
          const profileUpdate: any = {};
          if (companyName !== undefined) profileUpdate.companyName = companyName ? companyName.trim() : null;
          if (experienceYears !== undefined) profileUpdate.experienceYears = experienceYears !== null && experienceYears !== "" ? parseInt(experienceYears, 10) : 0;
          if (licenseNumber !== undefined) profileUpdate.licenseNumber = licenseNumber ? licenseNumber.trim() : null;
          if (bio !== undefined) profileUpdate.bio = bio ? bio.trim() : null;
          if (isAgentFeatured !== undefined) profileUpdate.isFeatured = Boolean(isAgentFeatured);

          if (Object.keys(profileUpdate).length > 0) {
            await tx.agentProfile.update({
              where: { userId: targetUserId },
              data: profileUpdate,
            });
          }
        } else if (isApproved || effectiveRole === "AGENT" || companyName) {
          await tx.agentProfile.create({
            data: {
              userId: targetUserId,
              companyName: companyName ? companyName.trim() : (effectiveRole === "AGENT" ? "Re Onestop Page Agent" : "Property Owner"),
              experienceYears: experienceYears ? parseInt(experienceYears, 10) : 1,
              licenseNumber: licenseNumber ? licenseNumber.trim() : null,
              bio: bio ? bio.trim() : null,
              isFeatured: isAgentFeatured !== undefined ? Boolean(isAgentFeatured) : true,
            },
          });
        }
      }

      // Return fully hydrated updated record
      return await tx.user.findUnique({
        where: { id: targetUserId },
        select: {
          id: true,
          customId: true,
          name: true,
          email: true,
          phone: true,
          role: true,
          avatar: true,
          isEmailVerified: true,
          isApproved: true,
          isSuspended: true,
          createdAt: true,
          updatedAt: true,
          plainPassword: true,
          properties: {
            select: {
              city: { select: { name: true } },
            },
            take: 1,
          },
          agentProfile: {
            select: {
              id: true,
              companyName: true,
              experienceYears: true,
              licenseNumber: true,
              bio: true,
              ratingAverage: true,
              isFeatured: true,
            },
          },
          _count: {
            select: {
              properties: true,
              enquiries: true,
              visits: true,
            },
          },
        },
      });
    });

    return NextResponse.json({ message: "User details updated successfully.", user: updated });
  } catch (error: any) {
    console.error("Update user error:", error);
    return NextResponse.json(
      { error: error.message || "Failed to update user account details" },
      { status: 500 }
    );
  }
}

// DELETE - Delete user account (Admin Only)
export async function DELETE(req: Request) {
  try {
    const user = await getAuthenticatedUser(req);
    if (!user || user.role !== "ADMIN") {
      return NextResponse.json(
        { error: "Access denied. Administrator privileges required." },
        { status: 403 }
      );
    }

    const { searchParams } = new URL(req.url);
    const targetUserId = searchParams.get("id");

    if (!targetUserId) {
      return NextResponse.json(
        { error: "User ID is required." },
        { status: 400 }
      );
    }

    // Prevent self-deletion
    if (targetUserId === user.id) {
      return NextResponse.json(
        { error: "Demise warning: Cannot delete your own active administrator session." },
        { status: 400 }
      );
    }

    await prisma.user.delete({
      where: { id: targetUserId },
    });

    return NextResponse.json({ message: "User account deleted successfully" });
  } catch (error: any) {
    console.error("Delete user account error:", error);
    return NextResponse.json(
      { error: "Failed to delete user account" },
      { status: 500 }
    );
  }
}
