"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface CreateTripFormProps {
  destinations: { id: string; city: string; country: { name: string } }[];
  defaultDestinationId?: string;
  defaultTitle?: string;
}

export function CreateTripForm({
  destinations,
  defaultDestinationId,
  defaultTitle,
}: CreateTripFormProps) {
  const router = useRouter();
  const [title, setTitle] = useState(defaultTitle ?? "");
  const [destinationId, setDestinationId] = useState(defaultDestinationId ?? "");
  const [loading, setLoading] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const res = await fetch("/api/trips", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: title || "My trip",
        destinationId: destinationId || undefined,
      }),
    });
    const data = await res.json();
    setLoading(false);
    if (res.ok) router.push(`/trips/${data.trip.id}`);
  };

  return (
    <form onSubmit={submit} className="flex flex-col gap-3 sm:flex-row sm:items-end">
      <label className="flex-1 text-sm">
        Trip name
        <Input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Lisbon Getaway"
          className="mt-1"
          required
        />
      </label>
      <label className="flex-1 text-sm">
        Destination
        <select
          value={destinationId}
          onChange={(e) => setDestinationId(e.target.value)}
          className="mt-1 flex h-10 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm"
        >
          <option value="">Select...</option>
          {destinations.map((d) => (
            <option key={d.id} value={d.id}>
              {d.city}, {d.country.name}
            </option>
          ))}
        </select>
      </label>
      <Button type="submit" disabled={loading}>
        {loading ? "Creating..." : "Create trip"}
      </Button>
    </form>
  );
}
