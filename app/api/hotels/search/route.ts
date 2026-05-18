import { NextRequest, NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { z } from "zod";
import { searchHotelOffers } from "@/lib/amadeus/hotels";

const querySchema = z.object({
  cityCode: z.string().min(3).max(3),
  checkInDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  checkOutDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  adults: z.coerce.number().min(1).max(9).default(1),
});

export async function GET(req: NextRequest) {
  const { userId } = await auth();
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const parsed = querySchema.safeParse(Object.fromEntries(req.nextUrl.searchParams));
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  try {
    const offers = await searchHotelOffers(parsed.data);
    return NextResponse.json({ offers });
  } catch (e) {
    const message = e instanceof Error ? e.message : "Hotel search failed";
    return NextResponse.json({ error: message, retryable: true }, { status: 502 });
  }
}
