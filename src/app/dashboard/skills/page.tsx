import { getSkills } from "@/lib/db/queries";
import { saveSkill, deleteSkill } from "@/app/dashboard/actions";
import { SeedBanner } from "@/components/dashboard/seed-banner";
import {
  DangerSubmit,
  Field,
  PageHeader,
  Select,
  SubmitButton,
} from "@/components/dashboard/ui";
import { SkillIcon } from "@/components/ui/skill-icon";
import { skillCategoryOrder } from "@/lib/data/skills";

const categoryOptions = skillCategoryOrder.map((c) => ({ value: c, label: c }));

export default async function SkillsAdmin() {
  const skills = await getSkills();
  const fromDB = skills.some((s) => s.id);

  return (
    <div>
      <PageHeader
        title="Skills"
        description="Icon chips grouped by category on the public site."
      />

      {!fromDB && <SeedBanner />}

      <details className="mb-6 rounded-2xl border border-border bg-surface/40 p-6">
        <summary className="cursor-pointer font-display font-semibold text-fg">
          Add new skill
        </summary>
        <form action={saveSkill} className="mt-4 grid gap-4 sm:grid-cols-2">
          <Field label="Name" name="name" required />
          <Field
            label="Icon slug"
            name="slug"
            hint="simple-icons slug, e.g. react, nextdotjs, go"
            required
          />
          <Select
            label="Category"
            name="category"
            options={categoryOptions}
            required
          />
          <Field label="Brand color" name="color" defaultValue="#8b7cf6" />
          <Field label="Order" name="order" type="number" defaultValue={0} />
          <div className="flex items-end">
            <SubmitButton>Add skill</SubmitButton>
          </div>
        </form>
      </details>

      <div className="space-y-3">
        {skills.map((s) => (
          <form
            key={s.id ?? `${s.name}-${s.category}`}
            action={saveSkill}
            className="flex flex-wrap items-end gap-3 rounded-2xl border border-border bg-surface/40 p-4"
          >
            {s.id && <input type="hidden" name="id" value={s.id} />}
            <span
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl"
              style={{ backgroundColor: "var(--accent-soft)" }}
            >
              <SkillIcon slug={s.slug} color={s.color} className="h-6 w-6" />
            </span>
            <div className="w-36">
              <Field label="Name" name="name" defaultValue={s.name} required />
            </div>
            <div className="w-36">
              <Field label="Slug" name="slug" defaultValue={s.slug} required />
            </div>
            <div className="w-40">
              <Select
                label="Category"
                name="category"
                defaultValue={s.category}
                options={categoryOptions}
              />
            </div>
            <div className="w-28">
              <Field label="Color" name="color" defaultValue={s.color} />
            </div>
            <div className="w-20">
              <Field
                label="Order"
                name="order"
                type="number"
                defaultValue={s.order ?? 0}
              />
            </div>
            {s.id && (
              <div className="flex items-center gap-2">
                <DangerSubmit formAction={deleteSkill}>Delete</DangerSubmit>
                <SubmitButton>Save</SubmitButton>
              </div>
            )}
          </form>
        ))}
      </div>
    </div>
  );
}
