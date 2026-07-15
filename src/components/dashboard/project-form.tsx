import Link from "next/link";
import { saveProject } from "@/app/dashboard/actions";
import { RepoLinksEditor } from "@/components/dashboard/repo-links-editor";
import {
  Checkbox,
  Field,
  SubmitButton,
  Textarea,
} from "@/components/dashboard/ui";
import type { Project } from "@/lib/types";

export function ProjectForm({ project }: { project?: Project }) {
  const cs = project?.caseStudy;
  return (
    <form action={saveProject} className="space-y-8">
      {project?.id && <input type="hidden" name="id" value={project.id} />}

      <section className="rounded-2xl border border-border bg-surface/40 p-6">
        <h3 className="mb-4 font-display font-semibold text-fg">Basics</h3>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Title" name="title" defaultValue={project?.title} required />
          <Field
            label="Slug"
            name="slug"
            defaultValue={project?.slug}
            hint="Leave blank to auto-generate from title"
          />
          <Field
            label="Type"
            name="type"
            defaultValue={project?.type}
            placeholder="Web app / Electron desktop app…"
            required
          />
          <Field
            label="Order"
            name="order"
            type="number"
            defaultValue={project?.order ?? 0}
          />
        </div>
        <div className="mt-4">
          <Textarea
            label="Short description"
            name="description"
            defaultValue={project?.description}
            required
          />
        </div>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <Field
            label="Tech (comma separated)"
            name="tech"
            defaultValue={project?.tech?.join(", ")}
            placeholder="Next.js, TypeScript, MongoDB"
          />
          <Field
            label="Image URL"
            name="image"
            defaultValue={project?.image}
            placeholder="/projects/foo.jpg or https://…"
          />
        </div>
        <div className="mt-4">
          <Checkbox
            label="Featured project"
            name="featured"
            defaultChecked={project?.featured}
          />
        </div>
      </section>

      <section className="rounded-2xl border border-border bg-surface/40 p-6">
        <h3 className="mb-1 font-display font-semibold text-fg">Links</h3>
        <p className="mb-4 text-sm text-fg-muted">
          Leave Live URL empty for Electron or backend-only projects — the card
          will not show a dead demo button.
        </p>
        <RepoLinksEditor defaultLinks={project?.repoLinks} />
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <Field
            label="Live URL (optional)"
            name="liveUrl"
            defaultValue={project?.liveUrl}
            placeholder="https://… or Play Store link"
          />
          <Field
            label="Live label (optional)"
            name="liveLabel"
            defaultValue={project?.liveLabel}
            placeholder="Live URL / Android early access"
          />
        </div>
      </section>

      <section className="rounded-2xl border border-border bg-surface/40 p-6">
        <h3 className="mb-4 font-display font-semibold text-fg">Case study</h3>
        <div className="space-y-4">
          <Textarea label="Overview" name="overview" defaultValue={cs?.overview} />
          <div className="grid gap-4 sm:grid-cols-2">
            <Textarea label="Problem" name="problem" defaultValue={cs?.problem} />
            <Textarea label="Solution" name="solution" defaultValue={cs?.solution} />
          </div>
          <Textarea
            label="Architecture"
            name="architecture"
            defaultValue={cs?.architecture}
          />
          <div className="grid gap-4 sm:grid-cols-2">
            <Textarea
              label="Database design"
              name="databaseDesign"
              defaultValue={cs?.databaseDesign}
            />
            <Textarea
              label="API design"
              name="apiDesign"
              defaultValue={cs?.apiDesign}
            />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <Textarea
              label="Results (one per line)"
              name="results"
              defaultValue={cs?.results?.join("\n")}
            />
            <Textarea
              label="Lessons (one per line)"
              name="lessons"
              defaultValue={cs?.lessons?.join("\n")}
            />
          </div>
        </div>
      </section>

      <div className="flex items-center gap-3">
        <SubmitButton>{project ? "Update project" : "Create project"}</SubmitButton>
        <Link
          href="/dashboard/projects"
          className="text-sm text-fg-muted transition-colors hover:text-accent"
        >
          Cancel
        </Link>
      </div>
    </form>
  );
}
