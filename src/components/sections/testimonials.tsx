"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { Section } from "@/components/ui/section";
import { testimonials as seedTestimonials } from "@/lib/data/misc";
import type { Testimonial } from "@/lib/types";
import { cn } from "@/lib/utils";

export function Testimonials({
  testimonials = seedTestimonials,
}: {
  testimonials?: Testimonial[];
}) {
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState(0);
  const count = testimonials.length;

  const go = (next: number) => {
    setDir(next > index ? 1 : -1);
    setIndex((next + count) % count);
  };

  const current = testimonials[index];

  return (
    <Section
      id="testimonials"
      eyebrow="Testimonials"
      heading="What clients say"
      subheading="Feedback from the teams behind the products I've delivered."
    >
      <div className="relative mx-auto max-w-3xl">
        <Quote className="mx-auto mb-6 h-10 w-10 text-accent/40" />
        <div className="relative min-h-[220px] overflow-hidden sm:min-h-[180px]">
          <AnimatePresence mode="wait" custom={dir}>
            <motion.blockquote
              key={index}
              custom={dir}
              initial={{ opacity: 0, x: dir >= 0 ? 40 : -40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: dir >= 0 ? -40 : 40 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="text-center"
            >
              <p className="text-lg leading-relaxed text-fg sm:text-xl">
                &ldquo;{current.quote}&rdquo;
              </p>
              <footer className="mt-6">
                <p className="font-display font-semibold text-fg">
                  {current.client}
                </p>
                <p className="mt-1 text-sm text-fg-muted">{current.project}</p>
              </footer>
            </motion.blockquote>
          </AnimatePresence>
        </div>

        <div className="mt-8 flex items-center justify-center gap-4">
          <button
            onClick={() => go(index - 1)}
            aria-label="Previous testimonial"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-fg-muted transition-colors hover:border-accent hover:text-accent"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <div className="flex gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => go(i)}
                aria-label={`Go to testimonial ${i + 1}`}
                className={cn(
                  "h-2 rounded-full transition-all",
                  i === index ? "w-6 bg-accent" : "w-2 bg-border"
                )}
              />
            ))}
          </div>
          <button
            onClick={() => go(index + 1)}
            aria-label="Next testimonial"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-fg-muted transition-colors hover:border-accent hover:text-accent"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </Section>
  );
}
