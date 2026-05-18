export interface BudgetBreakdown {
  flights: number;
  hotels: number;
  activities: number;
  buffer: number;
  total: number;
}

export interface TripItemCost {
  type: string;
  cost: number;
}

export function calculateBudgetFromItems(
  items: TripItemCost[],
  bufferPercent = 10
): BudgetBreakdown {
  const flights = items
    .filter((i) => i.type === "flight")
    .reduce((sum, i) => sum + i.cost, 0);
  const hotels = items
    .filter((i) => i.type === "hotel")
    .reduce((sum, i) => sum + i.cost, 0);
  const activities = items
    .filter((i) => i.type === "activity")
    .reduce((sum, i) => sum + i.cost, 0);
  const subtotal = flights + hotels + activities;
  const buffer = Math.round(subtotal * (bufferPercent / 100));
  return {
    flights: Math.round(flights),
    hotels: Math.round(hotels),
    activities: Math.round(activities),
    buffer,
    total: subtotal + buffer,
  };
}
