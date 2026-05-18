import { NextRequest, NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { getBestTimeAnalysis } from "@/lib/climate/best-time";

export async function GET(req: NextRequest) {
  const { userId } = await auth();
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const destinationId = req.nextUrl.searchParams.get("destinationId");
  if (!destinationId) {
    return NextResponse.json({ error: "destinationId required" }, { status: 400 });
  }

  const analysis = await getBestTimeAnalysis(destinationId);
  if (!analysis) {
    return NextResponse.json({ error: "Destination not found" }, { status: 404 });
  }

  return NextResponse.json(analysis);
}
