"use client";

import Image from "next/image";
import { Heart } from "lucide-react";
import { useOptimistic, useTransition } from "react";
import { toggleFavorite } from "@/app/(app)/destinations/actions";
import { cn } from "@/lib/utils";

interface DestinationCardProps {
  destination: {
    id: string;
    city: string;
    description: string | null;
    imageUrl: string | null;
    country: { name: string; iso2: string };
  };
  isFavorite: boolean;
}

export function DestinationCard({ destination, isFavorite }: DestinationCardProps) {
  const [pending, startTransition] = useTransition();
  const [optimisticFav, setOptimisticFav] = useOptimistic(isFavorite, (_, next: boolean) => next);

  const handleToggle = () => {
    startTransition(async () => {
      setOptimisticFav(!optimisticFav);
      try {
        await toggleFavorite(destination.id);
      } catch {
        setOptimisticFav(optimisticFav);
      }
    });
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      disabled={pending}
      className="group w-full overflow-hidden rounded-2xl border border-slate-200/90 bg-white text-left shadow-sm transition active:scale-[0.98] disabled:opacity-70"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
        {destination.imageUrl ? (
          <Image
            src={destination.imageUrl}
            alt={destination.city}
            fill
            sizes="(max-width: 768px) 50vw, 33vw"
            className="object-cover"
            loading="lazy"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-4xl">🌍</div>
        )}
        <span
          className={cn(
            "absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-white/95 shadow-md",
            optimisticFav ? "text-red-500" : "text-slate-400"
          )}
        >
          <Heart className={cn("h-5 w-5", optimisticFav && "fill-current")} />
        </span>
      </div>
      <div className="p-3.5">
        <h3 className="font-semibold text-slate-900 leading-snug">
          {destination.city}
        </h3>
        <p className="text-sm text-slate-500">{destination.country.name}</p>
        {destination.description && (
          <p className="mt-1.5 line-clamp-2 text-xs text-slate-500">
            {destination.description}
          </p>
        )}
      </div>
    </button>
  );
}
