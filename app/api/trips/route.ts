import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getCurrentDbUser } from "@/lib/auth";
import { prisma } from "@/lib/db/prisma";

const createSchema = z.object({
  title: z.string().min(1),
  destinationId: z.string().optional(),
  startDate: z.string().optional(),
  endDate: z.string().optional(),
});

export async function GET() {
  const user = await getCurrentDbUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const trips = await prisma.trip.findMany({
    where: { userId: user.id },
    include: {
      destination: { include: { country: true } },
      items: true,
      budget: true,
      savingsPlan: true,
    },
    orderBy: { updatedAt: "desc" },
  });
  return NextResponse.json({ trips });
}

export async function POST(req: NextRequest) {
  const user = await getCurrentDbUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const parsed = createSchema.safeParse(await req.json());
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  const trip = await prisma.trip.create({
    data: {
      userId: user.id,
      title: parsed.data.title,
      destinationId: parsed.data.destinationId,
      startDate: parsed.data.startDate ? new Date(parsed.data.startDate) : undefined,
      endDate: parsed.data.endDate ? new Date(parsed.data.endDate) : undefined,
    },
    include: { destination: { include: { country: true } } },
  });
  return NextResponse.json({ trip }, { status: 201 });
}
