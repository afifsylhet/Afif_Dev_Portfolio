import { GraduationCap } from "lucide-react";
import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { education } from "@/lib/data/misc";

export function Education() {
  return (
    <Section id="education" eyebrow="Education" heading="Academic background">
      <div className="grid gap-4 sm:grid-cols-2">
        {education.map((item, i) => (
          <Reveal key={item.qualification} delay={(i % 2) * 0.06}>
            <div className="flex items-center gap-4 rounded-2xl border border-border bg-surface/40 p-5 transition-colors hover:border-accent/50">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent">
                <GraduationCap className="h-5 w-5" />
              </span>
              <div>
                <p className="font-medium text-fg">{item.qualification}</p>
                <p className="font-mono text-xs text-fg-muted">{item.year}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
