import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getCurrentDbUser } from "@/lib/auth";
import { prisma } from "@/lib/db/prisma";
import { buildSavingsPlan } from "@/lib/savings/plan";

const planSchema = z.object({
  tripId: z.string(),
  monthlyAmount: z.number().positive(),
});

const contributionSchema = z.object({
  tripId: z.string(),
  amount: z.number().positive(),
  note: z.string().optional(),
});

export async function GET(req: NextRequest) {
  const user = await getCurrentDbUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const tripId = req.nextUrl.searchParams.get("tripId");
  if (!tripId) return NextResponse.json({ error: "tripId required" }, { status: 400 });

  const trip = await prisma.trip.findFirst({
    where: { id: tripId, userId: user.id },
    include: {
      budget: true,
      savingsPlan: {
        include: { milestones: true, contributions: true },
      },
    },
  });
  if (!trip) return NextResponse.json({ error: "Not found" }, { status: 404 });

  const totalCost = Number(trip.budget?.totalTarget ?? 0);
  const currentSaved = (trip.savingsPlan?.contributions ?? []).reduce(
    (sum, c) => sum + Number(c.amount),
    0
  );
  const plan = buildSavingsPlan({
    totalCost,
    currentSaved,
    monthlyContribution: Number(trip.savingsPlan?.monthlyAmount ?? 0),
  });

  return NextResponse.json({ trip, plan, currentSaved });
}

export async function POST(req: NextRequest) {
  const user = await getCurrentDbUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json();
  const action = body.action as string;

  if (action === "contribution") {
    const parsed = contributionSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
    }
    const trip = await prisma.trip.findFirst({
      where: { id: parsed.data.tripId, userId: user.id },
      include: { savingsPlan: true },
    });
    if (!trip?.savingsPlan) {
      return NextResponse.json({ error: "Create a savings plan first" }, { status: 400 });
    }
    const contribution = await prisma.savingsContribution.create({
      data: {
        savingsPlanId: trip.savingsPlan.id,
        amount: parsed.data.amount,
        note: parsed.data.note,
      },
    });
    return NextResponse.json({ contribution });
  }

  const parsed = planSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  const trip = await prisma.trip.findFirst({
    where: { id: parsed.data.tripId, userId: user.id },
    include: { budget: true },
  });
  if (!trip) return NextResponse.json({ error: "Trip not found" }, { status: 404 });

  const totalCost = Number(trip.budget?.totalTarget ?? 0);
  const planCalc = buildSavingsPlan({
    totalCost,
    currentSaved: 0,
    monthlyContribution: parsed.data.monthlyAmount,
  });

  const savingsPlan = await prisma.savingsPlan.upsert({
    where: { tripId: trip.id },
    update: { monthlyAmount: parsed.data.monthlyAmount },
    create: {
      tripId: trip.id,
      monthlyAmount: parsed.data.monthlyAmount,
      milestones: {
        create: planCalc.milestones.map((m) => ({
          label: m.label,
          targetAmount: m.targetAmount,
        })),
      },
    },
    include: { milestones: true, contributions: true },
  });

  return NextResponse.json({ savingsPlan });
}
