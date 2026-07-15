"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Database, RefreshCw } from "lucide-react";
import { seedAction } from "@/app/dashboard/actions";

export function SeedButton() {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [confirmForce, setConfirmForce] = useState(false);

  function run(force: boolean) {
    startTransition(async () => {
      try {
        const result = await seedAction(force);
        const total =
          result.projects +
          result.skills +
          result.testimonials +
          result.certifications +
          result.resume;
        if (total === 0) {
          toast.info("Nothing to seed — collections already have data.");
        } else {
          toast.success(
            `Seeded: ${result.projects} projects, ${result.skills} skills, ${result.testimonials} testimonials, ${result.certifications} certs.`
          );
        }
        setConfirmForce(false);
        router.refresh();
      } catch {
        toast.error("Seeding failed. Check the DB connection.");
      }
    });
  }

  return (
    <div className="flex flex-wrap gap-2">
      <button
        onClick={() => run(false)}
        disabled={pending}
        className="inline-flex h-10 items-center gap-2 rounded-full bg-accent px-5 text-sm font-medium text-white transition-all hover:brightness-110 disabled:opacity-60"
      >
        <Database className="h-4 w-4" />
        {pending ? "Working…" : "Seed empty collections"}
      </button>

      {confirmForce ? (
        <button
          onClick={() => run(true)}
          disabled={pending}
          className="inline-flex h-10 items-center gap-2 rounded-full border border-red-400/40 px-5 text-sm font-medium text-red-400 transition-colors hover:bg-red-400/10 disabled:opacity-60"
        >
          <RefreshCw className="h-4 w-4" />
          Confirm wipe & reseed
        </button>
      ) : (
        <button
          onClick={() => setConfirmForce(true)}
          disabled={pending}
          className="inline-flex h-10 items-center gap-2 rounded-full border border-border px-5 text-sm text-fg-muted transition-colors hover:border-accent hover:text-accent disabled:opacity-60"
        >
          <RefreshCw className="h-4 w-4" />
          Force reseed…
        </button>
      )}
    </div>
  );
}
