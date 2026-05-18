"use client";

import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatCurrency } from "@/lib/utils";
import type { RecommendationResult } from "@/lib/types";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

interface RecommendationCardProps {
  rec: RecommendationResult;
}

export function RecommendationCard({ rec }: RecommendationCardProps) {
  return (
    <Card className="rounded-2xl border-slate-200/90 shadow-sm">
      <CardHeader className="flex flex-row items-start justify-between gap-4">
        <div>
          <CardTitle>
            {rec.city}, {rec.country}
          </CardTitle>
          <p className="text-sm text-slate-500">Match score {rec.score}%</p>
        </div>
        <Badge variant="accent">Est. {formatCurrency(rec.estimatedCost)}</Badge>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-sm text-slate-600">
          Best months: {rec.bestMonths.map((m) => MONTHS[m - 1]).join(", ")}
        </p>
        <ul className="space-y-1">
          {rec.reasons.map((r) => (
            <li key={r} className="text-sm text-slate-600">
              • {r}
            </li>
          ))}
        </ul>
        <div className="flex gap-2">
          <Link href={`/destinations?highlight=${rec.destinationId}`}>
            <Button variant="outline" size="sm">
              View destination
            </Button>
          </Link>
          <Link href={`/trips?create=${rec.destinationId}&title=${encodeURIComponent(`${rec.city} Getaway`)}`}>
            <Button size="sm">Add to trip</Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
