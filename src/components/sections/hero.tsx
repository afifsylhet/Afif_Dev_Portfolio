"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Download, FileText, Mail, MapPin, Sparkles } from "lucide-react";
import { sectionPath } from "@/lib/data/nav";
import { profile } from "@/lib/data/profile";
import { RESUME_DOWNLOAD_PATH, RESUME_VIEW_PATH } from "@/lib/resume";
import { Button } from "@/components/ui/button";
import { SkillIcon } from "@/components/ui/skill-icon";

const floatingIcons = [
  { slug: "react", top: "14%", left: "6%", delay: "0s" },
  { slug: "nextdotjs", top: "26%", right: "8%", delay: "1.5s" },
  { slug: "go", bottom: "20%", left: "10%", delay: "3s" },
  { slug: "mongodb", bottom: "14%", right: "12%", delay: "2s" },
];

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[92vh] items-center overflow-hidden pt-16"
    >
      {/* Background blobs */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/4 top-1/4 h-72 w-72 -translate-x-1/2 rounded-full bg-accent/25 blur-[100px] animate-blob" />
        <div className="absolute right-1/4 top-1/3 h-72 w-72 translate-x-1/2 rounded-full bg-accent-2/20 blur-[100px] animate-blob [animation-delay:5s]" />
        <div className="absolute inset-0 bg-grid opacity-[0.5]" />
      </div>

      {/* Floating tech icons */}
      {floatingIcons.map((f) => (
        <div
          key={f.slug}
          className="pointer-events-none absolute hidden animate-float opacity-[0.18] lg:block"
          style={{
            top: f.top,
            left: f.left,
            right: f.right,
            bottom: f.bottom,
            animationDelay: f.delay,
          }}
        >
          <SkillIcon slug={f.slug} className="h-14 w-14" />
        </div>
      ))}

      <div className="mx-auto w-full max-w-[1200px] px-6 lg:px-12">
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            {profile.available && (
              <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-surface/60 px-3 py-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.15em] text-fg-muted">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-success" />
                </span>
                {profile.eyebrow}
              </span>
            )}

            <h1 className="text-4xl font-bold leading-[1.08] text-fg sm:text-5xl lg:text-6xl">
              Full-Stack Developer building{" "}
              <span className="text-gradient">fast, reliable products</span> —
              backed by 13 years running operations at global institutions.
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-fg-muted sm:text-lg">
              {profile.subheading}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
              {profile.stats.map((s) => (
                <div key={s.label} className="flex items-baseline gap-2">
                  <span className="font-display text-2xl font-bold text-accent">
                    {s.value}
                  </span>
                  <span className="text-sm text-fg-muted">{s.label}</span>
                </div>
              ))}
            </div>

            <div className="mt-9 flex flex-wrap gap-3">
              <Button href={sectionPath("contact")}>
                Hire Me <ArrowRight className="h-4 w-4" />
              </Button>
              <Button href={sectionPath("projects")} variant="secondary">
                View Projects
              </Button>
              <Button href={RESUME_VIEW_PATH} variant="secondary">
                <FileText className="h-4 w-4" /> View Resume
              </Button>
              <a
                href={RESUME_DOWNLOAD_PATH}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-border bg-transparent px-6 text-sm font-medium text-fg transition-all duration-150 hover:border-accent hover:text-accent hover:-translate-y-0.5"
              >
                <Download className="h-4 w-4" /> Download PDF
              </a>
              <Button href={sectionPath("contact")} variant="ghost">
                <Mail className="h-4 w-4" /> Contact Me
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
            className="relative mx-auto w-full max-w-[22rem] lg:max-w-[26rem]"
          >
            {/* Glow */}
            <div className="absolute -inset-4 -z-10 rounded-[2.5rem] bg-gradient-to-br from-accent/35 via-accent-2/20 to-transparent blur-3xl" />

            {/* Portrait frame — cropped, not the full landscape photo */}
            <div className="group relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-border bg-surface shadow-xl">
              <Image
                src={profile.photo}
                alt={`${profile.name} — ${profile.role}`}
                fill
                priority
                sizes="(max-width: 1024px) 22rem, 26rem"
                className="object-cover object-[60%_28%] transition-transform duration-500 group-hover:scale-105"
              />

              {/* Readability gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

              {/* Accent ring */}
              <div className="pointer-events-none absolute inset-0 rounded-[2rem] ring-1 ring-inset ring-white/10" />

              {/* Name plate */}
              <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3">
                <div>
                  <p className="font-display text-lg font-semibold text-white">
                    {profile.name}
                  </p>
                  <p className="flex items-center gap-1.5 text-xs text-white/80">
                    <MapPin className="h-3 w-3" />
                    {profile.location}
                  </p>
                </div>
              </div>
            </div>

            {/* Floating badge — top left */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="absolute -left-4 top-6 hidden items-center gap-2 rounded-2xl border border-border bg-surface/90 px-3.5 py-2.5 shadow-lg backdrop-blur sm:flex"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-accent-soft text-accent">
                <Sparkles className="h-4 w-4" />
              </span>
              <div className="leading-tight">
                <p className="font-display text-sm font-bold text-fg">20+</p>
                <p className="text-[11px] text-fg-muted">Projects shipped</p>
              </div>
            </motion.div>

            {/* Floating badge — bottom right */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.65 }}
              className="absolute -right-4 bottom-16 hidden items-center gap-2 rounded-2xl border border-border bg-surface/90 px-3.5 py-2.5 shadow-lg backdrop-blur sm:flex"
            >
              <div className="flex -space-x-1">
                {["react", "nextdotjs", "go"].map((slug) => (
                  <span
                    key={slug}
                    className="flex h-7 w-7 items-center justify-center rounded-full border border-border bg-background"
                  >
                    <SkillIcon slug={slug} className="h-4 w-4" />
                  </span>
                ))}
              </div>
              <p className="text-[11px] font-medium text-fg-muted">Core stack</p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
