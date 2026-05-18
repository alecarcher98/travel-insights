import Link from "next/link";
import { requireDbUser } from "@/lib/auth";
import { getRecommendations } from "@/lib/recommendations/engine";
import { RecommendationCard } from "@/components/discover/recommendation-card";
import { Button } from "@/components/ui/button";

export default async function DiscoverPage() {
  const user = await requireDbUser();
  const completed = !!user.profile?.quizCompletedAt;

  if (!completed) {
    return (
      <div className="flex flex-col items-center rounded-2xl border border-amber-100 bg-amber-50/80 px-6 py-10 text-center">
        <p className="text-4xl">✨</p>
        <h2 className="mt-3 text-lg font-bold text-slate-900">Unlock personalised picks</h2>
        <p className="mt-2 text-sm text-slate-600">
          Complete the travel quiz so we can match holidays to your budget and style.
        </p>
        <Link href="/quiz" className="mt-6 w-full">
          <Button className="h-12 w-full">Take the quiz</Button>
        </Link>
      </div>
    );
  }

  const recommendations = await getRecommendations(user.id);

  return (
    <div className="space-y-4">
      <p className="text-sm text-slate-600">
        <strong className="text-slate-800">{user.profile?.personalityType}</strong>
        {user.profile?.budgetMax != null && (
          <> · Budget up to £{user.profile.budgetMax.toLocaleString()}</>
        )}
      </p>
      <div className="space-y-3">
        {recommendations.map((rec) => (
          <RecommendationCard key={rec.destinationId} rec={rec} />
        ))}
      </div>
    </div>
  );
}
