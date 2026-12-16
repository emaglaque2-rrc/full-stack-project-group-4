import { clerkClient } from "@clerk/express";
import { prisma } from "../db/prisma.js";

// Find or create the local database user associated with the Clerk account.
export async function resolveEquipmentCreatorId(
    clerkUserId: string
): Promise<number> {
    const existing = await prisma.user.findUnique({
        where: { clerkUserId },
        select: { userId: true }
    });

    if (existing) {
        return existing.userId;
    }

    // Retrieve the authenticated user's profile from Clerk.
    const user = await clerkClient.users.getUser(clerkUserId);
    const email = user.primaryEmailAddress;

    if (email?.verification?.status !== "verified") {
        throw new Error("A verified primary email is required.");
    }

    const creator = await prisma.user.upsert({
        where: { clerkUserId },
        update: {},
        create: {
            clerkUserId,
            firstName: user.firstName?.trim() || "Admin",
            lastName: user.lastName,
            userEmail: email.emailAddress
        },
        select: { userId: true }
    });

    return creator.userId;
}