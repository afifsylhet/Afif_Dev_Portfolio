import { connectDB } from "@/lib/db/mongoose";
import {
  CertificationModel,
  MessageModel,
  ProjectModel,
  SkillModel,
  TestimonialModel,
} from "@/lib/db/models";
import { PageHeader } from "@/components/dashboard/ui";

async function getCounts() {
  try {
    await connectDB();
    const [projects, skills, testimonials, certifications, messages, unread] =
      await Promise.all([
        ProjectModel.estimatedDocumentCount(),
        SkillModel.estimatedDocumentCount(),
        TestimonialModel.estimatedDocumentCount(),
        CertificationModel.estimatedDocumentCount(),
        MessageModel.estimatedDocumentCount(),
        MessageModel.countDocuments({ read: false }),
      ]);
    return {
      ok: true,
      stats: [
        { label: "Projects", value: projects },
        { label: "Skills", value: skills },
        { label: "Testimonials", value: testimonials },
        { label: "Certifications", value: certifications },
        { label: "Total messages", value: messages },
        { label: "Unread messages", value: unread },
      ],
    };
  } catch {
    return { ok: false, stats: [] };
  }
}

export default async function AnalyticsAdmin() {
  const { ok, stats } = await getCounts();

  return (
    <div>
      <PageHeader
        title="Analytics"
        description="Content and submission counters. Connect Google Analytics for traffic data."
      />

      {!ok && (
        <div className="mb-4 rounded-xl border border-amber-400/30 bg-amber-400/10 p-3 text-xs text-amber-200">
          Could not connect to MongoDB.
        </div>
      )}

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
        {stats.map((s) => (
          <div
            key={s.label}
            className="rounded-2xl border border-border bg-surface/40 p-5"
          >
            <p className="font-display text-3xl font-bold text-fg">{s.value}</p>
            <p className="mt-1 text-xs text-fg-muted">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="mt-6 rounded-2xl border border-dashed border-border bg-surface/30 p-6 text-sm text-fg-muted">
        For pageview and traffic analytics, add a Google Analytics measurement ID
        and render the GA script in the root layout. This panel already surfaces
        your live content and message counts from MongoDB.
      </div>
    </div>
  );
}
