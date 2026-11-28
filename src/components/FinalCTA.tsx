'use client';

import Image from 'next/image';
import { MagneticButton } from '@/components/MagneticButton';
import { ScrollReveal } from '@/components/ScrollReveal';

const STEPS = [
  { number: '01', text: "Tell us what\u2019s really going on." },
  { number: '02', text: "Kim asks the hard questions." },
  { number: '03', text: "We tell you honestly if we can help." },
];

export function FinalCTA() {
  return (
    <section
      id="contact"
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{ background: 'var(--bg-primary)' }}
    >
      {/* Background image */}
      <Image
        src="/images/hero-dark-architecture.jpg"
        alt=""
        fill
        className="object-cover"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-bg-primary/75" aria-hidden="true" />
      <div className="absolute inset-0 bg-gradient-to-b from-[var(--bg-primary)]/60 via-transparent to-[var(--bg-primary)]/80" aria-hidden="true" />

      {/* Accent glow — pulsing */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{
          background: 'rgba(234, 28, 51, 0.08)',
          filter: 'blur(180px)',
          animation: 'pulse-subtle 6s ease-in-out infinite',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-[var(--max-width)] mx-auto px-5 md:px-10 xl:px-20 py-24 md:py-32">
        {/* Massive headline */}
        <ScrollReveal>
          <h2
            className="font-display font-semibold text-text-primary leading-[0.95]"
            style={{
              fontSize: 'clamp(4rem, 12vw, 10rem)',
              letterSpacing: '-0.03em',
            }}
          >
            Let&apos;s talk.
          </h2>
        </ScrollReveal>

        {/* Accent line */}
        <ScrollReveal delay={0.15}>
          <div
            className="mt-6 h-1 bg-accent"
            style={{ width: '180px' }}
          />
        </ScrollReveal>

        <ScrollReveal delay={0.2}>
          <p
            className="mt-8 text-text-secondary leading-relaxed max-w-lg"
            style={{ fontSize: 'clamp(1.125rem, 2vw, 1.5rem)' }}
          >
            25 minutes with Kim. Free. No pitch deck.{' '}
            <span className="text-text-primary font-medium">Just honesty.</span>
          </p>
        </ScrollReveal>

        {/* Three steps — dramatic numbers */}
        <div className="mt-16 md:mt-20 grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-16 max-w-4xl">
          {STEPS.map((step, i) => (
            <ScrollReveal key={step.number} delay={0.3 + i * 0.1}>
              <div className="relative">
                <span className="font-mono text-7xl md:text-8xl font-bold text-accent/10 block mb-3 leading-none">
                  {step.number}
                </span>
                <p className="text-text-secondary text-lg leading-relaxed">
                  {step.text}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* CTA */}
        <ScrollReveal delay={0.6}>
          <div className="mt-16 md:mt-24">
            <MagneticButton variant="primary" href="#contact" className="text-lg px-12 py-5">
              Book your free call
            </MagneticButton>
            <p className="mt-5 text-text-tertiary text-sm">
              or email{' '}
              <a
                href="mailto:kim@rubyroo.uk"
                className="text-accent hover:text-accent-hover transition-colors"
              >
                kim@rubyroo.uk
              </a>
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
