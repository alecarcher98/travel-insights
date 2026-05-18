import Link from "next/link";
import { auth } from "@clerk/nextjs/server";
import { Compass, PiggyBank, Plane, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

export default async function MarketingPage() {
  const { userId } = await auth();

  return (
    <div className="flex min-h-[100dvh] flex-col bg-gradient-to-b from-teal-50 to-white">
      <header
        className="flex items-center justify-between px-4 py-3"
        style={{ paddingTop: "max(env(safe-area-inset-top, 0px), 12px)" }}
      >
        <div className="flex items-center gap-2 font-semibold text-teal-800">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-600 text-white">
            <Plane className="h-5 w-5" />
          </div>
          Travel Insights
        </div>
        {userId ? (
          <Link href="/dashboard">
            <Button size="sm">Open app</Button>
          </Link>
        ) : (
          <Link href="/sign-in">
            <Button size="sm" variant="ghost">
              Sign in
            </Button>
          </Link>
        )}
      </header>

      <main className="flex flex-1 flex-col px-5 pb-8 pt-4">
        <h1 className="text-3xl font-bold leading-tight tracking-tight text-slate-900">
          Plan your dream trip{" "}
          <span className="text-teal-600">and save smarter</span>
        </h1>
        <p className="mt-4 text-base leading-relaxed text-slate-600">
          Discover destinations, compare flights and hotels, and track savings — even offline.
        </p>

        <div className="mt-8 flex flex-col gap-3">
          {userId ? (
            <Link href="/dashboard">
              <Button size="lg" className="h-14 w-full text-base">
                Go to app
              </Button>
            </Link>
          ) : (
            <Link href="/sign-up">
              <Button size="lg" className="h-14 w-full text-base">
                Get started free
              </Button>
            </Link>
          )}
          <Link href={userId ? "/discover" : "/sign-in"}>
            <Button size="lg" variant="outline" className="h-14 w-full text-base">
              Explore destinations
            </Button>
          </Link>
        </div>

        <div className="mt-10 space-y-3">
          {[
            { icon: Compass, title: "Personalised picks", desc: "Matched to your budget & style" },
            { icon: Sparkles, title: "Best time to visit", desc: "Weather, crowds & prices" },
            { icon: PiggyBank, title: "Savings tracker", desc: "Milestones that motivate you" },
          ].map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="flex items-center gap-4 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-50">
                <Icon className="h-5 w-5 text-teal-600" />
              </div>
              <div>
                <p className="font-semibold text-slate-900">{title}</p>
                <p className="text-sm text-slate-500">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </main>

      <footer className="border-t border-slate-200 px-5 py-6 text-center text-xs text-slate-500">
        <Link href="/privacy" className="text-teal-700 underline">
          Privacy Policy
        </Link>
        <p className="mt-2">No push notifications · Offline-ready</p>
      </footer>
    </div>
  );
}
