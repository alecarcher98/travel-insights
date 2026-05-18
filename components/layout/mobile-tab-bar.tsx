"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Compass, Globe, LayoutDashboard, Map, User } from "lucide-react";
import { cn } from "@/lib/utils";

const tabs = [
  { href: "/dashboard", label: "Home", icon: LayoutDashboard },
  { href: "/discover", label: "Discover", icon: Compass },
  { href: "/destinations", label: "Explore", icon: Globe },
  { href: "/trips", label: "Trips", icon: Map },
  { href: "/profile", label: "You", icon: User },
] as const;

export function MobileTabBar() {
  const pathname = usePathname();

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-50 border-t border-slate-200/80 bg-white/95 backdrop-blur-xl md:hidden"
      style={{ paddingBottom: "max(env(safe-area-inset-bottom, 0px), 0px)" }}
      aria-label="Main navigation"
    >
      <div className="mx-auto flex h-[var(--tab-bar-height)] max-w-lg items-stretch justify-around px-1">
        {tabs.map(({ href, label, icon: Icon }) => {
          const active =
            pathname === href ||
            (href !== "/dashboard" && pathname.startsWith(href));
          return (
            <Link
              key={href}
              href={href}
              prefetch
              className={cn(
                "relative touch-target flex flex-1 flex-col items-center justify-center gap-0.5 rounded-lg text-[10px] font-medium transition active:scale-95",
                active ? "text-teal-700" : "text-slate-500"
              )}
            >
              <Icon
                className={cn("h-6 w-6", active && "stroke-[2.5]")}
                strokeWidth={active ? 2.5 : 2}
              />
              <span>{label}</span>
              {active && (
                <span className="absolute bottom-1 h-0.5 w-8 rounded-full bg-teal-600" />
              )}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
