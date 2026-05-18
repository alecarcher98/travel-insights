import Link from "next/link";
import { requireDbUser } from "@/lib/auth";
import { prisma } from "@/lib/db/prisma";
import { CreateTripForm } from "@/components/trips/create-trip-form";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatCurrency } from "@/lib/utils";

export default async function TripsPage({
  searchParams,
}: {
  searchParams: Promise<{ create?: string; title?: string }>;
}) {
  const user = await requireDbUser();
  const params = await searchParams;

  const [trips, destinations] = await Promise.all([
    prisma.trip.findMany({
      where: { userId: user.id },
      include: {
        destination: { include: { country: true } },
        budget: true,
      },
      orderBy: { updatedAt: "desc" },
    }),
    prisma.destination.findMany({
      include: { country: true },
      orderBy: { city: "asc" },
    }),
  ]);

  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Your trips</h1>
        <p className="mt-1 text-slate-600">
          Build itineraries with flights, hotels, budget, and savings plans.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Create a new trip</CardTitle>
        </CardHeader>
        <CardContent>
          <CreateTripForm
            destinations={destinations}
            defaultDestinationId={params.create}
            defaultTitle={params.title ? decodeURIComponent(params.title) : undefined}
          />
        </CardContent>
      </Card>

      <div className="space-y-3">
        {trips.length === 0 ? (
          <p className="text-sm text-slate-500">No trips yet — create one above.</p>
        ) : (
          trips.map((trip) => (
            <Link key={trip.id} href={`/trips/${trip.id}`}>
              <Card className="transition hover:border-teal-300">
                <CardContent className="flex items-center justify-between py-4">
                  <div>
                    <p className="font-semibold">{trip.title}</p>
                    <p className="text-sm text-slate-500">
                      {trip.destination
                        ? `${trip.destination.city}, ${trip.destination.country.name}`
                        : "No destination"}
                    </p>
                  </div>
                  {trip.budget && (
                    <p className="font-medium text-teal-700">
                      {formatCurrency(Number(trip.budget.totalTarget))}
                    </p>
                  )}
                </CardContent>
              </Card>
            </Link>
          ))
        )}
      </div>
    </div>
  );
}
