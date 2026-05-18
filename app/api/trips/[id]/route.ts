import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getCurrentDbUser } from "@/lib/auth";
import { prisma } from "@/lib/db/prisma";

const itemSchema = z.object({
  type: z.enum(["flight", "hotel", "activity"]),
  label: z.string().optional(),
  cost: z.number(),
  currency: z.string().default("GBP"),
  payload: z.record(z.string(), z.unknown()).default({}),
  externalId: z.string().optional(),
});

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const user = await getCurrentDbUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params;
  const trip = await prisma.trip.findFirst({
    where: { id, userId: user.id },
    include: {
      destination: { include: { country: true } },
      items: { orderBy: { sortOrder: "asc" } },
      budget: true,
      savingsPlan: {
        include: { milestones: true, contributions: true },
      },
    },
  });
  if (!trip) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ trip });
}

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const user = await getCurrentDbUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params;
  const trip = await prisma.trip.findFirst({ where: { id, userId: user.id } });
  if (!trip) return NextResponse.json({ error: "Not found" }, { status: 404 });

  const parsed = itemSchema.safeParse(await req.json());
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  const count = await prisma.tripItem.count({ where: { tripId: id } });
  const item = await prisma.tripItem.create({
    data: {
      tripId: id,
      type: parsed.data.type,
      label: parsed.data.label,
      cost: parsed.data.cost,
      currency: parsed.data.currency,
      payload: parsed.data.payload as object,
      externalId: parsed.data.externalId,
      provider: "amadeus",
      sortOrder: count,
    },
  });
  return NextResponse.json({ item }, { status: 201 });
}

export async function DELETE(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const user = await getCurrentDbUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params;
  await prisma.trip.deleteMany({ where: { id, userId: user.id } });
  return NextResponse.json({ ok: true });
}
