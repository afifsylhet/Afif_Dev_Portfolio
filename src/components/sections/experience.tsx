import { Code2, Building2 } from "lucide-react";
import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { devExperience, opsExperience } from "@/lib/data/experience";
import type { ExperienceItem } from "@/lib/types";

function Timeline({
  title,
  icon: Icon,
  items,
  note,
}: {
  title: string;
  icon: typeof Code2;
  items: ExperienceItem[];
  note?: string;
}) {
  return (
    <div>
      <div className="mb-6 flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-soft text-accent">
          <Icon className="h-5 w-5" />
        </span>
        <h3 className="font-display text-lg font-semibold text-fg">{title}</h3>
      </div>

      <div className="relative border-l border-border pl-6">
        {items.map((item, i) => (
          <Reveal key={i} delay={i * 0.05}>
            <div className="relative pb-8 last:pb-0">
              <span className="absolute -left-[1.65rem] top-1.5 flex h-3 w-3 items-center justify-center">
                <span
                  className={`h-3 w-3 rounded-full border-2 border-background ${
                    item.current ? "bg-accent" : "bg-border"
                  }`}
                />
              </span>
              <p className="font-mono text-xs text-accent">{item.period}</p>
              <p className="mt-1 font-medium text-fg">{item.role}</p>
              {item.org && (
                <p className="mt-0.5 text-sm text-fg-muted">{item.org}</p>
              )}
              {item.summary && (
                <p className="mt-1 text-sm text-fg-muted">{item.summary}</p>
              )}
              {item.highlights && item.highlights.length > 0 && (
                <ul className="mt-3 list-disc space-y-2 pl-4 text-sm text-fg-muted">
                  {item.highlights.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              )}
            </div>
          </Reveal>
        ))}
      </div>

      {note && <p className="mt-4 text-xs italic text-fg-muted">{note}</p>}
    </div>
  );
}

export function Experience() {
  return (
    <Section
      id="experience"
      eyebrow="Experience"
      heading="A dual track: engineering and operations"
      subheading="Building software in the last few years, on top of 13+ years running data, finance and information-management functions inside large institutions."
    >
      <div className="grid gap-12 lg:grid-cols-2">
        <Timeline
          title="Software Development"
          icon={Code2}
          items={devExperience}
        />
        <Timeline
          title="Professional / Operational (13+ years)"
          icon={Building2}
          items={opsExperience}
        />
      </div>
    </Section>
  );
}
