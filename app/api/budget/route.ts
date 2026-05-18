import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getCurrentDbUser } from "@/lib/auth";
import { prisma } from "@/lib/db/prisma";
import { calculateBudgetFromItems } from "@/lib/budget/calculator";

const schema = z.object({ tripId: z.string() });

export async function POST(req: NextRequest) {
  const user = await getCurrentDbUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const parsed = schema.safeParse(await req.json());
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  const trip = await prisma.trip.findFirst({
    where: { id: parsed.data.tripId, userId: user.id },
    include: { items: true },
  });
  if (!trip) return NextResponse.json({ error: "Trip not found" }, { status: 404 });

  const breakdown = calculateBudgetFromItems(
    trip.items.map((i) => ({ type: i.type, cost: Number(i.cost) }))
  );

  const breakdownJson = breakdown as object;

  const budget = await prisma.budget.upsert({
    where: { tripId: trip.id },
    update: {
      totalTarget: breakdown.total,
      breakdown: breakdownJson,
    },
    create: {
      tripId: trip.id,
      totalTarget: breakdown.total,
      breakdown: breakdownJson,
    },
  });

  return NextResponse.json({ budget, breakdown });
}

export async function GET(req: NextRequest) {
  const user = await getCurrentDbUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const tripId = req.nextUrl.searchParams.get("tripId");
  if (!tripId) return NextResponse.json({ error: "tripId required" }, { status: 400 });

  const budget = await prisma.budget.findFirst({
    where: { tripId, trip: { userId: user.id } },
  });
  return NextResponse.json({ budget });
}
