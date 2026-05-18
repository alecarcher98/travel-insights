import { prisma } from "@/lib/db/prisma";
import type { RecommendationResult, TravelStyle } from "@/lib/types";

const MONTH_NAMES = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

function styleOverlap(a: string[], b: string[]) {
  if (!a.length || !b.length) return 0.5;
  const overlap = a.filter((s) => b.includes(s)).length;
  return overlap / Math.max(a.length, b.length);
}

function budgetFit(estimated: number, min?: number | null, max?: number | null) {
  if (!max) return 0.7;
  if (estimated <= max) {
    const headroom = max - estimated;
    return Math.min(1, 0.7 + (headroom / max) * 0.3);
  }
  const over = estimated - max;
  return Math.max(0, 1 - over / max);
}

function bestMonthScore(seasonData: { month: number; priceIndex: number | null; crowdScore: number | null; avgTempC: number | null }[]): { score: number; bestMonths: number[] } {
  if (!seasonData.length) return { score: 0.5, bestMonths: [5, 6, 9] };
  const scored = seasonData.map((s) => {
    const price = s.priceIndex ?? 0.5;
    const crowd = (s.crowdScore ?? 5) / 10;
    const temp = s.avgTempC ?? 20;
    const tempScore = temp >= 18 && temp <= 28 ? 1 : temp >= 12 && temp <= 32 ? 0.7 : 0.4;
    return { month: s.month, score: (1 - price) * 0.4 + (1 - crowd) * 0.3 + tempScore * 0.3 };
  });
  scored.sort((a, b) => b.score - a.score);
  return { score: scored[0]?.score ?? 0.5, bestMonths: scored.slice(0, 3).map((s) => s.month) };
}

function estimateTripCost(
  seasonData: { priceIndex: number | null }[],
  tripDays: number,
  budgetMax?: number | null
) {
  const avgPrice =
    seasonData.reduce((sum, s) => sum + (s.priceIndex ?? 0.5), 0) /
    Math.max(seasonData.length, 1);
  const daily = 80 + avgPrice * 120;
  const base = daily * tripDays + 200;
  if (budgetMax && base > budgetMax * 1.2) return Math.round(budgetMax * 0.95);
  return Math.round(base);
}

export function derivePersonalityType(styles: string[], pace?: string | null) {
  if (styles.includes("adventure") && pace === "packed") return "ThrillSeeker";
  if (styles.includes("beach") && pace === "relaxed") return "SunsetChaser";
  if (styles.includes("culture") && styles.includes("food")) return "CultureEpicure";
  if (styles.includes("nature")) return "WildExplorer";
  return "BalancedExplorer";
}

export async function getRecommendations(userId: string): Promise<RecommendationResult[]> {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    include: {
      profile: true,
      favorites: { include: { destination: { include: { country: true } } } },
    },
  });

  if (!user) return [];

  const destinations = await prisma.destination.findMany({
    include: { country: true, seasonData: true },
  });

  const favoriteCountryIds = new Set(
    user.favorites.map((f) => f.destination.countryId)
  );
  const profile = user.profile;
  const tripDays = profile?.tripLengthDays ?? 7;
  const styles = (profile?.travelStyles ?? []) as TravelStyle[];

  const results: RecommendationResult[] = destinations.map((dest) => {
    const { score: monthScore, bestMonths } = bestMonthScore(dest.seasonData);
    const estimatedCost = estimateTripCost(
      dest.seasonData,
      tripDays,
      profile?.budgetMax
    );
    const styleScore = styleOverlap(styles, dest.travelStyles);
    const budgetScore = budgetFit(
      estimatedCost,
      profile?.budgetMin,
      profile?.budgetMax
    );
    const favBoost = favoriteCountryIds.has(dest.countryId) ? 1 : 0;
    const weatherScore = monthScore;

    const score =
      0.3 * budgetScore +
      0.25 * styleScore +
      0.2 * monthScore +
      0.15 * weatherScore +
      0.1 * favBoost;

    const reasons: string[] = [];
    if (budgetScore > 0.8) reasons.push("Fits your budget well");
    if (styleScore > 0.6) reasons.push("Matches your travel style");
    if (favBoost) reasons.push("In a country you favourited");
    if (monthScore > 0.7)
      reasons.push(`Great in ${bestMonths.map((m) => MONTH_NAMES[m - 1]).join(", ")}`);
    if (reasons.length === 0) reasons.push("Popular destination worth exploring");

    return {
      destinationId: dest.id,
      slug: dest.slug,
      city: dest.city,
      country: dest.country.name,
      countryIso2: dest.country.iso2,
      imageUrl: dest.imageUrl ?? dest.country.imageUrl,
      score: Math.round(score * 100),
      estimatedCost,
      bestMonths,
      reasons,
    };
  });

  return results.sort((a, b) => b.score - a.score).slice(0, 10);
}
