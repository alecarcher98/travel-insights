"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { UserButton } from "@clerk/nextjs";
import { ChevronLeft, Plane } from "lucide-react";

const TITLES: Record<string, string> = {
  "/dashboard": "Home",
  "/discover": "Discover",
  "/destinations": "Explore",
  "/trips": "Trips",
  "/quiz": "Travel quiz",
  "/profile": "You",
};

function getTitle(pathname: string): string {
  if (pathname.startsWith("/trips/") && pathname.includes("/budget")) return "Budget";
  if (pathname.startsWith("/trips/") && pathname.includes("/savings")) return "Savings";
  if (pathname.startsWith("/trips/")) return "Trip";
  return TITLES[pathname] ?? "Travel Insights";
}

function canGoBack(pathname: string) {
  return (
    pathname.startsWith("/trips/") ||
    pathname === "/quiz" ||
    pathname.startsWith("/privacy")
  );
}

export function AppHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const title = getTitle(pathname);
  const showBack = canGoBack(pathname);

  return (
    <header
      className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-xl"
      style={{ paddingTop: "env(safe-area-inset-top, 0px)" }}
    >
      <div className="flex h-[var(--header-height)] items-center gap-2 px-3">
        {showBack ? (
          <button
            type="button"
            onClick={() => router.back()}
            className="touch-target -ml-1 flex items-center justify-center rounded-full text-teal-700 active:bg-teal-50"
            aria-label="Go back"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
        ) : (
          <Link
            href="/dashboard"
            className="touch-target flex items-center justify-center text-teal-700"
            aria-label="Home"
          >
            <Plane className="h-5 w-5" />
          </Link>
        )}
        <h1 className="flex-1 truncate text-center text-base font-semibold text-slate-900">
          {title}
        </h1>
        <div className="touch-target flex w-10 items-center justify-center">
          <UserButton />
        </div>
      </div>
    </header>
  );
}
