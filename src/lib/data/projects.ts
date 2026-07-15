import type { Project } from "@/lib/types";

// (mock — verify before launch: descriptions, repo/live links and case-study copy)
export const projects: Project[] = [
  {
    slug: "skillbridge",
    title: "SkillBridge",
    type: "Web app",
    description:
      "A platform connecting learners with mentors and structured learning paths to close real skill gaps.",
    tech: ["Next.js", "TypeScript", "Node.js", "MongoDB", "Tailwind CSS"],
    repoLinks: [
      { label: "Frontend", url: "https://github.com/afifahmed/skillbridge-web" },
      { label: "Backend", url: "https://github.com/afifahmed/skillbridge-api" },
    ],
    liveUrl: "https://skillbridge.example.com",
    liveLabel: "Live URL",
    featured: true,
    caseStudy: {
      overview:
        "SkillBridge pairs learners with vetted mentors and guides them through structured, outcome-based learning paths rather than scattered one-off lessons.",
      problem:
        "Learners struggle to turn generic tutorials into job-ready skills, and mentors lack a lightweight way to run structured, trackable programmes.",
      solution:
        "A matching engine plus a path builder lets mentors publish milestone-based tracks; learners enrol, submit work, and get feedback in a single place with progress tracking.",
      architecture:
        "Next.js App Router frontend talking to a REST API, with role-based access for learners, mentors and admins. Media assets served from a CDN; email notifications on milestone events.",
      databaseDesign:
        "MongoDB collections for users, mentorProfiles, paths, milestones, enrolments and submissions, with references between enrolments and milestone progress documents.",
      apiDesign:
        "REST endpoints grouped by resource (auth, mentors, paths, enrolments) with JWT auth, pagination on list endpoints and server-side validation on all writes.",
      results: [
        "Structured paths replaced ad-hoc mentoring threads",
        "Single dashboard for enrolment, submissions and feedback",
        "Reusable path templates cut mentor setup time",
      ],
      lessons: [
        "Modelling progress as its own collection kept the schema flexible",
        "Role-based routing early avoided permission rework later",
      ],
      screenshots: [],
    },
  },
  {
    slug: "estatein",
    title: "ESTATEIN",
    type: "Web app",
    description:
      "A property-listings and real-estate discovery platform with search, filtering and agent contact flows.",
    tech: ["React", "Next.js", "Node.js", "MongoDB", "Tailwind CSS"],
    repoLinks: [
      { label: "Frontend", url: "https://github.com/afifahmed/estatein-web" },
      { label: "Backend", url: "https://github.com/afifahmed/estatein-api" },
    ],
    liveUrl: "https://estatein.example.com",
    liveLabel: "Live URL",
    featured: true,
    caseStudy: {
      overview:
        "ESTATEIN helps buyers and renters discover properties with rich search, map-aware filtering and direct agent contact flows.",
      problem:
        "Property seekers waste time on listings that don't match their criteria and struggle to reach the right agent quickly.",
      solution:
        "A faceted search with filters for price, location, type and amenities, plus per-listing agent contact and enquiry capture.",
      architecture:
        "Next.js frontend with server-rendered listing pages for SEO, a Node.js API for search and enquiries, and image optimisation via a CDN.",
      databaseDesign:
        "Collections for listings, agents, enquiries and savedSearches, with geospatial indexing on listing coordinates for location queries.",
      apiDesign:
        "Search endpoint accepting composable query parameters, enquiry submission endpoint with rate limiting, and agent listing endpoints.",
      results: [
        "Fast, filterable discovery across the full catalogue",
        "Direct enquiry capture tied to each listing and agent",
        "SEO-friendly server-rendered detail pages",
      ],
      lessons: [
        "Geospatial indexes made location filtering practical at scale",
        "Server rendering the detail pages paid off for search visibility",
      ],
      screenshots: [],
    },
  },
  {
    slug: "dr-irshad-ali-hospital",
    title: "Dr. Irshad Ali Hospital",
    type: "Electron desktop app",
    description:
      "Desktop hospital management system covering appointments, doctor profiles and patient records.",
    tech: ["Electron", "React", "Node.js", "SQLite"],
    repoLinks: [
      { label: "Repository", url: "https://github.com/afifahmed/irshad-ali-hms" },
    ],
    featured: true,
    caseStudy: {
      overview:
        "A desktop hospital management system that replaced paper-based record keeping for appointments, doctors and patients.",
      problem:
        "The clinic tracked appointments and patient files on paper, making retrieval slow and error-prone with no reliable history.",
      solution:
        "An offline-first Electron desktop app with modules for appointments, doctor profiles and patient records, usable without a constant internet connection.",
      architecture:
        "Electron shell wrapping a React UI, with a local database for offline reliability and structured export/backup of records.",
      databaseDesign:
        "Local relational tables for patients, doctors, appointments and visits, with foreign-key relationships and indexed lookups by patient.",
      apiDesign:
        "Internal IPC layer between the renderer and main process for data access, with validation before every write.",
      results: [
        "Paper records fully replaced across the clinic",
        "Team onboarded to the system within a week",
        "Appointments, patient files and schedules unified in one place",
      ],
      lessons: [
        "Offline-first was non-negotiable for the clinic environment",
        "Keeping the data model simple made staff training fast",
      ],
      screenshots: [],
    },
  },
  {
    slug: "mcq-engine",
    title: "MCQ Engine",
    type: "React Native mobile app",
    description:
      "An MCQ-based assessment app for creating, running and scoring timed exams on mobile.",
    tech: ["React Native", "TypeScript", "Node.js", "MongoDB"],
    repoLinks: [
      { label: "Frontend", url: "https://github.com/afifahmed/mcq-engine-app" },
      { label: "Backend", url: "https://github.com/afifahmed/mcq-engine-api" },
    ],
    liveUrl: "https://play.google.com/store/apps/details?id=com.afifahmed.mcqengine",
    liveLabel: "Android early access",
    featured: true,
    caseStudy: {
      overview:
        "MCQ Engine lets educators create, run and score timed multiple-choice exams entirely from mobile.",
      problem:
        "Running reliable timed assessments for large groups on mobile is fiddly, with sync and scoring often breaking under load.",
      solution:
        "A React Native app with exam authoring, timed sessions, automatic scoring and result summaries, backed by a resilient sync layer.",
      architecture:
        "React Native client with a Node.js API; exams and submissions sync to the backend, with local buffering to survive flaky connectivity.",
      databaseDesign:
        "Collections for exams, questions, sessions and submissions, with per-session answer documents to support resumable attempts.",
      apiDesign:
        "Endpoints for exam CRUD, session start/finish and submission scoring, with idempotent submit handling.",
      results: [
        "Ran smoothly on the first real exam and every one since",
        "Automatic scoring removed manual grading effort",
        "Reliable timed sessions for large groups",
      ],
      lessons: [
        "Idempotent submissions prevented double-scoring on retries",
        "Local buffering kept the exam usable on weak networks",
      ],
      screenshots: [],
    },
  },
  {
    slug: "shimantik-erp",
    title: "Shimantik ERP (Backend)",
    type: "Backend service (multi-tenant SaaS)",
    description:
      "Multi-tenant ERP backend handling core business operations — inventory, records and reporting — for multiple client organizations from one codebase.",
    tech: ["Go", "Echo", "PostgreSQL", "GORM", "Docker"],
    repoLinks: [
      { label: "Backend", url: "https://github.com/afifahmed/shimantik-erp-api" },
    ],
    caseStudy: {
      overview:
        "A multi-tenant ERP backend that serves multiple client organisations — inventory, records and reporting — from a single codebase.",
      problem:
        "Maintaining a separate deployment per client is expensive; the business needed one system that isolates each tenant's data safely.",
      solution:
        "A Go/Echo service with tenant-scoped data access, shared business logic and per-tenant reporting, deployed as a single containerised service.",
      architecture:
        "Stateless Go API behind a reverse proxy, PostgreSQL with tenant isolation, and background jobs for report generation.",
      databaseDesign:
        "PostgreSQL schema with a tenant_id on core tables, enforced through query scoping and indexes, covering inventory, records and reporting entities.",
      apiDesign:
        "Versioned REST API with tenant resolution middleware, role-based authorisation and consistent error envelopes.",
      results: [
        "One codebase serves multiple client organisations",
        "Tenant-scoped data access keeps client data isolated",
        "Containerised deployment simplified operations",
      ],
      lessons: [
        "Enforcing tenant scoping at the data layer prevented leaks",
        "Go's performance kept reporting responsive under load",
      ],
      screenshots: [],
    },
  },
  {
    slug: "rtm-ma-o-shishu-hospital",
    title: "RTM Ma O Shishu Hospital",
    type: "Electron desktop app",
    description:
      "Desktop management system for a mother-and-child hospital, covering patients, staff and scheduling.",
    tech: ["Electron", "React", "Node.js", "SQLite"],
    repoLinks: [
      { label: "Repository", url: "https://github.com/afifahmed/rtm-hms" },
    ],
    caseStudy: {
      overview:
        "A desktop management system for a mother-and-child hospital, covering patients, staff and scheduling.",
      problem:
        "The hospital needed a reliable, always-available system to manage patients, staff and daily scheduling without depending on connectivity.",
      solution:
        "An Electron desktop app with patient, staff and scheduling modules designed for continuous daily use at the front desk and wards.",
      architecture:
        "Electron main/renderer split with a local database, structured backups, and a UI tuned for fast repetitive data entry.",
      databaseDesign:
        "Local relational tables for patients, staff, schedules and visits, with indexes tuned for daily lookup patterns.",
      apiDesign:
        "IPC-based data layer with validation and audit-friendly write logging.",
      results: [
        "Held up well under daily hospital use",
        "Unified patients, staff and scheduling in one place",
        "Clear communication and delivery from day one",
      ],
      lessons: [
        "Designing for repetitive data entry improved daily speed",
        "Regular backups were essential for a clinical setting",
      ],
      screenshots: [],
    },
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
