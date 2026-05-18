"use server";

import { revalidatePath } from "next/cache";
import { requireDbUser } from "@/lib/auth";
import { prisma } from "@/lib/db/prisma";

export async function toggleFavorite(destinationId: string) {
  const user = await requireDbUser();
  const existing = await prisma.favoriteDestination.findUnique({
    where: { userId_destinationId: { userId: user.id, destinationId } },
  });

  if (existing) {
    await prisma.favoriteDestination.delete({
      where: { userId_destinationId: { userId: user.id, destinationId } },
    });
  } else {
    await prisma.favoriteDestination.create({
      data: { userId: user.id, destinationId },
    });
  }
  revalidatePath("/destinations");
  revalidatePath("/discover");
}
