import { notFound } from "next/navigation";
import { requireDbUser } from "@/lib/auth";
import { prisma } from "@/lib/db/prisma";
import { TripBuilder } from "@/components/trips/trip-builder";

export default async function TripDetailPage({
  params,
}: {
  params: Promise<{ tripId: string }>;
}) {
  const user = await requireDbUser();
  const { tripId } = await params;

  const trip = await prisma.trip.findFirst({
    where: { id: tripId, userId: user.id },
    include: {
      destination: { include: { country: true } },
      items: { orderBy: { sortOrder: "asc" } },
      budget: true,
    },
  });

  if (!trip) notFound();

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">{trip.title}</h1>
        {trip.destination && (
          <p className="text-slate-600">
            {trip.destination.city}, {trip.destination.country.name}
            {trip.destination.iataCode && ` · ${trip.destination.iataCode}`}
          </p>
        )}
      </div>
      <TripBuilder trip={trip} />
    </div>
  );
}
