import { connectDB } from "./mongoose";
import {
  CertificationModel,
  ProjectModel,
  ResumeModel,
  SkillModel,
  TestimonialModel,
} from "./models";
import { projects as seedProjects } from "@/lib/data/projects";
import { skills as seedSkills } from "@/lib/data/skills";
import {
  certifications as seedCerts,
  futureCertifications as seedFutureCerts,
  testimonials as seedTestimonials,
} from "@/lib/data/misc";
import { profile } from "@/lib/data/profile";

export interface SeedResult {
  projects: number;
  skills: number;
  testimonials: number;
  certifications: number;
  resume: number;
}

/**
 * Populate empty collections from the seed data. By default it only seeds
 * collections that are currently empty (non-destructive). Pass `force: true`
 * to wipe and reseed everything.
 */
export async function seedDatabase(force = false): Promise<SeedResult> {
  await connectDB();
  const result: SeedResult = {
    projects: 0,
    skills: 0,
    testimonials: 0,
    certifications: 0,
    resume: 0,
  };

  // Projects
  if (force) await ProjectModel.deleteMany({});
  if (force || (await ProjectModel.estimatedDocumentCount()) === 0) {
    const docs = seedProjects.map((p, i) => ({ ...p, order: i }));
    await ProjectModel.insertMany(docs);
    result.projects = docs.length;
  }

  // Skills
  if (force) await SkillModel.deleteMany({});
  if (force || (await SkillModel.estimatedDocumentCount()) === 0) {
    const docs = seedSkills.map((s, i) => ({ ...s, order: i }));
    await SkillModel.insertMany(docs);
    result.skills = docs.length;
  }

  // Testimonials
  if (force) await TestimonialModel.deleteMany({});
  if (force || (await TestimonialModel.estimatedDocumentCount()) === 0) {
    const docs = seedTestimonials.map((t, i) => ({ ...t, order: i }));
    await TestimonialModel.insertMany(docs);
    result.testimonials = docs.length;
  }

  // Certifications (earned + future)
  if (force) await CertificationModel.deleteMany({});
  if (force || (await CertificationModel.estimatedDocumentCount()) === 0) {
    const all = [...seedCerts, ...seedFutureCerts].map((c, i) => ({
      ...c,
      order: i,
    }));
    await CertificationModel.insertMany(all);
    result.certifications = all.length;
  }

  // Resume
  if (force) await ResumeModel.deleteMany({});
  if (force || (await ResumeModel.estimatedDocumentCount()) === 0) {
    await ResumeModel.create({
      url: profile.resumeUrl,
      label: "Resume",
      active: true,
    });
    result.resume = 1;
  }

  return result;
}
