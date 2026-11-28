"use client";

import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

interface SectionWrapperProps {
  children: ReactNode;
  className?: string;
  /** Additional padding override */
  padding?: "none" | "sm" | "md" | "lg" | "xl";
  /** Max width constraint */
  maxWidth?: "sm" | "md" | "lg" | "xl" | "full";
  /** HTML id for scroll targeting */
  id?: string;
  /** Background variant */
  bg?: "primary" | "secondary" | "tertiary" | "dark" | "dark-surface" | "dark-elevated" | "light";
  /** Whether to apply scroll reveal (via data-reveal attribute for GSAP) */
  animate?: boolean;
}

const paddingMap = {
  none: "",
  sm: "py-12 md:py-16",
  md: "py-16 md:py-24",
  lg: "py-24 md:py-32",
  xl: "py-32 md:py-40",
};

const maxWidthMap = {
  sm: "max-w-3xl",
  md: "max-w-5xl",
  lg: "max-w-7xl",
  xl: "max-w-[1280px]",
  full: "max-w-none",
};

const bgMap = {
  primary: "bg-bg-dark",
  secondary: "bg-bg-dark-surface",
  tertiary: "bg-bg-dark-elevated",
  dark: "bg-bg-dark",
  "dark-surface": "bg-bg-dark-surface",
  "dark-elevated": "bg-bg-dark-elevated",
  light: "bg-bg-light",
};

export function SectionWrapper({
  children,
  className,
  padding = "lg",
  maxWidth = "xl",
  id,
  bg = "primary",
  animate = true,
}: SectionWrapperProps) {
  return (
    <section
      id={id}
      className={cn(bgMap[bg], paddingMap[padding], className)}
      {...(animate ? { "data-reveal": true } : {})}
    >
      <div
        className={cn(
          maxWidthMap[maxWidth],
          "mx-auto w-full px-5 md:px-10 lg:px-20"
        )}
      >
        {children}
      </div>
    </section>
  );
}
