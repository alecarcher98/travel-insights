import { auth, currentUser } from "@clerk/nextjs/server";
import { prisma } from "@/lib/db/prisma";

export async function requireAuth() {
  const { userId } = await auth();
  if (!userId) {
    throw new Error("Unauthorized");
  }
  return userId;
}

export async function getCurrentDbUser() {
  const clerkUser = await currentUser();
  if (!clerkUser) return null;

  const email =
    clerkUser.emailAddresses.find((e) => e.id === clerkUser.primaryEmailAddressId)
      ?.emailAddress ?? clerkUser.emailAddresses[0]?.emailAddress;

  if (!email) return null;

  return prisma.user.upsert({
    where: { clerkId: clerkUser.id },
    update: {
      email,
      displayName:
        clerkUser.fullName ??
        clerkUser.username ??
        clerkUser.firstName ??
        undefined,
    },
    create: {
      clerkId: clerkUser.id,
      email,
      displayName:
        clerkUser.fullName ??
        clerkUser.username ??
        clerkUser.firstName ??
        undefined,
    },
    include: {
      profile: true,
      favorites: { include: { destination: { include: { country: true } } } },
    },
  });
}

export async function requireDbUser() {
  const user = await getCurrentDbUser();
  if (!user) {
    throw new Error("Unauthorized");
  }
  return user;
}
