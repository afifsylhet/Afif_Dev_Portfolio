import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "./reveal";

interface SectionProps {
  id: string;
  eyebrow: string;
  heading: string;
  subheading?: string;
  children: ReactNode;
  className?: string;
  containerClassName?: string;
}

export function Section({
  id,
  eyebrow,
  heading,
  subheading,
  children,
  className,
  containerClassName,
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn("scroll-mt-20 py-8 sm:py-12 lg:py-14", className)}
    >
      <div className={cn("mx-auto w-full max-w-[1200px] px-6 lg:px-12", containerClassName)}>
        <Reveal>
          <div className="mb-6 max-w-2xl sm:mb-8">
            <p className="mb-2 font-mono text-xs font-medium uppercase tracking-[0.2em] text-accent">
              {eyebrow}
            </p>
            <h2 className="text-2xl font-semibold text-fg sm:text-3xl lg:text-4xl">
              {heading}
            </h2>
            {subheading && (
              <p className="mt-3 text-base leading-relaxed text-fg-muted">
                {subheading}
              </p>
            )}
          </div>
        </Reveal>
        {children}
      </div>
    </section>
  );
}
