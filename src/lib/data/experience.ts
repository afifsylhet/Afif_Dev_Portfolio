import type { ExperienceItem } from "@/lib/types";

export const devExperience: ExperienceItem[] = [
  {
    period: "2022 – Present",
    role: "Contract Full-Stack Developer — Hybrid",
    org: "DR. IRSHAD ALI HOSPITAL, SYLHET, BANGLADESH",
    summary:
      "Bangladesh-based, serving internal clients in healthcare, education, and SaaS",
    current: true,
    highlights: [
      "End-to-end delivery: own database schema, REST API, and system architecture from client requirements through production deployment across 20+ shipped projects.",
      "Multi-tenant SaaS backend: built a TypeScript/Express + PostgreSQL ERP system serving multiple client organizations from a single codebase, enforcing tenant data isolation at the data layer.",
      "Offline-first systems: shipped Electron desktop hospital-management systems with local NeDB storage, adopted by clinical staff within one week of rollout with zero data-loss incidents.",
      "Security-first APIs: implemented JWT authentication, RBAC, and bcrypt-hashed credentials across all client applications, with server-side session validation on every protected route.",
      "Mobile reliability at scale: built a React Native exam engine with idempotent submission handling and local buffering, eliminating double-scoring and running clean from its first live exam onward.",
    ],
  },
];

export const opsExperience: ExperienceItem[] = [
  {
    period: "2021 – 2022",
    role: "Management Information System (MIS) Officer",
    org: "Humanitarian Response Programme (UNICEF-funded)",
  },
  {
    period: "2018 – 2021",
    role: "Finance & Administrative Officer",
    org: "National NGO, IOM-funded programme",
  },
  {
    period: "2018 – 2018",
    role: "Finance Officer",
    org: "National NGO, IOM-funded programme",
  },
  {
    period: "2014 – 2017",
    role: "Data Management Assistant",
    org: "Johns Hopkins University, Bangladesh Office",
  },
  {
    period: "2012 – 2014",
    role: "Data Management Assistant",
    org: "Shimantik",
  },
  {
    period: "2009 – 2012",
    role: "Graphic Designer and Data Entry Operator",
    org: "Nayeem Computer and Offset Press",
  },
];
