import { BadgeCheck, ExternalLink } from "lucide-react";
import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import {
  certifications as seedCerts,
  futureCertifications as seedFutureCerts,
} from "@/lib/data/misc";
import type { Certification } from "@/lib/types";
import { cn } from "@/lib/utils";

const statusStyles: Record<string, string> = {
  earned: "text-success",
  "in-progress": "text-accent-2",
  planned: "text-fg-muted",
};

export function Certifications({
  certifications = seedCerts,
  futureCertifications = seedFutureCerts,
}: {
  certifications?: Certification[];
  futureCertifications?: Certification[];
}) {
  return (
    <Section
      id="certifications"
      eyebrow="Certifications"
      heading="Certified and continually leveling up"
    >
      <div className="grid gap-6 lg:grid-cols-[1fr_1.4fr]">
        <div className="space-y-4">
          {certifications.map((cert) => (
            <Reveal key={cert.name}>
              <div className="rounded-2xl border border-accent/40 bg-accent-soft p-6">
                <div className="mb-3 flex items-center gap-2 text-success">
                  <BadgeCheck className="h-5 w-5" />
                  <span className="font-mono text-xs uppercase tracking-widest">
                    Earned
                  </span>
                </div>
                <p className="font-display text-lg font-semibold text-fg">
                  {cert.name}
                </p>
                <p className="mt-1 text-sm text-fg-muted">{cert.issuer}</p>
                {cert.verifyUrl && (
                  <a
                    href={cert.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:underline"
                  >
                    Verify <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="rounded-2xl border border-border bg-surface/40 p-6">
            <h3 className="mb-4 font-mono text-xs uppercase tracking-widest text-fg-muted">
              Future certifications — roadmap
            </h3>
            <div className="flex flex-wrap gap-2.5">
              {futureCertifications.map((cert) => (
                <div
                  key={cert.name}
                  className="flex items-center gap-2 rounded-full border border-border bg-background/40 px-3.5 py-2"
                >
                  <span className="text-sm text-fg">{cert.name}</span>
                  <span
                    className={cn(
                      "font-mono text-[10px] uppercase tracking-wide",
                      statusStyles[cert.status]
                    )}
                  >
                    {cert.status.replace("-", " ")}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
