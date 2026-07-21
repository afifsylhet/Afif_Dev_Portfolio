import { connectDB } from "./mongoose";
import {
  CertificationModel,
  ProjectModel,
  ResumeModel,
  SettingModel,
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
import type {
  Certification,
  Project,
  Skill,
  Testimonial,
} from "@/lib/types";

/** Strip Mongo internals, keep a plain serializable object with `id`. */
function serialize<T extends Record<string, unknown>>(doc: T & { _id?: unknown }) {
  const plain = JSON.parse(JSON.stringify(doc));
  if (plain._id) {
    plain.id = String(plain._id);
    delete plain._id;
  }
  delete plain.__v;
  delete plain.createdAt;
  delete plain.updatedAt;
  return plain;
}

/* ------------------------------------------------------------------ */
/*  Public reads (DB-first, seed fallback)                            */
/* ------------------------------------------------------------------ */

export async function getProjects(): Promise<Project[]> {
  try {
    await connectDB();
    const docs = await ProjectModel.find().sort({ order: 1, createdAt: 1 }).lean();
    if (docs.length > 0) return docs.map((d) => serialize(d) as Project);
  } catch {
    // fall through to seed
  }
  return seedProjects;
}

export async function getProjectBySlug(slug: string): Promise<Project | null> {
  try {
    await connectDB();
    const doc = await ProjectModel.findOne({ slug }).lean();
    if (doc) return serialize(doc) as Project;
  } catch {
    // fall through
  }
  return seedProjects.find((p) => p.slug === slug) ?? null;
}

/** Alias used by case-study routes */
export const getProject = getProjectBySlug;

export async function getSkills(): Promise<Skill[]> {
  try {
    await connectDB();
    const docs = await SkillModel.find().sort({ order: 1, createdAt: 1 }).lean();
    if (docs.length > 0) return docs.map((d) => serialize(d) as Skill);
  } catch {
    // fall through
  }
  return seedSkills;
}

export async function getTestimonials(): Promise<Testimonial[]> {
  try {
    await connectDB();
    const docs = await TestimonialModel.find()
      .sort({ order: 1, createdAt: 1 })
      .lean();
    if (docs.length > 0) return docs.map((d) => serialize(d) as Testimonial);
  } catch {
    // fall through
  }
  return seedTestimonials;
}

export async function getCertifications(): Promise<{
  earned: Certification[];
  future: Certification[];
}> {
  try {
    await connectDB();
    const docs = await CertificationModel.find()
      .sort({ order: 1, createdAt: 1 })
      .lean();
    if (docs.length > 0) {
      const all = docs.map((d) => serialize(d) as Certification);
      return {
        earned: all.filter((c) => c.status === "earned"),
        future: all.filter((c) => c.status !== "earned"),
      };
    }
  } catch {
    // fall through
  }
  return { earned: seedCerts, future: seedFutureCerts };
}

export async function getResumeUrl(): Promise<string> {
  try {
    await connectDB();
    const doc = await ResumeModel.findOne({ active: true })
      .sort({ updatedAt: -1 })
      .lean();
    if (doc?.url) return doc.url;
  } catch {
    // fall through
  }

  const envUrl = process.env.NEXT_PUBLIC_RESUME_URL?.trim();
  if (envUrl) return envUrl;

  return profile.resumeUrl;
}

export interface SeoSettings {
  title: string;
  description: string;
}

export async function getSeoSettings(): Promise<SeoSettings | null> {
  try {
    await connectDB();
    const doc = await SettingModel.findOne({ key: "seo" }).lean();
    const value = (doc?.value ?? null) as SeoSettings | null;
    if (value && (value.title || value.description)) return value;
  } catch {
    // fall through
  }
  return null;
}
