"use client";

import { useEffect } from "react";
import { toast } from "sonner";

export function SavedToast({ show }: { show?: boolean }) {
  useEffect(() => {
    if (show) {
      toast.success("Project saved. Repo links updated on the live site.");
    }
  }, [show]);

  return null;
}
