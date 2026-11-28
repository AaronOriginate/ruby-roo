'use client';

import { ScrollReveal } from '@/components/ScrollReveal';

export function TransformationSection() {
  return (
    <section
      className="relative py-28 md:py-36 bg-bg-secondary"
    >
      <div className="max-w-[var(--max-width)] mx-auto px-5 md:px-10 xl:px-20">
        {/* Headline */}
        <ScrollReveal>
          <h2
            className="font-display font-semibold text-text-primary text-center mb-16 leading-[1.15]"
            style={{
              fontSize: 'clamp(2rem, 5vw, 4rem)',
              letterSpacing: '-0.03em',
            }}
          >
            What changes.
          </h2>
        </ScrollReveal>

        {/* Two-column layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-0 relative">
          {/* Vertical divider (desktop) / Horizontal divider (mobile) */}
          <div
            className="hidden md:block absolute left-1/2 top-0 bottom-0 w-[1px] -translate-x-1/2 bg-border"
            aria-hidden="true"
          />

          {/* Mobile horizontal divider */}
          <div
            className="md:hidden w-full h-[1px] order-2 bg-border"
            aria-hidden="true"
          />

          {/* Left: Education providers */}
          <div className="md:pr-12 order-1 min-h-[200px]">
            <ScrollReveal delay={0.1}>
              {/* Label */}
              <div className="flex items-center gap-3 mb-6">
                <span className="inline-block font-mono text-[10px] uppercase tracking-[0.15em] px-3 py-1 rounded-full border border-accent/30 bg-accent/5 text-accent">For Education Providers</span>
              </div>
              <p className="font-body text-base leading-[1.6] text-text-secondary">
                Your curriculum meets the new standards — genuinely good, not just compliant. When the next reform lands, you&apos;re ready.
              </p>
            </ScrollReveal>
          </div>

          {/* Right: Business owners */}
          <div className="md:pl-12 order-3 min-h-[200px]">
            <ScrollReveal delay={0.2}>
              {/* Label */}
              <div className="flex items-center gap-3 mb-6">
                <span className="inline-block font-mono text-[10px] uppercase tracking-[0.15em] px-3 py-1 rounded-full border border-accent/30 bg-accent/5 text-accent">For Business Owners</span>
              </div>
              <p className="font-body text-base leading-[1.6] text-text-secondary">
                You stop being the bottleneck. Your operations make sense. You remember why you started this.
              </p>
            </ScrollReveal>
          </div>
        </div>

        {/* Closing statement */}
        <ScrollReveal delay={0.3}>
          <div className="mt-16 text-center">
            <p
              className="font-display italic text-text-primary leading-[1.3] max-w-[720px] mx-auto"
              style={{ fontSize: 'clamp(1.25rem, 2.5vw, 2rem)' }}
            >
              Not advice. Delivery. That&apos;s the difference.
            </p>
          </div>
        </ScrollReveal>

      </div>
    </section>
  );
}
