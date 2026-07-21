"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { connectDB } from "@/lib/db/mongoose";
import {
  CertificationModel,
  MessageModel,
  ProjectModel,
  ResumeModel,
  SettingModel,
  SkillModel,
  TestimonialModel,
} from "@/lib/db/models";
import { assertAdmin } from "@/lib/admin-guard";
import { seedDatabase } from "@/lib/db/seed";

function revalidateAll() {
  revalidatePath("/", "layout");
  revalidatePath("/resume");
  revalidatePath("/dashboard", "layout");
}

function str(fd: FormData, key: string) {
  return String(fd.get(key) ?? "").trim();
}

function list(fd: FormData, key: string) {
  return str(fd, key)
    .split(/\r?\n|,/)
    .map((s) => s.trim())
    .filter(Boolean);
}

function slugify(input: string) {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/* ------------------------------------------------------------------ */
/*  Seed                                                              */
/* ------------------------------------------------------------------ */
export async function seedAction(force: boolean) {
  await assertAdmin();
  const result = await seedDatabase(force);
  revalidateAll();
  return result;
}

/* ------------------------------------------------------------------ */
/*  Projects                                                          */
/* ------------------------------------------------------------------ */
export async function saveProject(fd: FormData) {
  await assertAdmin();
  await connectDB();

  const id = str(fd, "id");
  const title = str(fd, "title");
  const slug = str(fd, "slug") || slugify(title);

  const repoLabels = list(fd, "repoLabels");
  const repoUrls = list(fd, "repoUrls");
  const repoLinks = repoLabels
    .map((label, i) => ({
      label: label.trim(),
      url: (repoUrls[i] ?? "").trim(),
    }))
    .filter((r) => r.label && r.url);

  const data = {
    slug,
    title,
    type: str(fd, "type"),
    description: str(fd, "description"),
    tech: list(fd, "tech"),
    liveUrl: str(fd, "liveUrl") || undefined,
    liveLabel: str(fd, "liveUrl") ? str(fd, "liveLabel") || "Live" : undefined,
    image: str(fd, "image") || undefined,
    featured: fd.get("featured") === "on",
    order: Number(str(fd, "order")) || 0,
    repoLinks,
    caseStudy: {
      overview: str(fd, "overview"),
      problem: str(fd, "problem"),
      solution: str(fd, "solution"),
      architecture: str(fd, "architecture"),
      databaseDesign: str(fd, "databaseDesign"),
      apiDesign: str(fd, "apiDesign"),
      results: list(fd, "results"),
      lessons: list(fd, "lessons"),
      screenshots: [],
    },
  };

  let savedId: string;
  if (id) {
    await ProjectModel.findByIdAndUpdate(id, data, { runValidators: true });
    savedId = id;
  } else {
    const doc = await ProjectModel.create(data);
    savedId = String(doc._id);
  }
  revalidateAll();
  redirect(`/dashboard/projects/${savedId}?saved=1`);
}

export async function deleteProject(fd: FormData) {
  await assertAdmin();
  await connectDB();
  await ProjectModel.findByIdAndDelete(str(fd, "id"));
  revalidateAll();
}

/* ------------------------------------------------------------------ */
/*  Testimonials                                                      */
/* ------------------------------------------------------------------ */
export async function saveTestimonial(fd: FormData) {
  await assertAdmin();
  await connectDB();
  const id = str(fd, "id");
  const data = {
    client: str(fd, "client"),
    designation: str(fd, "designation") || undefined,
    project: str(fd, "project"),
    quote: str(fd, "quote"),
    order: Number(str(fd, "order")) || 0,
  };
  if (id) await TestimonialModel.findByIdAndUpdate(id, data);
  else await TestimonialModel.create(data);
  revalidateAll();
}

export async function deleteTestimonial(fd: FormData) {
  await assertAdmin();
  await connectDB();
  await TestimonialModel.findByIdAndDelete(str(fd, "id"));
  revalidateAll();
}

/* ------------------------------------------------------------------ */
/*  Skills                                                            */
/* ------------------------------------------------------------------ */
export async function saveSkill(fd: FormData) {
  await assertAdmin();
  await connectDB();
  const id = str(fd, "id");
  const data = {
    name: str(fd, "name"),
    slug: str(fd, "slug"),
    category: str(fd, "category"),
    color: str(fd, "color") || "#8b7cf6",
    order: Number(str(fd, "order")) || 0,
  };
  if (id) await SkillModel.findByIdAndUpdate(id, data);
  else await SkillModel.create(data);
  revalidateAll();
}

export async function deleteSkill(fd: FormData) {
  await assertAdmin();
  await connectDB();
  await SkillModel.findByIdAndDelete(str(fd, "id"));
  revalidateAll();
}

/* ------------------------------------------------------------------ */
/*  Certifications                                                    */
/* ------------------------------------------------------------------ */
export async function saveCertification(fd: FormData) {
  await assertAdmin();
  await connectDB();
  const id = str(fd, "id");
  const data = {
    name: str(fd, "name"),
    issuer: str(fd, "issuer"),
    verifyUrl: str(fd, "verifyUrl") || undefined,
    status: (str(fd, "status") || "planned") as
      | "earned"
      | "in-progress"
      | "planned",
    order: Number(str(fd, "order")) || 0,
  };
  if (id) await CertificationModel.findByIdAndUpdate(id, data);
  else await CertificationModel.create(data);
  revalidateAll();
}

export async function deleteCertification(fd: FormData) {
  await assertAdmin();
  await connectDB();
  await CertificationModel.findByIdAndDelete(str(fd, "id"));
  revalidateAll();
}

/* ------------------------------------------------------------------ */
/*  Resume                                                            */
/* ------------------------------------------------------------------ */
export async function saveResume(fd: FormData) {
  await assertAdmin();
  await connectDB();
  const url = str(fd, "url");
  const label = str(fd, "label") || "Resume";
  if (!url) return;
  await ResumeModel.updateMany({}, { active: false });
  await ResumeModel.create({ url, label, active: true });
  revalidateAll();
}

/* ------------------------------------------------------------------ */
/*  Messages                                                          */
/* ------------------------------------------------------------------ */
export async function toggleMessageRead(fd: FormData) {
  await assertAdmin();
  await connectDB();
  const id = str(fd, "id");
  const read = fd.get("read") === "true";
  await MessageModel.findByIdAndUpdate(id, { read: !read });
  revalidatePath("/dashboard/messages");
  revalidatePath("/dashboard");
}

export async function deleteMessage(fd: FormData) {
  await assertAdmin();
  await connectDB();
  await MessageModel.findByIdAndDelete(str(fd, "id"));
  revalidatePath("/dashboard/messages");
  revalidatePath("/dashboard");
}

/* ------------------------------------------------------------------ */
/*  SEO settings                                                      */
/* ------------------------------------------------------------------ */
export async function saveSeo(fd: FormData) {
  await assertAdmin();
  await connectDB();
  const value = {
    title: str(fd, "title"),
    description: str(fd, "description"),
  };
  await SettingModel.findOneAndUpdate(
    { key: "seo" },
    { key: "seo", value },
    { upsert: true, new: true }
  );
  revalidateAll();
}
