export interface SavingsMilestonePlan {
  label: string;
  targetAmount: number;
}

export interface SavingsPlanResult {
  remaining: number;
  monthsToGoal: number;
  progressPercent: number;
  milestones: SavingsMilestonePlan[];
}

export function buildSavingsPlan(params: {
  totalCost: number;
  currentSaved: number;
  monthlyContribution: number;
}): SavingsPlanResult {
  const remaining = Math.max(0, params.totalCost - params.currentSaved);
  const monthsToGoal =
    params.monthlyContribution > 0
      ? Math.ceil(remaining / params.monthlyContribution)
      : remaining > 0
        ? Infinity
        : 0;
  const progressPercent =
    params.totalCost > 0
      ? Math.min(100, Math.round((params.currentSaved / params.totalCost) * 100))
      : 0;

  const milestones: SavingsMilestonePlan[] = [
    { label: "25% funded", targetAmount: Math.round(params.totalCost * 0.25) },
    { label: "Flights funded", targetAmount: Math.round(params.totalCost * 0.4) },
    { label: "Fully funded", targetAmount: params.totalCost },
  ];

  return { remaining, monthsToGoal, progressPercent, milestones };
}
