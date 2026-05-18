"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { formatCurrency } from "@/lib/utils";

interface SavingsTrackerProps {
  tripId: string;
  tripTitle: string;
  totalCost: number;
  currentSaved: number;
  monthlyAmount: number;
  progressPercent: number;
  monthsToGoal: number;
  milestones: { label: string; targetAmount: number; reachedAt: string | null }[];
}

export function SavingsTracker({
  tripId,
  tripTitle,
  totalCost,
  currentSaved,
  monthlyAmount,
  progressPercent,
  monthsToGoal,
  milestones,
}: SavingsTrackerProps) {
  const router = useRouter();
  const [monthly, setMonthly] = useState(monthlyAmount || 150);
  const [contribution, setContribution] = useState("");
  const [loading, setLoading] = useState(false);

  const createPlan = async () => {
    setLoading(true);
    await fetch("/api/savings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ tripId, monthlyAmount: monthly }),
    });
    setLoading(false);
    router.refresh();
  };

  const addContribution = async () => {
    const amount = parseFloat(contribution);
    if (!amount) return;
    setLoading(true);
    await fetch("/api/savings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "contribution", tripId, amount }),
    });
    setContribution("");
    setLoading(false);
    router.refresh();
  };

  return (
    <div className="mx-auto max-w-lg space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Savings tracker</h1>
        <p className="text-slate-600">{tripTitle}</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Progress</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex justify-between text-sm">
            <span>{formatCurrency(currentSaved)} saved</span>
            <span>Goal {formatCurrency(totalCost)}</span>
          </div>
          <Progress value={progressPercent} />
          <p className="text-sm text-slate-600">
            {monthsToGoal === Infinity
              ? "Set a monthly amount to see timeline"
              : `~${monthsToGoal} month${monthsToGoal !== 1 ? "s" : ""} to goal at ${formatCurrency(monthly)}/mo`}
          </p>
        </CardContent>
      </Card>

      {!monthlyAmount && (
        <Card>
          <CardContent className="space-y-3 pt-6">
            <label className="text-sm">
              Monthly savings (GBP)
              <Input
                type="number"
                value={monthly}
                onChange={(e) => setMonthly(Number(e.target.value))}
                className="mt-1"
              />
            </label>
            <Button onClick={createPlan} disabled={loading} className="w-full">
              Create savings plan
            </Button>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Add contribution</CardTitle>
        </CardHeader>
        <CardContent className="flex gap-2">
          <Input
            type="number"
            placeholder="Amount"
            value={contribution}
            onChange={(e) => setContribution(e.target.value)}
          />
          <Button onClick={addContribution} disabled={loading || !monthlyAmount}>
            Add
          </Button>
        </CardContent>
      </Card>

      {milestones.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Milestones</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {milestones.map((m) => {
                const reached = currentSaved >= m.targetAmount;
                return (
                  <li
                    key={m.label}
                    className={`flex justify-between text-sm ${reached ? "text-teal-700" : "text-slate-600"}`}
                  >
                    <span>
                      {reached ? "✓ " : ""}
                      {m.label}
                    </span>
                    <span>{formatCurrency(m.targetAmount)}</span>
                  </li>
                );
              })}
            </ul>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
