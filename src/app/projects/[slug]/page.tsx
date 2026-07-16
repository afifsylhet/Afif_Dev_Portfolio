import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, Lightbulb, Target, Wrench } from "lucide-react";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { ProjectLinks } from "@/components/projects/project-links";
import { getProject, getProjects } from "@/lib/db/queries";

export async function generateStaticParams() {
  const projects = await getProjects();
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProject(slug);
  if (!project) return { title: "Project not found" };
  return {
    title: `${project.title} — Case Study`,
    description: project.description,
  };
}

function Block({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="border-t border-border py-8">
      <h2 className="mb-3 font-display text-xl font-semibold text-fg">{title}</h2>
      <div className="text-base leading-relaxed text-fg-muted">{children}</div>
    </div>
  );
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await getProject(slug);
  if (!project) notFound();

  const cs = project.caseStudy;

  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-3xl px-6 pb-24 pt-28 lg:px-8">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 text-sm text-fg-muted transition-colors hover:text-accent"
        >
          <ArrowLeft className="h-4 w-4" /> Back to projects
        </Link>

        <div className="mt-6">
          <span className="font-mono text-xs uppercase tracking-widest text-accent">
            {project.type}
          </span>
          <h1 className="mt-2 text-3xl font-bold text-fg sm:text-4xl">
            {project.title}
          </h1>
          <p className="mt-4 text-lg text-fg-muted">{project.description}</p>

          <div className="mt-6 flex flex-wrap gap-2">
            {project.tech.map((t, i) => (
              <span
                key={`${t}-${i}`}
                className="rounded-full bg-accent-soft px-3 py-1 font-mono text-xs text-accent"
              >
                {t}
              </span>
            ))}
          </div>

          <ProjectLinks project={project} className="mt-6 gap-3" liveVariant="primary" />
        </div>

        <div className="mt-12">
          <Block title="Overview">{cs.overview}</Block>

          <div className="grid gap-4 border-t border-border py-8 sm:grid-cols-2">
            <div className="rounded-2xl border border-border bg-surface/40 p-5">
              <div className="mb-2 flex items-center gap-2 text-accent">
                <Target className="h-4 w-4" />
                <h3 className="font-display font-semibold text-fg">Problem</h3>
              </div>
              <p className="text-sm leading-relaxed text-fg-muted">{cs.problem}</p>
            </div>
            <div className="rounded-2xl border border-border bg-surface/40 p-5">
              <div className="mb-2 flex items-center gap-2 text-accent">
                <Wrench className="h-4 w-4" />
                <h3 className="font-display font-semibold text-fg">Solution</h3>
              </div>
              <p className="text-sm leading-relaxed text-fg-muted">{cs.solution}</p>
            </div>
          </div>

          <Block title="Architecture">{cs.architecture}</Block>
          <Block title="Database Design">{cs.databaseDesign}</Block>
          <Block title="API Design">{cs.apiDesign}</Block>

          {cs.screenshots.length > 0 && (
            <Block title="Screenshots">
              <div className="grid gap-4 sm:grid-cols-2">
                {cs.screenshots.map((s) => (
                  <figure key={s.src}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={s.src}
                      alt={s.caption}
                      className="rounded-xl border border-border"
                    />
                    <figcaption className="mt-2 text-xs text-fg-muted">
                      {s.caption}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </Block>
          )}

          <Block title="Results">
            <ul className="space-y-2">
              {cs.results.map((r, i) => (
                <li key={`result-${i}`} className="flex gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-success" />
                  <span>{r}</span>
                </li>
              ))}
            </ul>
          </Block>

          <Block title="Lessons Learned">
            <ul className="space-y-2">
              {cs.lessons.map((l, i) => (
                <li key={`lesson-${i}`} className="flex gap-2">
                  <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-accent-2" />
                  <span>{l}</span>
                </li>
              ))}
            </ul>
          </Block>
        </div>
      </main>
      <Footer />
    </>
  );
}


