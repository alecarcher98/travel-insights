import { notFound } from "next/navigation";
import { requireDbUser } from "@/lib/auth";
import { prisma } from "@/lib/db/prisma";
import { BudgetView } from "@/components/budget/budget-view";

export default async function TripBudgetPage({
  params,
}: {
  params: Promise<{ tripId: string }>;
}) {
  const user = await requireDbUser();
  const { tripId } = await params;

  const trip = await prisma.trip.findFirst({
    where: { id: tripId, userId: user.id },
    include: { budget: true },
  });
  if (!trip) notFound();

  const breakdown = trip.budget?.breakdown as {
    flights?: number;
    hotels?: number;
    activities?: number;
    buffer?: number;
  } | undefined;

  return (
    <BudgetView
      tripId={trip.id}
      tripTitle={trip.title}
      budget={
        trip.budget
          ? { totalTarget: Number(trip.budget.totalTarget), breakdown: breakdown ?? {} }
          : null
      }
    />
  );
}
