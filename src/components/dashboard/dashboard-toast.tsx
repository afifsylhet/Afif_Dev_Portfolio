"use client";

import { useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";

export function DashboardToast() {
  const searchParams = useSearchParams();
  const router = useRouter();

  useEffect(() => {
    const saved = searchParams.get("saved");
    const error = searchParams.get("error");
    if (saved) toast.success("Changes saved.");
    if (error) toast.error("Something went wrong. Check MongoDB and try again.");

    if (saved || error) {
      const url = new URL(window.location.href);
      url.searchParams.delete("saved");
      url.searchParams.delete("error");
      router.replace(url.pathname + url.search, { scroll: false });
    }
  }, [searchParams, router]);

  return null;
}
