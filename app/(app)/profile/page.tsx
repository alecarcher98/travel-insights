import Link from "next/link";
import { requireDbUser } from "@/lib/auth";
import { Card, CardContent } from "@/components/ui/card";
import {
  BellOff,
  ChevronRight,
  Database,
  FileText,
  Shield,
  Sparkles,
} from "lucide-react";

export default async function ProfilePage() {
  const user = await requireDbUser();

  const rows = [
    {
      href: "/quiz",
      icon: Sparkles,
      title: "Travel quiz",
      desc: user.profile?.personalityType ?? "Complete your profile",
    },
    {
      href: "/privacy",
      icon: FileText,
      title: "Privacy policy",
      desc: "How we handle your data",
    },
    {
      href: "/privacy#data",
      icon: Database,
      title: "Data usage",
      desc: "What we store and why",
    },
    {
      href: "/privacy",
      icon: Shield,
      title: "Your rights",
      desc: "Access, delete, and export",
    },
  ];

  return (
    <div className="space-y-6">
      <div className="rounded-2xl bg-gradient-to-br from-teal-600 to-teal-800 p-6 text-white shadow-lg">
        <p className="text-sm text-teal-100">Signed in as</p>
        <p className="mt-1 text-xl font-semibold">{user.displayName ?? "Traveller"}</p>
        <p className="text-sm text-teal-100">{user.email}</p>
        {user.profile?.personalityType && (
          <p className="mt-3 inline-block rounded-full bg-white/20 px-3 py-1 text-xs font-medium">
            {user.profile.personalityType}
          </p>
        )}
      </div>

      <Card className="border-teal-100 bg-teal-50/50">
        <CardContent className="flex gap-3 py-4">
          <BellOff className="h-5 w-5 shrink-0 text-teal-700" />
          <div>
            <p className="font-medium text-slate-900">No push notifications</p>
            <p className="mt-0.5 text-sm text-slate-600">
              This app does not send push alerts and will never ask for notification permission.
            </p>
          </div>
        </CardContent>
      </Card>

      <nav className="overflow-hidden rounded-2xl border border-slate-200 bg-white divide-y divide-slate-100">
        {rows.map(({ href, icon: Icon, title, desc }) => (
          <Link
            key={href}
            href={href}
            className="flex touch-target items-center gap-4 px-4 py-4 active:bg-slate-50"
          >
            <Icon className="h-5 w-5 text-teal-600" />
            <div className="flex-1 min-w-0">
              <p className="font-medium text-slate-900">{title}</p>
              <p className="text-sm text-slate-500 truncate">{desc}</p>
            </div>
            <ChevronRight className="h-5 w-5 shrink-0 text-slate-400" />
          </Link>
        ))}
      </nav>

      <p className="text-center text-xs text-slate-400 pb-4">
        Travel Insights v0.1.0 · Works offline with cached data
      </p>
    </div>
  );
}
