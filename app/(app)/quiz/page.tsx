import { requireDbUser } from "@/lib/auth";
import { QuizWizard } from "@/components/quiz/quiz-wizard";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default async function QuizPage() {
  const user = await requireDbUser();
  const completed = !!user.profile?.quizCompletedAt;

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Travel personality quiz</h1>
        <p className="mt-1 text-slate-600">
          Answer a few questions so we can tailor holiday recommendations to you.
        </p>
        {completed && user.profile?.personalityType && (
          <p className="mt-2 text-sm text-teal-700">
            Your type: <strong>{user.profile.personalityType}</strong> — retake anytime.
          </p>
        )}
      </div>

      <QuizWizard
        initial={{
          budgetMin: user.profile?.budgetMin ?? 500,
          budgetMax: user.profile?.budgetMax ?? 2000,
          tripLengthDays: user.profile?.tripLengthDays ?? 7,
          travelStyles: user.profile?.travelStyles ?? [],
          pace: user.profile?.pace ?? "moderate",
        }}
      />

      {completed && (
        <Link href="/discover">
          <Button className="w-full">See your recommendations</Button>
        </Link>
      )}
    </div>
  );
}
