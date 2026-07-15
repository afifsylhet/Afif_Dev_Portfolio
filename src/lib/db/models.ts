import mongoose, { Schema, model, models, type InferSchemaType } from "mongoose";

/* ------------------------------------------------------------------ */
/*  Projects                                                           */
/* ------------------------------------------------------------------ */
const repoLinkSchema = new Schema(
  {
    label: { type: String, required: true },
    url: { type: String, required: true },
  },
  { _id: false }
);

const caseStudySchema = new Schema(
  {
    overview: { type: String, default: "" },
    problem: { type: String, default: "" },
    solution: { type: String, default: "" },
    architecture: { type: String, default: "" },
    databaseDesign: { type: String, default: "" },
    apiDesign: { type: String, default: "" },
    results: { type: [String], default: [] },
    lessons: { type: [String], default: [] },
    screenshots: {
      type: [{ src: String, caption: String }],
      default: [],
    },
  },
  { _id: false }
);

const projectSchema = new Schema(
  {
    slug: { type: String, required: true, unique: true },
    title: { type: String, required: true },
    type: { type: String, required: true },
    description: { type: String, default: "" },
    tech: { type: [String], default: [] },
    repoLinks: { type: [repoLinkSchema], default: [] },
    liveUrl: { type: String },
    liveLabel: { type: String },
    featured: { type: Boolean, default: false },
    image: { type: String },
    order: { type: Number, default: 0 },
    caseStudy: { type: caseStudySchema, default: () => ({}) },
  },
  { timestamps: true }
);

/* ------------------------------------------------------------------ */
/*  Testimonials                                                       */
/* ------------------------------------------------------------------ */
const testimonialSchema = new Schema(
  {
    client: { type: String, required: true },
    designation: { type: String },
    project: { type: String, default: "" },
    quote: { type: String, required: true },
    mock: { type: Boolean, default: false },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

/* ------------------------------------------------------------------ */
/*  Skills                                                             */
/* ------------------------------------------------------------------ */
const skillSchema = new Schema(
  {
    name: { type: String, required: true },
    slug: { type: String, required: true },
    category: { type: String, required: true },
    color: { type: String, default: "#8b7cf6" },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

/* ------------------------------------------------------------------ */
/*  Certifications                                                     */
/* ------------------------------------------------------------------ */
const certificationSchema = new Schema(
  {
    name: { type: String, required: true },
    issuer: { type: String, default: "" },
    verifyUrl: { type: String },
    status: {
      type: String,
      enum: ["earned", "in-progress", "planned"],
      default: "planned",
    },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

/* ------------------------------------------------------------------ */
/*  Messages (contact form)                                           */
/* ------------------------------------------------------------------ */
const messageSchema = new Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true },
    subject: { type: String, default: "" },
    body: { type: String, required: true },
    read: { type: Boolean, default: false },
  },
  { timestamps: true }
);

/* ------------------------------------------------------------------ */
/*  Resume (single active record)                                      */
/* ------------------------------------------------------------------ */
const resumeSchema = new Schema(
  {
    url: { type: String, required: true },
    label: { type: String, default: "Resume" },
    active: { type: Boolean, default: true },
  },
  { timestamps: true }
);

/* ------------------------------------------------------------------ */
/*  Settings (SEO + analytics counters, single doc keyed by `key`)     */
/* ------------------------------------------------------------------ */
const settingSchema = new Schema(
  {
    key: { type: String, required: true, unique: true },
    value: { type: Schema.Types.Mixed },
  },
  { timestamps: true }
);

export type ProjectDoc = InferSchemaType<typeof projectSchema>;
export type TestimonialDoc = InferSchemaType<typeof testimonialSchema>;
export type SkillDoc = InferSchemaType<typeof skillSchema>;
export type CertificationDoc = InferSchemaType<typeof certificationSchema>;
export type MessageDoc = InferSchemaType<typeof messageSchema>;
export type ResumeDoc = InferSchemaType<typeof resumeSchema>;
export type SettingDoc = InferSchemaType<typeof settingSchema>;

export const ProjectModel =
  models.Project || model("Project", projectSchema);
export const TestimonialModel =
  models.Testimonial || model("Testimonial", testimonialSchema);
export const SkillModel = models.Skill || model("Skill", skillSchema);
export const CertificationModel =
  models.Certification || model("Certification", certificationSchema);
export const MessageModel = models.Message || model("Message", messageSchema);
export const ResumeModel = models.Resume || model("Resume", resumeSchema);
export const SettingModel = models.Setting || model("Setting", settingSchema);

export { mongoose };
