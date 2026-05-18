export const SEED_COUNTRIES = [
  { iso2: "JP", name: "Japan", region: "Asia", lat: 36.2, lng: 138.25, travelStyles: ["culture", "food", "city"] },
  { iso2: "IT", name: "Italy", region: "Europe", lat: 41.87, lng: 12.57, travelStyles: ["culture", "food", "beach"] },
  { iso2: "TH", name: "Thailand", region: "Asia", lat: 15.87, lng: 100.99, travelStyles: ["beach", "food", "adventure"] },
  { iso2: "PT", name: "Portugal", region: "Europe", lat: 39.4, lng: -8.22, travelStyles: ["beach", "culture", "food"] },
  { iso2: "ES", name: "Spain", region: "Europe", lat: 40.46, lng: -3.75, travelStyles: ["beach", "culture", "food"] },
  { iso2: "GR", name: "Greece", region: "Europe", lat: 39.07, lng: 21.82, travelStyles: ["beach", "culture", "adventure"] },
  { iso2: "MX", name: "Mexico", region: "Americas", lat: 23.63, lng: -102.55, travelStyles: ["beach", "food", "culture"] },
  { iso2: "CR", name: "Costa Rica", region: "Americas", lat: 9.75, lng: -83.75, travelStyles: ["nature", "adventure", "beach"] },
  { iso2: "IS", name: "Iceland", region: "Europe", lat: 64.96, lng: -19.02, travelStyles: ["nature", "adventure"] },
  { iso2: "MA", name: "Morocco", region: "Africa", lat: 31.79, lng: -7.09, travelStyles: ["culture", "adventure", "food"] },
  { iso2: "AU", name: "Australia", region: "Oceania", lat: -25.27, lng: 133.78, travelStyles: ["beach", "nature", "city"] },
  { iso2: "NZ", name: "New Zealand", region: "Oceania", lat: -40.9, lng: 174.89, travelStyles: ["nature", "adventure"] },
  { iso2: "FR", name: "France", region: "Europe", lat: 46.23, lng: 2.21, travelStyles: ["culture", "food", "city"] },
  { iso2: "HR", name: "Croatia", region: "Europe", lat: 45.1, lng: 15.2, travelStyles: ["beach", "culture", "adventure"] },
  { iso2: "ID", name: "Indonesia", region: "Asia", lat: -0.79, lng: 113.92, travelStyles: ["beach", "nature", "adventure"] },
  { iso2: "VN", name: "Vietnam", region: "Asia", lat: 14.06, lng: 108.28, travelStyles: ["food", "culture", "beach"] },
  { iso2: "TR", name: "Turkey", region: "Europe", lat: 38.96, lng: 35.24, travelStyles: ["culture", "beach", "food"] },
  { iso2: "ZA", name: "South Africa", region: "Africa", lat: -30.56, lng: 22.94, travelStyles: ["nature", "adventure", "city"] },
  { iso2: "US", name: "United States", region: "Americas", lat: 37.09, lng: -95.71, travelStyles: ["city", "nature", "adventure"] },
  { iso2: "GB", name: "United Kingdom", region: "Europe", lat: 55.38, lng: -3.44, travelStyles: ["culture", "city"] },
] as const;

export const SEED_DESTINATIONS: {
  countryIso2: string;
  city: string;
  slug: string;
  iataCode: string;
  description: string;
  travelStyles: string[];
  lat: number;
  lng: number;
}[] = [
  { countryIso2: "JP", city: "Tokyo", slug: "tokyo-japan", iataCode: "TYO", description: "Neon-lit districts, temples, and world-class food.", travelStyles: ["culture", "food", "city"], lat: 35.68, lng: 139.69 },
  { countryIso2: "JP", city: "Kyoto", slug: "kyoto-japan", iataCode: "UKY", description: "Ancient temples, bamboo groves, and geisha districts.", travelStyles: ["culture", "nature"], lat: 35.01, lng: 135.77 },
  { countryIso2: "IT", city: "Rome", slug: "rome-italy", iataCode: "ROM", description: "Colosseum, Vatican, and la dolce vita.", travelStyles: ["culture", "food"], lat: 41.9, lng: 12.5 },
  { countryIso2: "IT", city: "Florence", slug: "florence-italy", iataCode: "FLR", description: "Renaissance art and Tuscan cuisine.", travelStyles: ["culture", "food"], lat: 43.77, lng: 11.25 },
  { countryIso2: "TH", city: "Bangkok", slug: "bangkok-thailand", iataCode: "BKK", description: "Street food, temples, and vibrant markets.", travelStyles: ["food", "culture", "city"], lat: 13.76, lng: 100.5 },
  { countryIso2: "TH", city: "Chiang Mai", slug: "chiang-mai-thailand", iataCode: "CNX", description: "Mountain temples and jungle adventures.", travelStyles: ["culture", "adventure", "nature"], lat: 18.79, lng: 98.98 },
  { countryIso2: "PT", city: "Lisbon", slug: "lisbon-portugal", iataCode: "LIS", description: "Hillside neighbourhoods, trams, and Atlantic sunsets.", travelStyles: ["culture", "food", "city"], lat: 38.72, lng: -9.14 },
  { countryIso2: "PT", city: "Porto", slug: "porto-portugal", iataCode: "OPO", description: "Port wine cellars and riverside charm.", travelStyles: ["food", "culture"], lat: 41.16, lng: -8.63 },
  { countryIso2: "ES", city: "Barcelona", slug: "barcelona-spain", iataCode: "BCN", description: "Gaudí architecture, beaches, and tapas.", travelStyles: ["beach", "culture", "food"], lat: 41.39, lng: 2.17 },
  { countryIso2: "ES", city: "Seville", slug: "seville-spain", iataCode: "SVQ", description: "Flamenco, orange trees, and Moorish palaces.", travelStyles: ["culture", "food"], lat: 37.39, lng: -5.98 },
  { countryIso2: "GR", city: "Athens", slug: "athens-greece", iataCode: "ATH", description: "Acropolis views and Mediterranean cuisine.", travelStyles: ["culture", "food"], lat: 37.98, lng: 23.73 },
  { countryIso2: "GR", city: "Santorini", slug: "santorini-greece", iataCode: "JTR", description: "White-washed villages and caldera sunsets.", travelStyles: ["beach", "culture"], lat: 36.39, lng: 25.46 },
  { countryIso2: "MX", city: "Mexico City", slug: "mexico-city-mexico", iataCode: "MEX", description: "Museums, tacos, and vibrant neighbourhoods.", travelStyles: ["food", "culture", "city"], lat: 19.43, lng: -99.13 },
  { countryIso2: "MX", city: "Cancún", slug: "cancun-mexico", iataCode: "CUN", description: "Caribbean beaches and Mayan ruins nearby.", travelStyles: ["beach", "adventure"], lat: 21.16, lng: -86.85 },
  { countryIso2: "CR", city: "San José", slug: "san-jose-costa-rica", iataCode: "SJO", description: "Gateway to rainforests and volcanoes.", travelStyles: ["nature", "adventure"], lat: 9.93, lng: -84.08 },
  { countryIso2: "IS", city: "Reykjavik", slug: "reykjavik-iceland", iataCode: "REK", description: "Northern lights, hot springs, and dramatic landscapes.", travelStyles: ["nature", "adventure"], lat: 64.15, lng: -21.94 },
  { countryIso2: "MA", city: "Marrakech", slug: "marrakech-morocco", iataCode: "RAK", description: "Souks, riads, and Sahara gateway.", travelStyles: ["culture", "adventure", "food"], lat: 31.63, lng: -8.0 },
  { countryIso2: "AU", city: "Sydney", slug: "sydney-australia", iataCode: "SYD", description: "Harbour icons, beaches, and coastal walks.", travelStyles: ["beach", "city", "nature"], lat: -33.87, lng: 151.21 },
  { countryIso2: "NZ", city: "Queenstown", slug: "queenstown-new-zealand", iataCode: "ZQN", description: "Adventure capital with alpine lakes.", travelStyles: ["adventure", "nature"], lat: -45.03, lng: 168.66 },
  { countryIso2: "FR", city: "Paris", slug: "paris-france", iataCode: "PAR", description: "Art, cuisine, and iconic boulevards.", travelStyles: ["culture", "food", "city"], lat: 48.86, lng: 2.35 },
  { countryIso2: "HR", city: "Dubrovnik", slug: "dubrovnik-croatia", iataCode: "DBV", description: "Medieval walls and Adriatic swimming spots.", travelStyles: ["beach", "culture"], lat: 42.65, lng: 18.09 },
  { countryIso2: "ID", city: "Bali", slug: "bali-indonesia", iataCode: "DPS", description: "Rice terraces, temples, and surf beaches.", travelStyles: ["beach", "nature", "culture"], lat: -8.34, lng: 115.09 },
  { countryIso2: "VN", city: "Hanoi", slug: "hanoi-vietnam", iataCode: "HAN", description: "Old Quarter street food and lake serenity.", travelStyles: ["food", "culture"], lat: 21.03, lng: 105.85 },
  { countryIso2: "TR", city: "Istanbul", slug: "istanbul-turkey", iataCode: "IST", description: "Where Europe meets Asia — bazaars and mosques.", travelStyles: ["culture", "food", "city"], lat: 41.01, lng: 28.98 },
  { countryIso2: "ZA", city: "Cape Town", slug: "cape-town-south-africa", iataCode: "CPT", description: "Table Mountain, vineyards, and penguin beaches.", travelStyles: ["nature", "adventure", "beach"], lat: -33.92, lng: 18.42 },
  { countryIso2: "US", city: "New York", slug: "new-york-usa", iataCode: "NYC", description: "Skyscrapers, Broadway, and endless neighbourhoods.", travelStyles: ["city", "culture", "food"], lat: 40.71, lng: -74.01 },
  { countryIso2: "GB", city: "London", slug: "london-uk", iataCode: "LON", description: "Museums, theatre, and historic landmarks.", travelStyles: ["culture", "city"], lat: 51.51, lng: -0.13 },
  { countryIso2: "GB", city: "Edinburgh", slug: "edinburgh-uk", iataCode: "EDI", description: "Castle views, festivals, and whisky trails.", travelStyles: ["culture", "nature"], lat: 55.95, lng: -3.19 },
];

export function generateSeasonData(
  destinationId: string,
  lat: number,
  basePriceIndex = 0.5
) {
  const months = [];
  for (let month = 1; month <= 12; month++) {
    const seasonal = Math.sin(((month - 1) / 12) * Math.PI * 2);
    const isSummer = month >= 6 && month <= 8;
    const isWinter = month <= 2 || month === 12;
    months.push({
      destinationId,
      month,
      avgTempC: Math.round(15 + seasonal * 10 + (lat < 0 ? 5 : 0)),
      rainfallMm: Math.round(40 + Math.abs(seasonal) * 80),
      crowdScore: isSummer ? 8 : isWinter ? 4 : 6,
      priceIndex: Math.min(1, Math.max(0.2, basePriceIndex + (isSummer ? 0.25 : isWinter ? -0.15 : 0))),
      eventTags:
        month === 4
          ? ["spring_festivals"]
          : month === 12
            ? ["holiday_season"]
            : [],
    });
  }
  return months;
}
