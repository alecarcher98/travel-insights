import { notFound } from "next/navigation";
import { requireDbUser } from "@/lib/auth";
import { prisma } from "@/lib/db/prisma";
import { buildSavingsPlan } from "@/lib/savings/plan";
import { SavingsTracker } from "@/components/savings/savings-tracker";

export default async function TripSavingsPage({
  params,
}: {
  params: Promise<{ tripId: string }>;
}) {
  const user = await requireDbUser();
  const { tripId } = await params;

  const trip = await prisma.trip.findFirst({
    where: { id: tripId, userId: user.id },
    include: {
      budget: true,
      savingsPlan: {
        include: { milestones: true, contributions: true },
      },
    },
  });
  if (!trip) notFound();

  const totalCost = Number(trip.budget?.totalTarget ?? 0);
  const currentSaved = (trip.savingsPlan?.contributions ?? []).reduce(
    (sum, c) => sum + Number(c.amount),
    0
  );
  const monthlyAmount = Number(trip.savingsPlan?.monthlyAmount ?? 0);
  const plan = buildSavingsPlan({ totalCost, currentSaved, monthlyContribution: monthlyAmount });

  return (
    <SavingsTracker
      tripId={trip.id}
      tripTitle={trip.title}
      totalCost={totalCost}
      currentSaved={currentSaved}
      monthlyAmount={monthlyAmount}
      progressPercent={plan.progressPercent}
      monthsToGoal={plan.monthsToGoal}
      milestones={(trip.savingsPlan?.milestones ?? []).map((m) => ({
        label: m.label,
        targetAmount: Number(m.targetAmount),
        reachedAt: m.reachedAt?.toISOString() ?? null,
      }))}
    />
  );
}
