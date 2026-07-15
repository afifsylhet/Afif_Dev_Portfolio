"use client";

import Link from "next/link";
import { AlertTriangle } from "lucide-react";

export function SeedBanner() {
  return (
    <div className="mb-6 rounded-2xl border border-amber-400/30 bg-amber-400/10 p-4 text-sm text-amber-100">
      <div className="flex items-start gap-3">
        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
        <div>
          <p className="font-medium text-amber-50">
            Preview mode — changes won&apos;t save yet
          </p>
          <p className="mt-1 text-amber-100/90">
            You&apos;re viewing built-in seed data. Go to{" "}
            <Link href="/dashboard" className="font-medium text-white underline">
              Overview
            </Link>{" "}
            and click <strong>Seed empty collections</strong> to enable editing,
            saving, and deleting.
          </p>
        </div>
      </div>
    </div>
  );
}
