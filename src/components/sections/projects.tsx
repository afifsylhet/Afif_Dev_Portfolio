import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { ProjectCover } from "@/components/projects/project-cover";
import { ProjectLinks } from "@/components/projects/project-links";
import type { Project } from "@/lib/types";

export function Projects({ projects }: { projects: Project[] }) {
  return (
    <Section
      id="projects"
      eyebrow="Projects"
      heading="Selected work, shipped end-to-end"
      subheading="Each card shows only the links that exist — separate frontend/backend repos, a single repo, or a live URL when there is one. Desktop apps have no live link."
    >
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, i) => (
          <Reveal key={project.slug} delay={(i % 3) * 0.06}>
            <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface/40 transition-all hover:-translate-y-1 hover:border-accent/50">
              <Link href={`/projects/${project.slug}`} className="block">
                <ProjectCover
                  title={project.title}
                  type={project.type}
                  image={project.image}
                />
              </Link>

              <div className="flex flex-1 flex-col p-5">
                <Link href={`/projects/${project.slug}`}>
                  <h3 className="flex items-center gap-1 font-display text-lg font-semibold text-fg transition-colors group-hover:text-accent">
                    {project.title}
                    <ArrowUpRight className="h-4 w-4 opacity-0 transition-opacity group-hover:opacity-100" />
                  </h3>
                </Link>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-fg-muted">
                  {project.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.tech.slice(0, 4).map((t) => (
                    <span
                      key={t}
                      className="rounded-full bg-accent-soft px-2.5 py-0.5 font-mono text-[11px] text-accent"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <ProjectLinks
                  project={project}
                  className="mt-5 border-t border-border pt-4"
                />
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
