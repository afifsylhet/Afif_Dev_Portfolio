import type { Metadata } from "next";
import { Download, ExternalLink } from "lucide-react";
import { Navbar } from "@/components/layout/navbar";
import { getResumeUrl } from "@/lib/db/queries";
import { profile } from "@/lib/data/profile";
import { RESUME_DOWNLOAD_PATH } from "@/lib/resume";
import { resolveResumeUrls } from "@/lib/resume-url";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Resume",
  description: `Download or view ${profile.name}'s resume — Full-Stack Developer (React, Next.js, Node.js, Go).`,
  robots: { index: true, follow: true },
};

export default async function ResumePage() {
  const sourceUrl = await getResumeUrl();
  const resume = resolveResumeUrls(sourceUrl);

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-background pt-16">
        <header className="sticky top-16 z-10 border-b border-border bg-background/90 backdrop-blur-md">
          <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-4 px-6 py-4 lg:px-12">
            <div className="min-w-0">
              <p className="truncate font-display text-sm font-semibold text-fg">
                {profile.name}
              </p>
              <p className="truncate text-xs text-fg-muted">{profile.role}</p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Button
                href={resume.openUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="secondary"
                size="sm"
              >
                <ExternalLink className="h-4 w-4" />
                Open PDF
              </Button>
              <Button
                href={RESUME_DOWNLOAD_PATH}
                target="_blank"
                rel="noopener noreferrer"
                size="sm"
              >
                <Download className="h-4 w-4" />
                Download PDF
              </Button>
            </div>
          </div>
        </header>

        <main className="mx-auto max-w-[1200px] px-6 py-6 lg:px-12 lg:py-8">
          <div className="overflow-hidden rounded-2xl border border-border bg-surface shadow-lg">
            <iframe
              src={resume.embedUrl}
              title={`${profile.name} resume`}
              className="h-[calc(100vh-12rem)] min-h-[32rem] w-full bg-white"
              allow="autoplay"
              loading="lazy"
            />
          </div>

          {resume.isGoogleDrive && (
            <p className="mt-4 text-center text-xs text-fg-muted">
              Resume hosted on Google Drive. If the preview does not load, set sharing
              to <strong className="text-fg">Anyone with the link can view</strong>,
              then use Open or Download above.
            </p>
          )}

          <p className="mt-4 text-center text-xs text-fg-muted">
            Markdown version available at{" "}
            <a
              href="/resume_of_afif.md"
              className="text-accent hover:underline"
              download
            >
              resume_of_afif.md
            </a>
            {" · "}
            Resume link:{" "}
            <a
              href={resume.openUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:underline"
            >
              {resume.openUrl}
            </a>
          </p>
        </main>
      </div>
    </>
  );
}
