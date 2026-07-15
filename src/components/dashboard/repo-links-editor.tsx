"use client";

import { Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

export type RepoLinkRow = { label: string; url: string };

const LABEL_PRESETS = ["Frontend", "Backend", "Repository", "Mobile"];

const inputClass =
  "w-full rounded-xl border border-border bg-background/50 px-3.5 py-2.5 text-sm text-fg outline-none transition-colors placeholder:text-fg-muted/50 focus:border-accent";

function initialRows(links?: RepoLinkRow[]): RepoLinkRow[] {
  if (links && links.length > 0) {
    return links.map((link) => ({
      label: link.label ?? "",
      url: link.url ?? "",
    }));
  }
  return [
    { label: "Frontend", url: "" },
    { label: "Backend", url: "" },
  ];
}

export function RepoLinksEditor({
  defaultLinks = [],
}: {
  defaultLinks?: RepoLinkRow[];
}) {
  const [links, setLinks] = useState<RepoLinkRow[]>(() =>
    initialRows(defaultLinks)
  );

  const update = (index: number, field: keyof RepoLinkRow, value: string) => {
    setLinks((prev) =>
      prev.map((row, i) => (i === index ? { ...row, [field]: value } : row))
    );
  };

  const addRow = () => {
    setLinks((prev) => [...prev, { label: "Repository", url: "" }]);
  };

  const removeRow = (index: number) => {
    setLinks((prev) =>
      prev.length <= 1 ? prev : prev.filter((_, i) => i !== index)
    );
  };

  const repoLabels = links.map((l) => l.label).join("\n");
  const repoUrls = links.map((l) => l.url).join("\n");

  return (
    <div className="space-y-3">
      <p className="text-xs text-fg-muted">
        One row per GitHub repo. Use <strong className="font-medium">Frontend</strong>{" "}
        and <strong className="font-medium">Backend</strong> for split repos, or a
        single <strong className="font-medium">Repository</strong> row for one repo.
        Rows with an empty URL are ignored when saving.
      </p>

      <div className="space-y-2">
        {links.map((link, index) => (
          <div
            key={index}
            className="grid gap-2 sm:grid-cols-[minmax(0,9rem)_minmax(0,1fr)_auto] sm:items-end"
          >
            <label className="block">
              {index === 0 && (
                <span className="mb-1.5 block text-sm font-medium text-fg">
                  Label
                </span>
              )}
              <input
                type="text"
                list="repo-label-presets"
                value={link.label}
                onChange={(e) => update(index, "label", e.target.value)}
                placeholder="Frontend"
                className={inputClass}
              />
            </label>

            <label className="block">
              {index === 0 && (
                <span className="mb-1.5 block text-sm font-medium text-fg">
                  GitHub URL
                </span>
              )}
              <input
                type="url"
                value={link.url}
                onChange={(e) => update(index, "url", e.target.value)}
                placeholder="https://github.com/you/repo"
                className={inputClass}
              />
            </label>

            <button
              type="button"
              onClick={() => removeRow(index)}
              disabled={links.length <= 1}
              aria-label={`Remove repo link ${index + 1}`}
              className={cn(
                "flex h-[42px] w-10 items-center justify-center rounded-xl border border-border text-fg-muted transition-colors hover:border-red-400/50 hover:text-red-400 disabled:cursor-not-allowed disabled:opacity-40",
                index === 0 && "sm:mb-0"
              )}
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>

      <datalist id="repo-label-presets">
        {LABEL_PRESETS.map((preset) => (
          <option key={preset} value={preset} />
        ))}
      </datalist>

      <button
        type="button"
        onClick={addRow}
        className="inline-flex items-center gap-1.5 text-sm text-fg-muted transition-colors hover:text-accent"
      >
        <Plus className="h-4 w-4" />
        Add repo link
      </button>

      <input type="hidden" name="repoLabels" value={repoLabels} readOnly />
      <input type="hidden" name="repoUrls" value={repoUrls} readOnly />
    </div>
  );
}
