import Link from "next/link";
import { Plus, Pencil, ExternalLink } from "lucide-react";
import { getProjects } from "@/lib/db/queries";
import { deleteProject } from "@/app/dashboard/actions";
import { SeedBanner } from "@/components/dashboard/seed-banner";
import {
  DangerSubmit,
  EmptyState,
  LinkButton,
  PageHeader,
} from "@/components/dashboard/ui";

export default async function ProjectsAdmin() {
  const projects = await getProjects();
  const fromDB = projects.some((p) => "id" in p && p.id);

  return (
    <div>
      <PageHeader
        title="Projects"
        description="Manage project cards and full case-study content."
        action={
          <LinkButton href="/dashboard/projects/new">
            <Plus className="h-4 w-4" /> New project
          </LinkButton>
        }
      />

      {!fromDB && <SeedBanner />}

      {projects.length === 0 ? (
        <EmptyState>No projects yet. Create your first one.</EmptyState>
      ) : (
        <div className="space-y-3">
          {projects.map((p) => (
            <div
              key={p.slug}
              className="flex flex-wrap items-center gap-3 rounded-2xl border border-border bg-surface/40 p-4"
            >
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <p className="truncate font-medium text-fg">{p.title}</p>
                  {p.featured && (
                    <span className="rounded-full bg-accent-soft px-2 py-0.5 text-[10px] font-medium text-accent">
                      Featured
                    </span>
                  )}
                </div>
                <p className="truncate text-xs text-fg-muted">
                  {p.type} · {p.tech.slice(0, 3).join(", ")}
                  {p.repoLinks.length > 0 &&
                    ` · ${p.repoLinks.length} repo${p.repoLinks.length === 1 ? "" : "s"}`}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <Link
                  href={`/projects/${p.slug}`}
                  target="_blank"
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-border text-fg-muted transition-colors hover:border-accent hover:text-accent"
                  aria-label="View"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                </Link>
                {"id" in p && p.id && (
                  <>
                    <Link
                      href={`/dashboard/projects/${p.id}`}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-xs text-fg-muted transition-colors hover:border-accent hover:text-accent"
                    >
                      <Pencil className="h-3.5 w-3.5" /> Edit
                    </Link>
                    <form action={deleteProject}>
                      <input type="hidden" name="id" value={p.id} />
                      <DangerSubmit>Delete</DangerSubmit>
                    </form>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
