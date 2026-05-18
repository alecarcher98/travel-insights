/** AI prompt templates — used by Phase 2 AI routes */

export const ITINERARY_PROMPT = (destination: string, days: number, budget: number) =>
  `Create a ${days}-day itinerary for ${destination} with a total budget of £${budget}. Include free and low-cost activities.`;

export const ACTIVITIES_PROMPT = (destination: string, freeFirst: boolean) =>
  `Suggest ${freeFirst ? "free and low-cost" : "varied"} activities in ${destination}.`;

export const PACKING_PROMPT = (destination: string, days: number) =>
  `Create a packing list for a ${days}-day trip to ${destination}.`;
