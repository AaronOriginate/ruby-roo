'use client';

import { LogoIcon } from '@/components/brand';

export function Footer() {
  return (
    <footer
      className="py-16 relative bg-bg-primary"
    >
      <div className="max-w-[var(--max-width)] mx-auto px-5 md:px-10 xl:px-20">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Logo icon */}
          <div className="text-text-primary">
            <LogoIcon className="h-[32px] w-auto opacity-60" />
          </div>

          {/* Links */}
          <nav
            className="flex items-center gap-6 font-body text-sm text-text-tertiary"
            aria-label="Footer navigation"
          >
            <a href="/privacy" className="hover:text-accent transition-colors duration-200">
              Privacy
            </a>
            <a href="/terms" className="hover:text-accent transition-colors duration-200">
              Terms
            </a>
            <a href="/accessibility" className="hover:text-accent transition-colors duration-200">
              Accessibility
            </a>
          </nav>

          {/* Copyright */}
          <p className="font-body text-sm text-text-tertiary">
            &copy; {new Date().getFullYear()} Ruby Roo. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
