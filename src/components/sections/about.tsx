"use client";

import { useState } from "react";
import { Code2, Globe2 } from "lucide-react";
import { Section } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { sectionPath } from "@/lib/data/nav";
import { profile } from "@/lib/data/profile";
import { RESUME_DOWNLOAD_PATH, RESUME_VIEW_PATH } from "@/lib/resume";
import { cn } from "@/lib/utils";

const tabs = [
  {
    id: "software",
    label: "Software Development",
    sub: "3+ years",
    icon: Code2,
    body: "I build production web, mobile and desktop applications end-to-end — from database schema and API design through to deployment. My work spans personal products and subcontract engagements, applying solid engineering practices: data-flow diagrams, ER modelling, REST API design and pragmatic system architecture, using React, Next.js, Go and MongoDB/PostgreSQL as the core stack.",
  },
  {
    id: "operations",
    label: "Professional Operations",
    sub: "13+ years",
    icon: Globe2,
    body: "Before and alongside software, I spent over a decade in data management, information management, finance and administrative roles across national and international organizations — including Johns Hopkins University (USA) and UN-funded humanitarian response programs run through IOM and UNICEF. That background is why I build software that survives contact with real operational constraints: audit trails, reporting accuracy, and systems that non-technical teams can actually use.",
  },
];

export function About() {
  const [active, setActive] = useState(tabs[0].id);
  const current = tabs.find((t) => t.id === active)!;

  return (
    <Section
      id="about"
      eyebrow="About"
      heading="Two careers, one way of working — measure, build, ship, repeat."
    >
      <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="flex flex-col gap-3">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = tab.id === active;
            return (
              <button
                key={tab.id}
                onClick={() => setActive(tab.id)}
                className={cn(
                  "flex items-center gap-4 rounded-2xl border p-5 text-left transition-all",
                  isActive
                    ? "border-accent bg-accent-soft"
                    : "border-border bg-surface/40 hover:border-accent/50"
                )}
              >
                <span
                  className={cn(
                    "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl",
                    isActive ? "bg-accent text-white" : "bg-surface text-fg-muted"
                  )}
                >
                  <Icon className="h-5 w-5" />
                </span>
                <span>
                  <span className="block font-medium text-fg">{tab.label}</span>
                  <span className="font-mono text-xs text-fg-muted">{tab.sub}</span>
                </span>
              </button>
            );
          })}

          <div className="mt-2 flex flex-wrap gap-3">
            <Button href={RESUME_VIEW_PATH} size="sm">
              View Resume
            </Button>
            <a
              href={RESUME_DOWNLOAD_PATH}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-9 items-center justify-center gap-2 rounded-full border border-border bg-transparent px-4 text-sm font-medium text-fg transition-all duration-150 hover:border-accent hover:text-accent"
            >
              Download PDF
            </a>
            <Button href={sectionPath("contact")} variant="secondary" size="sm">
              Contact Me
            </Button>
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-surface/40 p-7 lg:p-9">
          <p className="text-lg leading-relaxed text-fg-muted">{current.body}</p>
        </div>
      </div>
    </Section>
  );
}
