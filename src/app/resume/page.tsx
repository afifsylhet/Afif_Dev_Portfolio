import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Download, FileText } from "lucide-react";
import { getResumeUrl } from "@/lib/db/queries";
import { profile } from "@/lib/data/profile";
import { RESUME_DOWNLOAD_FILENAME } from "@/lib/resume";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Resume",
  description: `Download or view ${profile.name}'s resume — Full-Stack Developer (React, Next.js, Node.js, Go).`,
  robots: { index: true, follow: true },
};

export default async function ResumePage() {
  const pdfUrl = await getResumeUrl();

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-10 border-b border-border bg-background/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-4 px-6 py-4 lg:px-12">
          <div className="flex min-w-0 items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm text-fg-muted transition-colors hover:text-accent"
            >
              <ArrowLeft className="h-4 w-4 shrink-0" />
              Back to portfolio
            </Link>
            <span className="hidden h-4 w-px bg-border sm:block" aria-hidden />
            <div className="hidden min-w-0 sm:block">
              <p className="truncate font-display text-sm font-semibold text-fg">
                {profile.name}
              </p>
              <p className="truncate text-xs text-fg-muted">{profile.role}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Button
              href={pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="secondary"
              size="sm"
            >
              <FileText className="h-4 w-4" />
              Open PDF
            </Button>
            <Button href={pdfUrl} download={RESUME_DOWNLOAD_FILENAME} size="sm">
              <Download className="h-4 w-4" />
              Download PDF
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1200px] px-6 py-6 lg:px-12 lg:py-8">
        <div className="overflow-hidden rounded-2xl border border-border bg-surface shadow-lg">
          <object
            data={pdfUrl}
            type="application/pdf"
            className="h-[calc(100vh-9rem)] min-h-[32rem] w-full bg-white"
            aria-label={`${profile.name} resume PDF`}
          >
            <div className="flex flex-col items-center justify-center gap-4 px-6 py-16 text-center">
              <FileText className="h-12 w-12 text-accent" />
              <p className="max-w-md text-sm text-fg-muted">
                Your browser cannot display the PDF inline. Open or download the
                file using the buttons above.
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                <Button href={pdfUrl} target="_blank" rel="noopener noreferrer">
                  Open PDF in new tab
                </Button>
                <Button
                  href={pdfUrl}
                  download={RESUME_DOWNLOAD_FILENAME}
                  variant="secondary"
                >
                  Download PDF
                </Button>
              </div>
            </div>
          </object>
        </div>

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
          Direct PDF:{" "}
          <a href={pdfUrl} className="text-accent hover:underline">
            {pdfUrl}
          </a>
        </p>
      </main>
    </div>
  );
}
