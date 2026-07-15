import { connectDB } from "./mongoose";
import {
  CertificationModel,
  MessageModel,
  ProjectModel,
  ResumeModel,
  SkillModel,
  TestimonialModel,
} from "./models";
import { seedDatabase } from "./seed";

/** Seed empty collections once so dashboard CRUD works on first visit. */
export async function ensureDbSeeded() {
  try {
    await connectDB();
    const [projects, skills, testimonials, certifications] = await Promise.all([
      ProjectModel.estimatedDocumentCount(),
      SkillModel.estimatedDocumentCount(),
      TestimonialModel.estimatedDocumentCount(),
      CertificationModel.estimatedDocumentCount(),
    ]);

    if (
      projects === 0 &&
      skills === 0 &&
      testimonials === 0 &&
      certifications === 0
    ) {
      await seedDatabase(false);
      return { seeded: true };
    }

    return { seeded: false };
  } catch {
    return { seeded: false, error: true };
  }
}

export async function getDbStatus() {
  try {
    await connectDB();
    const [projects, skills, testimonials, certifications, messages, unread, resume] =
      await Promise.all([
        ProjectModel.estimatedDocumentCount(),
        SkillModel.estimatedDocumentCount(),
        TestimonialModel.estimatedDocumentCount(),
        CertificationModel.estimatedDocumentCount(),
        MessageModel.estimatedDocumentCount(),
        MessageModel.countDocuments({ read: false }),
        ResumeModel.findOne({ active: true }).lean(),
      ]);
    return {
      ok: true,
      projects,
      skills,
      testimonials,
      certifications,
      messages,
      unread,
      hasResume: Boolean(resume),
    };
  } catch {
    return { ok: false } as const;
  }
}
