import { NextRequest, NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { prisma } from "@/lib/db/prisma";

export async function GET(req: NextRequest) {
  const { userId } = await auth();
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const q = req.nextUrl.searchParams.get("q")?.toLowerCase();
  const countryId = req.nextUrl.searchParams.get("countryId");

  const destinations = await prisma.destination.findMany({
    where: {
      ...(countryId ? { countryId } : {}),
      ...(q
        ? {
            OR: [
              { city: { contains: q, mode: "insensitive" } },
              { country: { name: { contains: q, mode: "insensitive" } } },
            ],
          }
        : {}),
    },
    include: { country: true },
    orderBy: { city: "asc" },
    take: 50,
  });

  return NextResponse.json({ destinations });
}
