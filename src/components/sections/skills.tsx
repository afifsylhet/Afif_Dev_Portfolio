import type { CSSProperties } from "react";
import {
  Boxes,
  Braces,
  Cpu,
  Database,
  Layout,
  Monitor,
  Server,
  Smartphone,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { SkillIcon } from "@/components/ui/skill-icon";
import { skills as seedSkills, skillCategoryOrder } from "@/lib/data/skills";
import type { Skill, SkillCategory } from "@/lib/types";

const categoryMeta: Record<SkillCategory, { icon: LucideIcon; blurb: string }> = {
  Frontend: { icon: Layout, blurb: "Interfaces & design systems" },
  Backend: { icon: Server, blurb: "APIs & services" },
  Database: { icon: Database, blurb: "Storage & modelling" },
  Mobile: { icon: Smartphone, blurb: "Cross-platform apps" },
  Desktop: { icon: Monitor, blurb: "Native desktop" },
  Languages: { icon: Braces, blurb: "Core languages" },
  "Dev Tools": { icon: Cpu, blurb: "Daily workflow" },
  "AI Tools": { icon: Sparkles, blurb: "AI-assisted dev" },
};

export function Skills({ skills = seedSkills }: { skills?: Skill[] }) {
  return (
    <Section
      id="skills"
      eyebrow="Skills"
      heading="The stack I build with"
      subheading="A working toolkit across frontend, backend, databases, mobile, desktop and AI-assisted development."
    >
      <div className="gap-5 sm:columns-2 lg:columns-3 [&>*]:mb-5 [&>*]:break-inside-avoid">
        {skillCategoryOrder.map((category, idx) => {
          const items = skills.filter((s) => s.category === category);
          if (items.length === 0) return null;
          const meta = categoryMeta[category];
          const Icon = meta.icon ?? Boxes;

          return (
            <Reveal key={category} delay={(idx % 3) * 0.05}>
              <div className="rounded-2xl border border-border bg-surface/40 p-5 transition-colors hover:border-border/80">
                <div className="mb-5 flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-soft text-accent">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-display text-base font-semibold leading-tight text-fg">
                      {category}
                    </h3>
                    <p className="text-xs text-fg-muted">{meta.blurb}</p>
                  </div>
                  <span className="ml-auto font-mono text-xs text-fg-muted">
                    {String(items.length).padStart(2, "0")}
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-2 xs:grid-cols-4 sm:grid-cols-3">
                  {items.map((skill, i) => (
                    <div
                      key={`${skill.name}-${i}`}
                      style={{ "--brand": skill.color } as CSSProperties}
                      className="group/skill flex flex-col items-center gap-2 rounded-xl border border-transparent p-2.5 text-center transition-all hover:-translate-y-1 hover:border-[color-mix(in_srgb,var(--brand)_45%,transparent)] hover:bg-background/50"
                    >
                      <span
                        className="flex h-12 w-12 items-center justify-center rounded-xl transition-transform duration-200 group-hover/skill:scale-110"
                        style={{
                          backgroundColor:
                            "color-mix(in srgb, var(--brand) 14%, transparent)",
                        }}
                      >
                        <SkillIcon
                          slug={skill.slug}
                          color={skill.color}
                          className="h-6 w-6"
                        />
                      </span>
                      <span className="text-[11px] font-medium leading-tight text-fg-muted transition-colors group-hover/skill:text-fg">
                        {skill.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
