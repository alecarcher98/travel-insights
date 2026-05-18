"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export function DestinationSearch({ defaultValue }: { defaultValue?: string }) {
  const router = useRouter();
  const [q, setQ] = useState(defaultValue ?? "");

  return (
    <form
      className="flex gap-2"
      onSubmit={(e) => {
        e.preventDefault();
        router.push(q ? `/destinations?q=${encodeURIComponent(q)}` : "/destinations");
      }}
    >
      <Input
        placeholder="Search countries or cities..."
        value={q}
        onChange={(e) => setQ(e.target.value)}
        className="max-w-md"
      />
      <Button type="submit" variant="secondary">
        Search
      </Button>
    </form>
  );
}
