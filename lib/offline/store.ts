const PREFIX = "travel-insights:";

export type CacheKey =
  | "destinations"
  | "favorites"
  | "trips"
  | "recommendations"
  | "profile"
  | "dashboard-summary";

export function cacheGet<T>(key: CacheKey): T | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(PREFIX + key);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { data: T; at: number };
    return parsed.data;
  } catch {
    return null;
  }
}

export function cacheSet<T>(key: CacheKey, data: T): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(
      PREFIX + key,
      JSON.stringify({ data, at: Date.now() })
    );
  } catch {
    /* quota exceeded — ignore */
  }
}

export function cacheAge(key: CacheKey): number | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(PREFIX + key);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { at: number };
    return Date.now() - parsed.at;
  } catch {
    return null;
  }
}
