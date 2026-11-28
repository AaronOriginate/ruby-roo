"use client";

import { cn } from "@/lib/utils";

interface TestimonialBlockProps {
  /** The testimonial text */
  quote: string;
  /** Who said it */
  attribution?: string;
  /** Their role/company */
  role?: string;
  className?: string;
}

export function TestimonialBlock({
  quote,
  attribution,
  role,
  className,
}: TestimonialBlockProps) {
  return (
    <blockquote className={cn("relative", className)} data-reveal>
      {/* Oversized quotation mark */}
      <span
        className={cn(
          "absolute -top-8 -left-4 font-[family-name:var(--font-display)]",
          "text-[8rem] leading-none",
          "text-[var(--accent)] opacity-15",
          "pointer-events-none select-none"
        )}
        aria-hidden="true"
      >
        {"\u201C"}
      </span>

      {/* Quote text */}
      <p
        className={cn(
          "relative z-10 font-[family-name:var(--font-display)] italic font-normal",
          "text-[clamp(1.25rem,2.5vw,1.75rem)]",
          "leading-relaxed text-[var(--text-on-dark)]"
        )}
      >
        {quote}
      </p>

      {/* Attribution */}
      {(attribution || role) && (
        <footer className="mt-6 relative z-10">
          {attribution && (
            <cite className="not-italic font-semibold text-sm text-[var(--text-on-dark-muted)]">
              {attribution}
            </cite>
          )}
          {role && (
            <span className="block text-sm text-[var(--text-on-dark-subtle)] mt-1">
              {role}
            </span>
          )}
        </footer>
      )}
    </blockquote>
  );
}
