# Afif Ahmed — Portfolio Website

A fast, minimalist developer portfolio built from [`dev_prd.md`](./dev_prd.md) (v1.1, single source of truth).

Live-ready **Track A** frontend with mock/seed content, structured so real data and the MongoDB-backed admin CMS can be dropped in without structural change.

## Tech Stack

- **Next.js 16.2.9** (App Router) · **TypeScript**
- **Tailwind CSS v4** · **Framer Motion** · **next-themes** (dark default + light)
- **react-icons** (skill/brand icons) · **lucide-react** (UI icons) · **sonner** (toasts)
- Request interception via **`src/proxy.ts`** (Next.js 16 renamed Middleware → Proxy)

## What's built (Track A)

- Single-page site: Hero, About (tabs), Skills (data-driven icon chips), dual-track Experience timeline, Projects grid, Education, Certifications, Testimonials carousel, Contact (Server Action + validation + quick actions).
- Dynamic case-study route: `/projects/[slug]` (Overview → Problem → Solution → Architecture → DB → API → Results → Lessons).
- Auth-gated `/dashboard` scaffold + `/login`, gated by `proxy.ts`.
- SEO: metadata/OpenGraph, `sitemap.xml`, `robots.txt`, PWA `manifest`, custom 404.

## Getting Started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run lint     # eslint
```

Copy `.env.example` → `.env.local` and fill in values as integrations are wired.

## Data / content

Seed content lives in `src/lib/data/` and mirrors the MongoDB collections in the
PRD (`projects`, `skills`, `testimonials`, `certifications`, etc.). Fields tagged
`(mock — verify before launch)` should be reviewed before the domain goes public
— see the checklist in §10 of the PRD.

## Remaining (per PRD)

- Wire MongoDB Atlas + Mongoose and NextAuth.js credentials provider.
- Implement dashboard CRUD, resume upload, message inbox.
- Connect contact Server Action to the `messages` collection + Resend/Nodemailer.
- Track B growth sections (Blog, Services, FAQ, Process, Tech Timeline, Open Source, Achievements, i18n).
