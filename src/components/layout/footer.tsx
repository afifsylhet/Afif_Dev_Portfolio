"use client";

import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { navLinks, sectionPath } from "@/lib/data/nav";
import { profile } from "@/lib/data/profile";
import { SocialIcons } from "./social-icons";

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface/40">
      <div className="mx-auto grid max-w-[1200px] gap-8 px-6 py-10 lg:grid-cols-3 lg:px-12">
        <div className="max-w-sm">
          <p className="font-display text-lg font-bold text-fg">{profile.name}</p>
          <p className="mt-3 text-sm leading-relaxed text-fg-muted">
            Full-stack developer shipping web, mobile and desktop products — with
            13+ years of operational experience behind every build.
          </p>
          <SocialIcons className="mt-5" />
        </div>

        <div>
          <p className="mb-4 font-mono text-xs uppercase tracking-widest text-fg-muted">
            Navigate
          </p>
          <ul className="grid grid-cols-2 gap-2">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm text-fg-muted transition-colors hover:text-accent"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="mb-4 font-mono text-xs uppercase tracking-widest text-fg-muted">
            Get in touch
          </p>
          <a
            href={`mailto:${profile.email}`}
            className="block text-sm text-fg-muted transition-colors hover:text-accent"
          >
            {profile.email}
          </a>
          <p className="mt-2 text-sm text-fg-muted">{profile.location}</p>
          <Link
            href={sectionPath("home")}
            className="mt-5 inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm text-fg-muted transition-colors hover:border-accent hover:text-accent"
          >
            <ArrowUp className="h-4 w-4" /> Back to top
          </Link>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="mx-auto flex max-w-[1200px] flex-col items-center justify-between gap-2 px-6 py-6 text-xs text-fg-muted sm:flex-row lg:px-12">
          <p>
            © {new Date().getFullYear()} {profile.name}. All rights reserved.
          </p>
          <p className="font-mono">Built with Next.js · Tailwind · Framer Motion</p>
        </div>
      </div>
    </footer>
  );
}
