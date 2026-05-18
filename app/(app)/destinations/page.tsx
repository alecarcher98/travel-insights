import { requireDbUser } from "@/lib/auth";
import { prisma } from "@/lib/db/prisma";
import { DestinationCard } from "@/components/destinations/destination-card";
import { DestinationSearch } from "@/components/destinations/destination-search";
import { DestinationsOfflineSync } from "@/components/destinations/destinations-offline-sync";

export default async function DestinationsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const user = await requireDbUser();
  const { q } = await searchParams;

  const destinations = await prisma.destination.findMany({
    where: q
      ? {
          OR: [
            { city: { contains: q, mode: "insensitive" } },
            { country: { name: { contains: q, mode: "insensitive" } } },
          ],
        }
      : undefined,
    include: { country: true },
    orderBy: { city: "asc" },
    take: 48,
  });

  const favoriteIds = new Set(user.favorites.map((f) => f.destinationId));

  return (
    <div className="space-y-4">
      <DestinationsOfflineSync
        destinations={destinations}
        favoriteIds={[...favoriteIds]}
      />
      <p className="text-sm text-slate-600 md:hidden">
        Tap ♥ to save favourites — works offline too.
      </p>

      <DestinationSearch defaultValue={q} />

      {user.favorites.length > 0 && (
        <div className="rounded-2xl border border-teal-100 bg-teal-50/80 p-4">
          <p className="text-sm font-medium text-teal-800">
            Your favourites ({user.favorites.length})
          </p>
          <p className="mt-1 text-sm text-teal-700 line-clamp-2">
            {user.favorites
              .map((f) => `${f.destination.city}, ${f.destination.country.name}`)
              .join(" · ")}
          </p>
        </div>
      )}

      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
        {destinations.map((dest) => (
          <DestinationCard
            key={dest.id}
            destination={dest}
            isFavorite={favoriteIds.has(dest.id)}
          />
        ))}
      </div>
    </div>
  );
}
