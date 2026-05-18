import { prisma } from "@/lib/db/prisma";
import type { BestTimeAnalysis, BestTimeMonth } from "@/lib/types";

const MONTH_NAMES = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

function compositeScore(s: {
  avgTempC: number | null;
  rainfallMm: number | null;
  crowdScore: number | null;
  priceIndex: number | null;
}) {
  const price = s.priceIndex ?? 0.5;
  const crowd = (s.crowdScore ?? 5) / 10;
  const temp = s.avgTempC ?? 20;
  const tempScore = temp >= 18 && temp <= 28 ? 1 : temp >= 12 && temp <= 32 ? 0.7 : 0.4;
  const rain = (s.rainfallMm ?? 50) / 150;
  const rainScore = 1 - Math.min(1, rain);
  return (1 - price) * 0.35 + (1 - crowd) * 0.25 + tempScore * 0.25 + rainScore * 0.15;
}

export async function getBestTimeAnalysis(
  destinationId: string
): Promise<BestTimeAnalysis | null> {
  const destination = await prisma.destination.findUnique({
    where: { id: destinationId },
    include: { country: true, seasonData: { orderBy: { month: "asc" } } },
  });
  if (!destination) return null;

  const months: BestTimeMonth[] = destination.seasonData.map((s) => ({
    month: s.month,
    monthName: MONTH_NAMES[s.month - 1],
    avgTempC: s.avgTempC,
    rainfallMm: s.rainfallMm,
    crowdScore: s.crowdScore,
    priceIndex: s.priceIndex,
    compositeScore: compositeScore(s),
    eventTags: s.eventTags,
  }));

  const sorted = [...months].sort((a, b) => b.compositeScore - a.compositeScore);
  const recommendedMonths = sorted.slice(0, 3).map((m) => m.month);

  return {
    destinationId: destination.id,
    city: destination.city,
    country: destination.country.name,
    recommendedMonths,
    months,
  };
}
