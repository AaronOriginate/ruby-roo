'use client';

import Image from 'next/image';
import { ScrollReveal } from '@/components/ScrollReveal';

export function StoryCredibility() {
  return (
    <section
      id="about"
      className="relative py-24 overflow-hidden bg-bg-primary"
    >
      <div className="max-w-[var(--max-width)] mx-auto px-5 md:px-10 xl:px-20">
        {/* Part 1: Testimonial hero */}
        <div className="max-w-[900px] mx-auto mb-24">
          <ScrollReveal y={40} duration={1.4}>
            <blockquote className="relative">
              {/* Decorative quotation mark */}
              <span
                className="absolute font-display"
                style={{
                  fontSize: '8rem',
                  color: 'var(--rr-accent)',
                  opacity: 0.15,
                  top: '-20px',
                  left: '-20px',
                  lineHeight: 1,
                  pointerEvents: 'none',
                  userSelect: 'none',
                }}
                aria-hidden="true"
              >
                &ldquo;
              </span>
              <p
                className="font-display italic text-text-primary leading-[1.3] relative z-10"
                style={{ fontSize: 'clamp(1.5rem, 3.5vw, 2.8rem)' }}
              >
                She asks the questions we&apos;re avoiding, she digs beneath the surface and gets real results rather than polishing a pig. My business is better for it.
              </p>
            </blockquote>
          </ScrollReveal>
        </div>

        {/* Part 2: Kim's story - two column */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">
          {/* Left column: body copy (span 7) */}
          <div className="md:col-span-7 order-2 md:order-1">
            <ScrollReveal delay={0}>
              <p className="font-body text-lg leading-[1.6] text-text-secondary mb-4">
                Kim Watts has spent 14+ years in education and apprenticeships — designing programmes, navigating Ofsted, and working with business owners who built incredible companies but lost the plot somewhere along the way.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.15}>
              <p className="font-body text-xl font-semibold text-text-primary">
                We don&apos;t do thought leadership. We do the work.
              </p>
            </ScrollReveal>
          </div>

          {/* Right column: image (span 4, offset 1) */}
          <div className="md:col-span-4 md:col-start-9 order-1 md:order-2">
            <ScrollReveal delay={0.2}>
              <div
                className="relative overflow-hidden rounded-[4px]"
                style={{ aspectRatio: '3/4' }}
              >
                <Image
                  src="/images/credibility-professional-woman.jpg"
                  alt="Professional woman in a business setting, representing the calibre of consultancy expertise at Ruby Roo"
                  fill
                  className="object-cover editorial-image"
                />
                {/* Subtle overlay */}
                <div
                  className="absolute inset-0"
                  style={{ background: 'rgba(15, 15, 16, 0.1)' }}
                  aria-hidden="true"
                />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
