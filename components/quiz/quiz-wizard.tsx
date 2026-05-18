"use client";

import { useState } from "react";
import { saveQuizProfile } from "@/app/(app)/quiz/actions";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { PACE_OPTIONS, TRAVEL_STYLES } from "@/lib/types";
import { cn } from "@/lib/utils";

interface QuizWizardProps {
  initial: {
    budgetMin: number;
    budgetMax: number;
    tripLengthDays: number;
    travelStyles: string[];
    pace: string;
  };
}

export function QuizWizard({ initial }: QuizWizardProps) {
  const [step, setStep] = useState(0);
  const [budgetMin, setBudgetMin] = useState(initial.budgetMin);
  const [budgetMax, setBudgetMax] = useState(initial.budgetMax);
  const [tripLengthDays, setTripLengthDays] = useState(initial.tripLengthDays);
  const [travelStyles, setTravelStyles] = useState<string[]>(initial.travelStyles);
  const [pace, setPace] = useState(initial.pace);
  const [saving, setSaving] = useState(false);
  const [done, setDone] = useState(false);

  const toggleStyle = (id: string) => {
    setTravelStyles((prev) =>
      prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]
    );
  };

  const submit = async () => {
    setSaving(true);
    await saveQuizProfile({
      budgetMin,
      budgetMax,
      tripLengthDays,
      travelStyles,
      pace,
    });
    setSaving(false);
    setDone(true);
  };

  const steps = [
    <div key="budget" className="space-y-4">
      <p className="text-sm text-slate-600">What is your total trip budget range (GBP)?</p>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="text-sm">
          Minimum
          <Input
            type="number"
            value={budgetMin}
            onChange={(e) => setBudgetMin(Number(e.target.value))}
            className="mt-1"
          />
        </label>
        <label className="text-sm">
          Maximum
          <Input
            type="number"
            value={budgetMax}
            onChange={(e) => setBudgetMax(Number(e.target.value))}
            className="mt-1"
          />
        </label>
      </div>
    </div>,
    <div key="length" className="space-y-4">
      <p className="text-sm text-slate-600">How long is your typical trip?</p>
      <Input
        type="number"
        min={1}
        max={30}
        value={tripLengthDays}
        onChange={(e) => setTripLengthDays(Number(e.target.value))}
      />
      <p className="text-sm text-slate-500">{tripLengthDays} nights</p>
    </div>,
    <div key="styles" className="space-y-4">
      <p className="text-sm text-slate-600">Pick your travel styles (choose any)</p>
      <div className="grid gap-2 sm:grid-cols-2">
        {TRAVEL_STYLES.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => toggleStyle(s.id)}
            className={cn(
              "rounded-xl border p-3 text-left text-sm transition",
              travelStyles.includes(s.id)
                ? "border-teal-500 bg-teal-50 text-teal-900"
                : "border-slate-200 hover:border-slate-300"
            )}
          >
            <span className="mr-2">{s.emoji}</span>
            {s.label}
          </button>
        ))}
      </div>
    </div>,
    <div key="pace" className="space-y-4">
      <p className="text-sm text-slate-600">What pace do you prefer?</p>
      <div className="space-y-2">
        {PACE_OPTIONS.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => setPace(p.id)}
            className={cn(
              "w-full rounded-xl border p-3 text-left text-sm transition",
              pace === p.id
                ? "border-teal-500 bg-teal-50"
                : "border-slate-200 hover:border-slate-300"
            )}
          >
            {p.label}
          </button>
        ))}
      </div>
    </div>,
  ];

  if (done) {
    return (
      <Card>
        <CardContent className="py-8 text-center">
          <p className="text-lg font-semibold text-teal-700">Profile saved!</p>
          <p className="mt-2 text-sm text-slate-600">
            Head to Discover to see your personalised recommendations.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardContent className="space-y-6 pt-6">
        <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
          Step {step + 1} of {steps.length}
        </p>
        {steps[step]}
        <div className="flex justify-between gap-2">
          <Button
            variant="outline"
            disabled={step === 0}
            onClick={() => setStep((s) => s - 1)}
          >
            Back
          </Button>
          {step < steps.length - 1 ? (
            <Button onClick={() => setStep((s) => s + 1)}>Next</Button>
          ) : (
            <Button onClick={submit} disabled={saving || travelStyles.length === 0}>
              {saving ? "Saving..." : "Finish quiz"}
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
