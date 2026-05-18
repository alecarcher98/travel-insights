import { NextResponse } from "next/server";
import { getCurrentDbUser } from "@/lib/auth";
import { getRecommendations } from "@/lib/recommendations/engine";

export async function GET() {
  const user = await getCurrentDbUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  if (!user.profile?.quizCompletedAt) {
    return NextResponse.json({
      recommendations: [],
      message: "Complete the travel quiz to unlock personalised recommendations.",
    });
  }

  const recommendations = await getRecommendations(user.id);
  return NextResponse.json({ recommendations });
}
