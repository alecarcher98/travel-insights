import Link from "next/link";
import { ChevronLeft } from "lucide-react";

export const metadata = {
  title: "Privacy Policy",
};

export default function PrivacyPage() {
  return (
    <div className="min-h-[100dvh] bg-white">
      <header
        className="sticky top-0 z-10 flex items-center gap-2 border-b border-slate-200 bg-white px-4 py-3"
        style={{ paddingTop: "max(env(safe-area-inset-top, 0px), 12px)" }}
      >
        <Link href="/profile" className="touch-target flex items-center text-teal-700">
          <ChevronLeft className="h-6 w-6" />
        </Link>
        <h1 className="text-lg font-semibold">Privacy Policy</h1>
      </header>

      <article className="prose prose-slate mx-auto max-w-lg px-4 py-6 text-sm leading-relaxed">
        <p className="text-slate-500">Last updated: May 2026</p>

        <h2 className="mt-6 text-base font-semibold text-slate-900">1. Who we are</h2>
        <p className="mt-2 text-slate-600">
          Travel Insights (&quot;we&quot;, &quot;our&quot;, &quot;the app&quot;) helps you discover
          holiday destinations, plan trips, compare travel options, and track savings goals.
        </p>

        <h2 id="data" className="mt-6 text-base font-semibold text-slate-900">2. Data we collect</h2>
        <ul className="mt-2 list-disc space-y-2 pl-5 text-slate-600">
          <li>
            <strong>Account data</strong> — email, name, and profile photo via our authentication
            provider (Clerk) when you sign up or sign in.
          </li>
          <li>
            <strong>Travel preferences</strong> — quiz answers (budget, travel style, trip length)
            stored to personalise recommendations.
          </li>
          <li>
            <strong>Trip data</strong> — destinations you favourite, trips you create, budget
            breakdowns, savings contributions, and items you add (flights, hotels).
          </li>
          <li>
            <strong>Usage data</strong> — basic diagnostics to keep the app reliable (errors,
            performance). We do not sell your data.
          </li>
        </ul>

        <h2 className="mt-6 text-base font-semibold text-slate-900">3. How we use your data</h2>
        <ul className="mt-2 list-disc space-y-2 pl-5 text-slate-600">
          <li>Provide personalised destination recommendations</li>
          <li>Save your trips, favourites, and savings progress</li>
          <li>Search flights and hotels via Amadeus on your behalf</li>
          <li>Improve app stability and security</li>
        </ul>

        <h2 className="mt-6 text-base font-semibold text-slate-900">4. Third-party services</h2>
        <ul className="mt-2 list-disc space-y-2 pl-5 text-slate-600">
          <li>
            <strong>Clerk</strong> — authentication (
            <a href="https://clerk.com/privacy" className="text-teal-700 underline" target="_blank" rel="noopener noreferrer">
              privacy policy
            </a>
            )
          </li>
          <li>
            <strong>Amadeus</strong> — flight and hotel search (search queries only; no payment data)
          </li>
          <li>
            <strong>Hosting</strong> — Vercel/Neon for app and database hosting
          </li>
        </ul>

        <h2 className="mt-6 text-base font-semibold text-slate-900">5. Push notifications</h2>
        <p className="mt-2 text-slate-600">
          <strong>Travel Insights does not use push notifications.</strong> We will never request
          notification permission. Any future notification feature would require a separate opt-in
          and an updated policy.
        </p>

        <h2 className="mt-6 text-base font-semibold text-slate-900">6. Offline storage</h2>
        <p className="mt-2 text-slate-600">
          To work without internet, the app caches destinations, favourites, and trips on your device
          (local storage and service worker cache). This data stays on your device until you clear
          app data or uninstall.
        </p>

        <h2 className="mt-6 text-base font-semibold text-slate-900">7. Your rights</h2>
        <p className="mt-2 text-slate-600">
          You may request access, correction, or deletion of your account data by contacting us or
          deleting your account through the profile screen. EU/UK users have rights under GDPR
          including portability and objection.
        </p>

        <h2 className="mt-6 text-base font-semibold text-slate-900">8. Data retention</h2>
        <p className="mt-2 text-slate-600">
          We retain your data while your account is active. When you delete your account, we remove
          personal data from our database within 30 days, except where law requires retention.
        </p>

        <h2 className="mt-6 text-base font-semibold text-slate-900">9. Children</h2>
        <p className="mt-2 text-slate-600">
          The app is not intended for users under 16. We do not knowingly collect data from children.
        </p>

        <h2 className="mt-6 text-base font-semibold text-slate-900">10. Contact</h2>
        <p className="mt-2 text-slate-600">
          Questions: privacy@travelinsights.app (replace with your support email before App Store
          submission).
        </p>

        <p className="mt-8 pb-8">
          <Link href="/profile" className="text-teal-700 font-medium">
            ← Back to profile
          </Link>
        </p>
      </article>
    </div>
  );
}
