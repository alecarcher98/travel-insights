export type TravelStyle = "beach" | "culture" | "adventure" | "food" | "nature" | "city";

export const TRAVEL_STYLES: { id: TravelStyle; label: string; emoji: string }[] = [
  { id: "beach", label: "Relaxing beach", emoji: "🏖️" },
  { id: "culture", label: "City culture", emoji: "🏛️" },
  { id: "adventure", label: "Adventure outdoors", emoji: "⛰️" },
  { id: "food", label: "Food & nightlife", emoji: "🍜" },
  { id: "nature", label: "Nature & wildlife", emoji: "🌿" },
  { id: "city", label: "Urban exploration", emoji: "🌆" },
];

export const PACE_OPTIONS = [
  { id: "relaxed", label: "Relaxed — plenty of downtime" },
  { id: "moderate", label: "Moderate — mix of activity and rest" },
  { id: "packed", label: "Packed — see as much as possible" },
] as const;

export interface RecommendationResult {
  destinationId: string;
  slug: string;
  city: string;
  country: string;
  countryIso2: string;
  imageUrl: string | null;
  score: number;
  estimatedCost: number;
  bestMonths: number[];
  reasons: string[];
}

export interface BestTimeMonth {
  month: number;
  monthName: string;
  avgTempC: number | null;
  rainfallMm: number | null;
  crowdScore: number | null;
  priceIndex: number | null;
  compositeScore: number;
  eventTags: string[];
}

export interface BestTimeAnalysis {
  destinationId: string;
  city: string;
  country: string;
  recommendedMonths: number[];
  months: BestTimeMonth[];
}
