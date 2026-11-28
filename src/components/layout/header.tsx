"use client";

import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { LogoWordmark } from "@/components/brand/logo-wordmark";
import { LogoIcon } from "@/components/brand/logo-icon";

const navItems = [
  { label: "Education", href: "#education-pathway" },
  { label: "Strategy", href: "#strategy-pathway" },
  { label: "How We Work", href: "#how-we-work" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50",
          "transition-all duration-[400ms] ease-[cubic-bezier(0.4,0,0.2,1)]",
          scrolled
            ? "py-4 px-5 md:px-10 lg:px-20 bg-[rgba(35,31,32,0.85)] backdrop-blur-[12px] border-b border-[rgba(255,255,255,0.06)]"
            : "py-6 px-5 md:px-10 lg:px-20 bg-transparent"
        )}
      >
        <div className="mx-auto max-w-[var(--max-width)] flex items-center justify-between">
          {/* Logo */}
          <a
            href="/"
            className={cn(
              "flex-shrink-0 text-[var(--text-on-dark)]",
              "transition-transform duration-[400ms] ease-[cubic-bezier(0.4,0,0.2,1)] origin-left",
              scrolled && "scale-[0.8]"
            )}
            aria-label="Ruby Roo home"
          >
            <LogoWordmark className="hidden md:block w-40" />
            <LogoIcon className="block md:hidden w-10" />
          </a>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-8" aria-label="Main navigation">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className={cn(
                  "relative font-[family-name:var(--font-body)] text-[0.9375rem] font-medium",
                  "text-[var(--text-on-dark)] hover:text-[var(--accent-hover)]",
                  "transition-colors duration-200",
                  "group"
                )}
              >
                {item.label}
                <span
                  className={cn(
                    "absolute -bottom-1 left-0 h-[1px] w-0 bg-[var(--accent)]",
                    "transition-all duration-300 group-hover:w-full"
                  )}
                />
              </a>
            ))}
          </nav>

          {/* Right side controls */}
          <div className="flex items-center gap-3">
            {/* Desktop CTA */}
            <a
              href="#contact"
              className={cn(
                "hidden md:inline-flex items-center justify-center",
                "px-6 py-2.5 rounded-[4px]",
                "bg-[var(--accent)] text-white",
                "font-[family-name:var(--font-body)] text-sm font-semibold",
                "hover:bg-[var(--accent-hover)] transition-colors duration-200"
              )}
            >
              Book a free call
            </a>

            {/* Mobile hamburger */}
            <button
              className={cn(
                "lg:hidden flex flex-col items-center justify-center",
                "w-12 h-12 gap-1.5",
                "text-[var(--text-on-dark)]"
              )}
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
            >
              <span
                className={cn(
                  "block h-0.5 w-6 bg-current origin-center transition-all duration-300",
                  mobileOpen && "rotate-45 translate-y-[4px]"
                )}
              />
              <span
                className={cn(
                  "block h-0.5 w-6 bg-current transition-all duration-300",
                  mobileOpen && "opacity-0"
                )}
              />
              <span
                className={cn(
                  "block h-0.5 w-6 bg-current origin-center transition-all duration-300",
                  mobileOpen && "-rotate-45 -translate-y-[4px]"
                )}
              />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile overlay */}
      <div
        className={cn(
          "fixed inset-0 z-40 bg-[var(--bg-dark)]",
          "flex flex-col items-center justify-center",
          "lg:hidden transition-opacity duration-300",
          mobileOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        )}
      >
        <nav className="flex flex-col items-center gap-8" aria-label="Mobile navigation">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className={cn(
                "font-[family-name:var(--font-display)] text-[clamp(1.5rem,4vw,2rem)] font-bold",
                "text-[var(--text-on-dark)] hover:text-[var(--accent)]",
                "transition-colors duration-200"
              )}
              onClick={() => setMobileOpen(false)}
            >
              {item.label}
            </a>
          ))}

          <a
            href="#contact"
            className={cn(
              "mt-4 inline-flex items-center justify-center",
              "px-8 py-4 rounded-[4px]",
              "bg-[var(--accent)] text-white",
              "font-[family-name:var(--font-body)] text-base font-semibold",
              "hover:bg-[var(--accent-hover)] transition-colors duration-200"
            )}
            onClick={() => setMobileOpen(false)}
          >
            Book a free call
          </a>
        </nav>
      </div>
    </>
  );
}
