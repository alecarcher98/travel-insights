"use server";

import { revalidatePath } from "next/cache";
import { requireDbUser } from "@/lib/auth";
import { prisma } from "@/lib/db/prisma";
import { derivePersonalityType } from "@/lib/recommendations/engine";

export async function saveQuizProfile(data: {
  budgetMin: number;
  budgetMax: number;
  tripLengthDays: number;
  travelStyles: string[];
  pace: string;
}) {
  const user = await requireDbUser();
  const personalityType = derivePersonalityType(data.travelStyles, data.pace);

  await prisma.travelProfile.upsert({
    where: { userId: user.id },
    update: {
      ...data,
      personalityType,
      quizCompletedAt: new Date(),
    },
    create: {
      userId: user.id,
      ...data,
      personalityType,
      quizCompletedAt: new Date(),
    },
  });

  revalidatePath("/discover");
  revalidatePath("/dashboard");
  revalidatePath("/quiz");
}
