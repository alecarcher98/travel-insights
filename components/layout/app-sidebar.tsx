"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Compass,
  Globe,
  LayoutDashboard,
  Map,
  PiggyBank,
  Sparkles,
  Wallet,
} from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/discover", label: "Discover", icon: Compass },
  { href: "/destinations", label: "Destinations", icon: Globe },
  { href: "/trips", label: "Trips", icon: Map },
  { href: "/quiz", label: "Quiz", icon: Sparkles },
];

export function AppSidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden w-56 shrink-0 border-r border-slate-200 bg-white md:block">
      <nav className="flex flex-col gap-1 p-4">
        {navItems.map(({ href, label, icon: Icon }) => {
          const active = pathname === href || pathname.startsWith(`${href}/`);
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium transition-colors",
                active
                  ? "bg-teal-50 text-teal-800"
                  : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
              )}
            >
              <Icon className="h-4 w-4" />
              {label}
            </Link>
          );
        })}
        <hr className="my-2 border-t border-slate-100" />
        <Link
          href="/trips"
          className="flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50"
        >
          <Wallet className="h-4 w-4" />
          Budget
        </Link>
        <Link
          href="/trips"
          className="flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50"
        >
          <PiggyBank className="h-4 w-4" />
          Savings
        </Link>
      </nav>
    </aside>
  );
}
