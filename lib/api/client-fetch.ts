"use client";

import { cacheGet, cacheSet, type CacheKey } from "@/lib/offline/store";

export class OfflineError extends Error {
  constructor(message = "You are offline") {
    super(message);
    this.name = "OfflineError";
  }
}

export async function fetchWithCache<T>(
  url: string,
  cacheKey: CacheKey,
  options?: RequestInit & { maxAgeMs?: number }
): Promise<T> {
  const maxAge = options?.maxAgeMs ?? 1000 * 60 * 60 * 24; // 24h default

  const tryNetwork = async (): Promise<T> => {
    const res = await fetch(url, {
      ...options,
      headers: { ...options?.headers, Accept: "application/json" },
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(
        (err as { error?: string }).error ?? `Request failed (${res.status})`
      );
    }
    const data = (await res.json()) as T;
    cacheSet(cacheKey, data);
    return data;
  };

  if (typeof navigator !== "undefined" && !navigator.onLine) {
    const cached = cacheGet<T>(cacheKey);
    if (cached) return cached;
    throw new OfflineError();
  }

  try {
    return await tryNetwork();
  } catch (e) {
    const cached = cacheGet<T>(cacheKey);
    if (cached) return cached;
    throw e;
  }
}

/** Persist GET response when online; always try cache on failure */
export async function fetchJson<T>(url: string, cacheKey?: CacheKey): Promise<T> {
  if (cacheKey) return fetchWithCache<T>(url, cacheKey);
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Request failed (${res.status})`);
  return res.json() as Promise<T>;
}
