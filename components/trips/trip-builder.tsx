"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatCurrency } from "@/lib/utils";

interface TripItem {
  id: string;
  type: string;
  label: string | null;
  cost: string | number | { toString(): string };
  currency: string;
}

interface TripBuilderProps {
  trip: {
    id: string;
    title: string;
    destination: {
      city: string;
      iataCode: string | null;
      country: { name: string };
    } | null;
    items: TripItem[];
    budget: { totalTarget: string | number | { toString(): string }; breakdown: unknown } | null;
  };
}

export function TripBuilder({ trip }: TripBuilderProps) {
  const router = useRouter();
  const dest = trip.destination;
  const iata = dest?.iataCode ?? "LON";

  const [flightOrigin, setFlightOrigin] = useState("LON");
  const [flightDate, setFlightDate] = useState("");
  const [hotelCheckIn, setHotelCheckIn] = useState("");
  const [hotelCheckOut, setHotelCheckOut] = useState("");
  const [loading, setLoading] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const addItem = async (body: Record<string, unknown>) => {
    const res = await fetch(`/api/trips/${trip.id}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    if (!res.ok) throw new Error("Failed to add item");
    router.refresh();
  };

  const searchFlights = async () => {
    if (!flightDate) return;
    setLoading("flights");
    setError(null);
    try {
      const params = new URLSearchParams({
        origin: flightOrigin,
        destination: iata.slice(0, 3),
        departureDate: flightDate,
        adults: "1",
      });
      const res = await fetch(`/api/flights/search?${params}`);
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Search failed");
      const offer = data.offers?.[0];
      if (!offer) throw new Error("No flights found");
      await addItem({
        type: "flight",
        label: `${flightOrigin} → ${iata} (${offer.airline})`,
        cost: offer.price,
        currency: offer.currency,
        externalId: offer.id,
        payload: offer,
      });
    } catch (e) {
      const msg = e instanceof Error ? e.message : "Flight search failed";
      setError(
        msg.includes("offline") || msg.includes("Offline")
          ? "You're offline — connect to search live flights. Saved trips still work."
          : msg
      );
    } finally {
      setLoading(null);
    }
  };

  const searchHotels = async () => {
    if (!hotelCheckIn || !hotelCheckOut) return;
    setLoading("hotels");
    setError(null);
    try {
      const params = new URLSearchParams({
        cityCode: iata.slice(0, 3),
        checkInDate: hotelCheckIn,
        checkOutDate: hotelCheckOut,
        adults: "1",
      });
      const res = await fetch(`/api/hotels/search?${params}`);
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Search failed");
      const offer = data.offers?.[0];
      if (!offer) throw new Error("No hotels found");
      await addItem({
        type: "hotel",
        label: offer.hotelName,
        cost: offer.price,
        currency: offer.currency,
        externalId: offer.id,
        payload: offer,
      });
    } catch (e) {
      const msg = e instanceof Error ? e.message : "Hotel search failed";
      setError(
        msg.includes("offline") || msg.includes("Offline")
          ? "You're offline — connect to search hotels. Saved trips still work."
          : msg
      );
    } finally {
      setLoading(null);
    }
  };

  const recalculateBudget = async () => {
    setLoading("budget");
    await fetch("/api/budget", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ tripId: trip.id }),
    });
    setLoading(null);
    router.refresh();
  };

  const itemsByType = {
    flight: trip.items.filter((i) => i.type === "flight"),
    hotel: trip.items.filter((i) => i.type === "hotel"),
    activity: trip.items.filter((i) => i.type === "activity"),
  };

  return (
    <div className="space-y-6">
      {error && (
        <p className="rounded-lg bg-red-50 px-4 py-2 text-sm text-red-700">{error}</p>
      )}

      <div className="grid gap-4 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Flights</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Input placeholder="Origin (IATA)" value={flightOrigin} onChange={(e) => setFlightOrigin(e.target.value.toUpperCase())} />
            <Input type="date" value={flightDate} onChange={(e) => setFlightDate(e.target.value)} />
            <Button onClick={searchFlights} disabled={loading === "flights"} className="w-full">
              {loading === "flights" ? "Searching..." : "Search & add cheapest"}
            </Button>
            <ul className="space-y-1 text-sm">
              {itemsByType.flight.map((i) => (
                <li key={i.id}>{i.label} — {formatCurrency(Number(i.cost), i.currency)}</li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Hotels</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Input type="date" value={hotelCheckIn} onChange={(e) => setHotelCheckIn(e.target.value)} />
            <Input type="date" value={hotelCheckOut} onChange={(e) => setHotelCheckOut(e.target.value)} />
            <Button onClick={searchHotels} disabled={loading === "hotels"} className="w-full">
              {loading === "hotels" ? "Searching..." : "Search & add hotel"}
            </Button>
            <ul className="space-y-1 text-sm">
              {itemsByType.hotel.map((i) => (
                <li key={i.id}>{i.label} — {formatCurrency(Number(i.cost), i.currency)}</li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Summary</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <p className="text-2xl font-bold text-teal-700">
              {trip.budget
                ? formatCurrency(Number(trip.budget.totalTarget))
                : "—"}
            </p>
            <Button onClick={recalculateBudget} disabled={!!loading} variant="secondary" className="w-full">
              Recalculate budget
            </Button>
            <LinkButtons tripId={trip.id} />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function LinkButtons({ tripId }: { tripId: string }) {
  const router = useRouter();
  return (
    <div className="flex flex-col gap-2">
      <Button variant="outline" onClick={() => router.push(`/trips/${tripId}/budget`)}>
        View budget
      </Button>
      <Button variant="outline" onClick={() => router.push(`/trips/${tripId}/savings`)}>
        Savings tracker
      </Button>
    </div>
  );
}
