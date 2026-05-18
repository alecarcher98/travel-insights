import { amadeusFetch } from "./client";

export interface FlightSearchParams {
  origin: string;
  destination: string;
  departureDate: string;
  returnDate?: string;
  adults?: number;
}

export interface FlightOfferSummary {
  id: string;
  price: number;
  currency: string;
  airline: string;
  departureAt: string;
  arrivalAt: string;
  duration: string;
  stops: number;
  raw: unknown;
}

export async function searchFlightOffers(
  params: FlightSearchParams
): Promise<FlightOfferSummary[]> {
  const query: Record<string, string | number | undefined> = {
    originLocationCode: params.origin.toUpperCase(),
    destinationLocationCode: params.destination.toUpperCase(),
    departureDate: params.departureDate,
    adults: params.adults ?? 1,
    max: 10,
    currencyCode: "GBP",
  };
  if (params.returnDate) {
    query.returnDate = params.returnDate;
  }

  const data = await amadeusFetch<{
    data?: Array<{
      id: string;
      price: { total: string; currency: string };
      itineraries: Array<{
        duration: string;
        segments: Array<{
          departure: { at: string; iataCode: string };
          arrival: { at: string; iataCode: string };
          carrierCode: string;
          numberOfStops: number;
        }>;
      }>;
    }>;
  }>("/v2/shopping/flight-offers", query);

  return (data.data ?? []).map((offer) => {
    const outbound = offer.itineraries[0];
    const firstSeg = outbound?.segments[0];
    const lastSeg = outbound?.segments[outbound.segments.length - 1];
    const stops = outbound?.segments.reduce((s, seg) => s + seg.numberOfStops, 0) ?? 0;
    return {
      id: offer.id,
      price: parseFloat(offer.price.total),
      currency: offer.price.currency,
      airline: firstSeg?.carrierCode ?? "—",
      departureAt: firstSeg?.departure.at ?? "",
      arrivalAt: lastSeg?.arrival.at ?? "",
      duration: outbound?.duration ?? "",
      stops,
      raw: offer,
    };
  });
}
