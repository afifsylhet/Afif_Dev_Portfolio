import { getSeoSettings } from "@/lib/db/queries";
import { saveSeo } from "@/app/dashboard/actions";
import {
  Field,
  PageHeader,
  SubmitButton,
  Textarea,
} from "@/components/dashboard/ui";
import { profile } from "@/lib/data/profile";

export default async function SeoAdmin() {
  const seo = await getSeoSettings();

  return (
    <div>
      <PageHeader
        title="SEO"
        description="Override the site's default meta title and description."
      />

      <form
        action={saveSeo}
        className="space-y-4 rounded-2xl border border-border bg-surface/40 p-6"
      >
        <Field
          label="Meta title"
          name="title"
          defaultValue={seo?.title}
          placeholder={`${profile.name} — ${profile.role}`}
          hint="Shown in browser tabs and search results."
        />
        <Textarea
          label="Meta description"
          name="description"
          defaultValue={seo?.description}
          placeholder={profile.metaDescription}
          rows={3}
          hint="Keep under ~160 characters for best search display."
        />
        <SubmitButton>Save SEO settings</SubmitButton>
      </form>

      <p className="mt-4 text-xs text-fg-muted">
        Leave fields blank to use the built-in defaults. Changes apply on the next
        page load.
      </p>
    </div>
  );
}
