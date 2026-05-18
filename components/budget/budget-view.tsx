"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatCurrency } from "@/lib/utils";

interface BudgetViewProps {
  tripId: string;
  tripTitle: string;
  budget: {
    totalTarget: string | number;
    breakdown: {
      flights?: number;
      hotels?: number;
      activities?: number;
      buffer?: number;
      total?: number;
    };
  } | null;
}

export function BudgetView({ tripId, tripTitle, budget }: BudgetViewProps) {
  const router = useRouter();
  const breakdown = budget?.breakdown ?? {};

  const recalculate = async () => {
    await fetch("/api/budget", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ tripId }),
    });
    router.refresh();
  };

  return (
    <div className="mx-auto max-w-lg space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Budget</h1>
        <p className="text-slate-600">{tripTitle}</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Total trip cost</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-3xl font-bold text-teal-700">
            {budget ? formatCurrency(Number(budget.totalTarget)) : "—"}
          </p>
          <ul className="space-y-2 text-sm">
            {[
              ["Flights", breakdown.flights],
              ["Hotels", breakdown.hotels],
              ["Activities", breakdown.activities],
              ["Buffer (10%)", breakdown.buffer],
            ].map(([label, val]) => (
              <li key={label as string} className="flex justify-between">
                <span className="text-slate-600">{label}</span>
                <span>{val != null ? formatCurrency(val as number) : "—"}</span>
              </li>
            ))}
          </ul>
          <Button onClick={recalculate} variant="secondary" className="w-full">
            Recalculate from trip items
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
