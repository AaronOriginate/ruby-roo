"use client";

import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

interface ServiceCardProps {
  /** Small uppercase label (e.g. "DONE FOR YOU") */
  label: string;
  /** Card title */
  title: string;
  /** Card body text */
  children: ReactNode;
  /** Visual emphasis level */
  emphasis?: "high" | "medium" | "low";
  className?: string;
}

export function ServiceCard({
  label,
  title,
  children,
  emphasis = "medium",
  className,
}: ServiceCardProps) {
  return (
    <div
      className={cn(
        "group relative rounded-lg p-8",
        "bg-[var(--bg-dark-surface)] border transition-all duration-300",
        "hover:-translate-y-1",
        emphasis === "high" && "border-[var(--border-dark-accent)] hover:border-[var(--accent)]",
        emphasis === "medium" && "border-[var(--border-dark)] hover:border-[var(--accent-glow)]",
        emphasis === "low" && "border-[var(--border-dark)] hover:border-[var(--border-dark-accent)]",
        className
      )}
      data-reveal
    >
      {/* Red accent line at top for high emphasis */}
      {emphasis === "high" && (
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-[var(--accent)] rounded-t-lg" />
      )}

      {/* Label */}
      <span
        className={cn(
          "block font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-[0.1em] mb-3",
          emphasis === "high" ? "text-[var(--accent)]" : "text-[var(--text-on-dark-subtle)]"
        )}
      >
        {label}
      </span>

      {/* Title */}
      <h3
        className={cn(
          "font-[family-name:var(--font-display)] text-xl font-bold mb-4",
          "text-[var(--text-on-dark)]"
        )}
      >
        {title}
      </h3>

      {/* Body */}
      <div className="text-[var(--text-on-dark-muted)] text-base leading-relaxed">
        {children}
      </div>

      {/* Subtle hover glow */}
      <div
        className={cn(
          "absolute inset-0 rounded-lg opacity-0 transition-opacity duration-300",
          "group-hover:opacity-100",
          "bg-[var(--accent-dim)] pointer-events-none"
        )}
      />
    </div>
  );
}
