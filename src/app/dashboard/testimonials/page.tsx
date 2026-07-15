import { getTestimonials } from "@/lib/db/queries";
import { saveTestimonial, deleteTestimonial } from "@/app/dashboard/actions";
import { SeedBanner } from "@/components/dashboard/seed-banner";
import {
  DangerSubmit,
  Field,
  PageHeader,
  SubmitButton,
  Textarea,
} from "@/components/dashboard/ui";

export default async function TestimonialsAdmin() {
  const testimonials = await getTestimonials();
  const fromDB = testimonials.some((t) => t.id);

  return (
    <div>
      <PageHeader
        title="Testimonials"
        description="Client reviews shown in the carousel."
      />

      {!fromDB && <SeedBanner />}

      <details className="mb-6 rounded-2xl border border-border bg-surface/40 p-6">
        <summary className="cursor-pointer font-display font-semibold text-fg">
          Add new testimonial
        </summary>
        <form action={saveTestimonial} className="mt-4 space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Client" name="client" required />
            <Field label="Designation" name="designation" />
          </div>
          <Field label="Project reference" name="project" />
          <Textarea label="Quote" name="quote" required />
          <Field label="Order" name="order" type="number" defaultValue={0} />
          <SubmitButton>Add testimonial</SubmitButton>
        </form>
      </details>

      <div className="space-y-4">
        {testimonials.map((t) => (
          <form
            key={t.id ?? t.client}
            action={saveTestimonial}
            className="rounded-2xl border border-border bg-surface/40 p-5"
          >
            {t.id && <input type="hidden" name="id" value={t.id} />}
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Client" name="client" defaultValue={t.client} required />
              <Field
                label="Designation"
                name="designation"
                defaultValue={t.designation}
              />
            </div>
            <div className="mt-4">
              <Field label="Project reference" name="project" defaultValue={t.project} />
            </div>
            <div className="mt-4">
              <Textarea label="Quote" name="quote" defaultValue={t.quote} required />
            </div>
            <div className="mt-4 flex items-end justify-between gap-4">
              <div className="w-28">
                <Field
                  label="Order"
                  name="order"
                  type="number"
                  defaultValue={t.order ?? 0}
                />
              </div>
              {t.id && (
                <div className="flex items-center gap-2">
                  <DangerSubmit formAction={deleteTestimonial}>
                    Delete
                  </DangerSubmit>
                  <SubmitButton>Save</SubmitButton>
                </div>
              )}
            </div>
          </form>
        ))}
      </div>
    </div>
  );
}
