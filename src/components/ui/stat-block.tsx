"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface StatBlockProps {
  /** The target number to count up to */
  value: number;
  /** Suffix like "+", "%", "m" */
  suffix?: string;
  /** Prefix like "$", "GBP" */
  prefix?: string;
  /** Label below the number */
  label: string;
  /** Decimal places for the number */
  decimals?: number;
  /** Duration of count-up in seconds */
  duration?: number;
  className?: string;
}

export function StatBlock({
  value,
  suffix = "",
  prefix = "",
  label,
  decimals = 0,
  duration = 1.5,
  className,
}: StatBlockProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [displayValue, setDisplayValue] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    if (!ref.current || hasAnimated) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasAnimated(true);

          const prefersReduced =
            window.matchMedia("(prefers-reduced-motion: reduce)").matches;

          if (prefersReduced) {
            setDisplayValue(value);
            return;
          }

          const startTime = Date.now();
          const durationMs = duration * 1000;

          const animate = () => {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / durationMs, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setDisplayValue(eased * value);

            if (progress < 1) {
              requestAnimationFrame(animate);
            } else {
              setDisplayValue(value);
            }
          };

          requestAnimationFrame(animate);
          observer.disconnect();
        }
      },
      { rootMargin: "-50px" }
    );

    observer.observe(ref.current);

    return () => observer.disconnect();
  }, [value, duration, hasAnimated]);

  const formattedValue = displayValue.toFixed(decimals);

  return (
    <div ref={ref} className={cn("text-center", className)} data-reveal>
      <span
        className={cn(
          "block font-[family-name:var(--font-mono)] font-bold text-[var(--accent)]",
          "text-[clamp(2.5rem,5vw,4rem)]",
          "leading-none tracking-tight"
        )}
      >
        {prefix}
        {formattedValue}
        {suffix}
      </span>
      <span
        className={cn(
          "mt-2 block font-[family-name:var(--font-body)] text-sm font-normal",
          "uppercase tracking-wider text-[var(--text-on-dark-muted)]"
        )}
      >
        {label}
      </span>
    </div>
  );
}
