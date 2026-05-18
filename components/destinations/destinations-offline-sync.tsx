"use client";

import { useEffect } from "react";
import { cacheSet } from "@/lib/offline/store";

/** Persists server-rendered destinations for offline access */
export function DestinationsOfflineSync({
  destinations,
  favoriteIds,
}: {
  destinations: unknown[];
  favoriteIds: string[];
}) {
  useEffect(() => {
    cacheSet("destinations", { destinations, favoriteIds });
  }, [destinations, favoriteIds]);

  return null;
}
