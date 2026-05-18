import { amadeusFetch } from "./client";

export interface HotelSearchParams {
  cityCode: string;
  checkInDate: string;
  checkOutDate: string;
  adults?: number;
}

export interface HotelOfferSummary {
  id: string;
  hotelName: string;
  price: number;
  currency: string;
  checkIn: string;
  checkOut: string;
  raw: unknown;
}

export async function searchHotelOffers(
  params: HotelSearchParams
): Promise<HotelOfferSummary[]> {
  const hotelsData = await amadeusFetch<{
    data?: Array<{ hotelId: string; name?: string }>;
  }>("/v1/reference-data/locations/hotels/by-city", {
    cityCode: params.cityCode.toUpperCase(),
  });

  const hotelIds = (hotelsData.data ?? []).slice(0, 5).map((h) => h.hotelId);
  if (hotelIds.length === 0) return [];

  const offersData = await amadeusFetch<{
    data?: Array<{
      hotel: { hotelId: string; name?: string };
      offers: Array<{
        id: string;
        checkInDate: string;
        checkOutDate: string;
        price: { total: string; currency: string };
      }>;
    }>;
  }>("/v3/shopping/hotel-offers", {
    hotelIds: hotelIds.join(","),
    checkInDate: params.checkInDate,
    checkOutDate: params.checkOutDate,
    adults: params.adults ?? 1,
    currency: "GBP",
  });

  const results: HotelOfferSummary[] = [];
  for (const item of offersData.data ?? []) {
    const offer = item.offers?.[0];
    if (!offer) continue;
    results.push({
      id: offer.id,
      hotelName: item.hotel.name ?? "Hotel",
      price: parseFloat(offer.price.total),
      currency: offer.price.currency,
      checkIn: offer.checkInDate,
      checkOut: offer.checkOutDate,
      raw: item,
    });
  }
  return results;
}
