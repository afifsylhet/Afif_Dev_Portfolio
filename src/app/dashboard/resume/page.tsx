import { FileText } from "lucide-react";
import { getResumeUrl } from "@/lib/db/queries";
import { saveResume } from "@/app/dashboard/actions";
import { Field, PageHeader, SubmitButton } from "@/components/dashboard/ui";

export default async function ResumeAdmin() {
  const currentUrl = await getResumeUrl();

  return (
    <div>
      <PageHeader
        title="Resume"
        description="The active resume link used across the site (navbar, hero, about)."
      />

      <div className="mb-6 flex items-center gap-4 rounded-2xl border border-border bg-surface/40 p-5">
        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent-soft text-accent">
          <FileText className="h-5 w-5" />
        </span>
        <div className="min-w-0">
          <p className="text-sm font-medium text-fg">Current resume</p>
          <a
            href={currentUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="block truncate text-sm text-accent hover:underline"
          >
            {currentUrl}
          </a>
        </div>
      </div>

      <form
        action={saveResume}
        className="space-y-4 rounded-2xl border border-border bg-surface/40 p-6"
      >
        <h3 className="font-display font-semibold text-fg">Set a new resume</h3>
        <p className="text-sm text-fg-muted">
          Upload your PDF to Cloudinary/UploadThing (or place it in{" "}
          <code className="font-mono">/public</code>) and paste the URL here. This
          becomes the active resume everywhere it&apos;s referenced.
        </p>
        <Field
          label="Resume URL"
          name="url"
          placeholder="https://…/resume.pdf or /resume-afif-ahmed.pdf"
          required
        />
        <Field label="Label" name="label" defaultValue="Resume" />
        <SubmitButton>Update resume link</SubmitButton>
      </form>
    </div>
  );
}
