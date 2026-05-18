import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getCurrentDbUser } from "@/lib/auth";
import { prisma } from "@/lib/db/prisma";

const bodySchema = z.object({ destinationId: z.string() });

export async function POST(req: NextRequest) {
  const user = await getCurrentDbUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const parsed = bodySchema.safeParse(await req.json());
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  const { destinationId } = parsed.data;
  const existing = await prisma.favoriteDestination.findUnique({
    where: { userId_destinationId: { userId: user.id, destinationId } },
  });

  if (existing) {
    await prisma.favoriteDestination.delete({
      where: { userId_destinationId: { userId: user.id, destinationId } },
    });
    return NextResponse.json({ favorited: false });
  }

  await prisma.favoriteDestination.create({
    data: { userId: user.id, destinationId },
  });
  return NextResponse.json({ favorited: true });
}

export async function GET() {
  const user = await getCurrentDbUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const favorites = await prisma.favoriteDestination.findMany({
    where: { userId: user.id },
    include: { destination: { include: { country: true } } },
  });
  return NextResponse.json({ favorites });
}
