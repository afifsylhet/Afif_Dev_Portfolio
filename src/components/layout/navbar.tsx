"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Download, FileText, LogIn, Menu, X } from "lucide-react";
import { navLinks } from "@/lib/data/nav";
import { profile } from "@/lib/data/profile";
import { RESUME_DOWNLOAD_FILENAME, RESUME_VIEW_PATH } from "@/lib/resume";
import { ThemeToggle } from "./theme-toggle";
import { cn } from "@/lib/utils";

export function Navbar({
  resumePdfUrl = profile.resumeUrl,
}: {
  resumePdfUrl?: string;
}) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("#home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = navLinks.map((l) => l.href.slice(1));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "border-b border-border bg-background/80 backdrop-blur-md"
          : "border-b border-transparent"
      )}
    >
      <nav className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-6 lg:px-12">
        <Link
          href="#home"
          onClick={() => setOpen(false)}
          className="font-display text-lg font-bold tracking-tight text-fg"
        >
          {profile.name}
        </Link>

        <ul className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={cn(
                  "relative rounded-full px-3 py-2 text-sm transition-colors",
                  active === link.href
                    ? "text-accent"
                    : "text-fg-muted hover:text-fg"
                )}
              >
                {link.label}
                {active === link.href && (
                  <span className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-accent" />
                )}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <div className="hidden items-center gap-2 sm:flex">
            <Link
              href={RESUME_VIEW_PATH}
              className="inline-flex h-9 items-center gap-2 rounded-full border border-border px-4 text-sm text-fg-muted transition-colors hover:border-accent hover:text-accent"
            >
              <FileText className="h-4 w-4" />
              Resume
            </Link>
            <a
              href={resumePdfUrl}
              download={RESUME_DOWNLOAD_FILENAME}
              aria-label="Download resume"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-fg-muted transition-colors hover:border-accent hover:text-accent"
            >
              <Download className="h-4 w-4" />
            </a>
          </div>
          <ThemeToggle />
          <Link
            href="/dashboard"
            aria-label="Admin login"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-fg-muted transition-colors hover:border-accent hover:text-accent"
          >
            <LogIn className="h-4 w-4" />
          </Link>
          <button
            type="button"
            aria-label="Open menu"
            onClick={() => setOpen((v) => !v)}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-fg-muted lg:hidden"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="fixed inset-0 top-16 z-40 bg-background/95 backdrop-blur-md lg:hidden">
          <ul className="flex flex-col gap-1 px-6 py-6">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-4 py-3 text-lg text-fg-muted transition-colors hover:bg-surface hover:text-accent"
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li className="mt-4">
              <Link
                href={RESUME_VIEW_PATH}
                onClick={() => setOpen(false)}
                className="flex items-center gap-2 rounded-lg px-4 py-3 text-lg text-accent"
              >
                <FileText className="h-5 w-5" /> Resume
              </Link>
              <a
                href={resumePdfUrl}
                download={RESUME_DOWNLOAD_FILENAME}
                className="flex items-center gap-2 rounded-lg px-4 py-3 text-lg text-fg-muted"
              >
                <Download className="h-5 w-5" /> Download Resume
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
