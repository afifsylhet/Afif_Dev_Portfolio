import { getCertifications } from "@/lib/db/queries";
import { saveCertification, deleteCertification } from "@/app/dashboard/actions";
import { SeedBanner } from "@/components/dashboard/seed-banner";
import {
  DangerSubmit,
  Field,
  PageHeader,
  Select,
  SubmitButton,
} from "@/components/dashboard/ui";

const statusOptions = [
  { value: "earned", label: "Earned" },
  { value: "in-progress", label: "In progress" },
  { value: "planned", label: "Planned" },
];

export default async function CertificationsAdmin() {
  const { earned, future } = await getCertifications();
  const all = [...earned, ...future];
  const fromDB = all.some((c) => c.id);

  return (
    <div>
      <PageHeader
        title="Certifications"
        description="Earned certs and the future-roadmap list."
      />

      {!fromDB && <SeedBanner />}

      <details className="mb-6 rounded-2xl border border-border bg-surface/40 p-6">
        <summary className="cursor-pointer font-display font-semibold text-fg">
          Add new certification
        </summary>
        <form action={saveCertification} className="mt-4 grid gap-4 sm:grid-cols-2">
          <Field label="Name" name="name" required />
          <Field label="Issuer" name="issuer" />
          <Field label="Verify URL" name="verifyUrl" />
          <Select label="Status" name="status" options={statusOptions} />
          <Field label="Order" name="order" type="number" defaultValue={0} />
          <div className="flex items-end">
            <SubmitButton>Add certification</SubmitButton>
          </div>
        </form>
      </details>

      <div className="space-y-3">
        {all.map((c) => (
          <form
            key={c.id ?? c.name}
            action={saveCertification}
            className="flex flex-wrap items-end gap-3 rounded-2xl border border-border bg-surface/40 p-4"
          >
            {c.id && <input type="hidden" name="id" value={c.id} />}
            <div className="min-w-40 flex-1">
              <Field label="Name" name="name" defaultValue={c.name} required />
            </div>
            <div className="w-40">
              <Field label="Issuer" name="issuer" defaultValue={c.issuer} />
            </div>
            <div className="w-48">
              <Field label="Verify URL" name="verifyUrl" defaultValue={c.verifyUrl} />
            </div>
            <div className="w-36">
              <Select
                label="Status"
                name="status"
                defaultValue={c.status}
                options={statusOptions}
              />
            </div>
            <div className="w-20">
              <Field
                label="Order"
                name="order"
                type="number"
                defaultValue={c.order ?? 0}
              />
            </div>
            {c.id && (
              <div className="flex items-center gap-2">
                <DangerSubmit formAction={deleteCertification}>
                  Delete
                </DangerSubmit>
                <SubmitButton>Save</SubmitButton>
              </div>
            )}
          </form>
        ))}
      </div>
    </div>
  );
}
