import Link from "next/link";
import { requireDbUser } from "@/lib/auth";
import { prisma } from "@/lib/db/prisma";
import { Button } from "@/components/ui/button";
import { Compass, Globe, Map, Sparkles } from "lucide-react";

export default async function DashboardPage() {
  const user = await requireDbUser();
  const tripCount = await prisma.trip.count({ where: { userId: user.id } });
  const favCount = user.favorites.length;
  const quizDone = !!user.profile?.quizCompletedAt;

  const quickLinks = [
    { href: "/discover", label: "Discover", icon: Compass, desc: "For you", color: "bg-sky-50 text-sky-700" },
    { href: "/destinations", label: "Explore", icon: Globe, desc: `${favCount} saved`, color: "bg-teal-50 text-teal-700" },
    { href: "/trips", label: "Trips", icon: Map, desc: `${tripCount} active`, color: "bg-violet-50 text-violet-700" },
    { href: "/quiz", label: "Quiz", icon: Sparkles, desc: quizDone ? (user.profile?.personalityType ?? "Done") : "Start", color: "bg-amber-50 text-amber-700" },
  ];

  return (
    <div className="space-y-6">
      <div className="rounded-2xl bg-gradient-to-br from-teal-600 to-teal-800 p-5 text-white shadow-md">
        <p className="text-sm text-teal-100">Welcome back</p>
        <h2 className="mt-0.5 text-2xl font-bold">
          {user.displayName?.split(" ")[0] ?? "Traveller"}
        </h2>
        <p className="mt-2 text-sm text-teal-100">
          Plan smarter · Save offline · Travel further
        </p>
      </div>

      {!quizDone && (
        <Link
          href="/quiz"
          className="flex items-center justify-between rounded-2xl border border-teal-200 bg-teal-50 p-4 active:scale-[0.99]"
        >
          <div>
            <p className="font-semibold text-teal-900">Complete your travel quiz</p>
            <p className="text-sm text-teal-700">Unlock personalised picks</p>
          </div>
          <Button size="sm">Start</Button>
        </Link>
      )}

      <div className="grid grid-cols-2 gap-3">
        {quickLinks.map(({ href, label, icon: Icon, desc, color }) => (
          <Link
            key={href}
            href={href}
            className="flex flex-col rounded-2xl border border-slate-200/90 bg-white p-4 shadow-sm active:scale-[0.98]"
          >
            <span className={`mb-3 flex h-10 w-10 items-center justify-center rounded-xl ${color}`}>
              <Icon className="h-5 w-5" />
            </span>
            <span className="font-semibold text-slate-900">{label}</span>
            <span className="text-xs text-slate-500">{desc}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
