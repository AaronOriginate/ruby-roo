'use client';

import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';
import { ScrollReveal } from '@/components/ScrollReveal';

gsap.registerPlugin(ScrollTrigger);

interface PullQuote {
  text: string;
  attribution?: string;
}

interface PathwaySectionProps {
  id: string;
  label: string;
  labelColor: 'accent' | 'muted';
  headline: string;
  paragraphs: string[];
  cta: { label: string; href: string };
  ctaVariant: 'accent' | 'ghost';
  sideImage: string;
  imagePosition: 'left' | 'right';
  statBox?: boolean;
  pullQuote?: PullQuote;
}

export function PathwaySection({
  id,
  label,
  labelColor,
  headline,
  paragraphs,
  cta,
  ctaVariant,
  sideImage,
  imagePosition,
  statBox,
  pullQuote,
}: PathwaySectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  // Background theme transition for first pathway (education)
  useEffect(() => {
    if (id !== 'education-pathway' || !sectionRef.current) return;

    const trigger = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: 'top 60%',
      end: 'top 20%',
      onUpdate: (self) => {
        if (!sectionRef.current) return;
        const bgColor = self.progress > 0.5 ? '#1A1A1C' : '#0F0F10';
        gsap.to(sectionRef.current, {
          backgroundColor: bgColor,
          duration: 0.6,
          ease: 'power2.out',
        });
      },
    });

    return () => { trigger.kill(); };
  }, [id]);

  const isImageRight = imagePosition === 'right';

  return (
    <section ref={sectionRef} id={id} className="relative overflow-hidden bg-bg-primary">
      <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[80vh]">
        {/* Image side */}
        <div className={`relative h-[50vh] lg:h-auto ${isImageRight ? 'order-1 lg:order-2' : ''}`}>
          <Image
            src={sideImage}
            alt=""
            fill
            className="object-cover"
            sizes="(min-width: 1024px) 50vw, 100vw"
            aria-hidden="true"
          />
          <div
            className={`absolute inset-0 bg-bg-primary/20 ${
              isImageRight
                ? 'lg:bg-gradient-to-l lg:from-transparent lg:to-bg-secondary/50'
                : 'lg:bg-gradient-to-r lg:from-transparent lg:to-bg-primary/60'
            }`}
            aria-hidden="true"
          />
        </div>

        {/* Content side */}
        <div className={`relative flex items-center px-8 md:px-16 lg:px-20 py-16 lg:py-24 ${isImageRight ? 'order-2 lg:order-1' : ''}`}>
          <div className="w-full">
            {/* Label */}
            <ScrollReveal delay={0}>
              <span
                className={`inline-block font-mono text-[10px] uppercase tracking-[0.15em] px-3 py-1 rounded-full border border-accent/30 bg-accent/5 mb-6 ${
                  labelColor === 'accent' ? 'text-accent' : 'text-text-secondary'
                }`}
              >
                {label}
              </span>
            </ScrollReveal>

            {/* Headline */}
            <ScrollReveal delay={0.15}>
              <h2
                className="font-display font-semibold text-text-primary mb-8 leading-[1.15]"
                style={{
                  fontSize: 'clamp(2rem, 5vw, 4rem)',
                  letterSpacing: '-0.03em',
                }}
              >
                {headline}
              </h2>
            </ScrollReveal>

            {/* Body paragraphs */}
            <ScrollReveal delay={0.3}>
              <div className="space-y-4 mb-8">
                {paragraphs.map((p, i) => (
                  <p
                    key={i}
                    className="font-body text-base leading-[1.6] text-text-secondary"
                  >
                    {p}
                  </p>
                ))}
              </div>
            </ScrollReveal>

            {/* Stat box for education */}
            {statBox && (
              <ScrollReveal delay={0.35}>
                <div className="mt-8 p-6 rounded-xl bg-bg-secondary border border-border">
                  <p className="font-mono text-xs uppercase tracking-[0.15em] text-accent mb-5 font-semibold">UK National Averages — the problem we fix</p>
                  <div className="grid grid-cols-3 gap-5">
                    <div>
                      <span className="font-mono text-2xl md:text-3xl font-bold text-white">60.5%</span>
                      <span className="block text-xs text-text-tertiary mt-1.5">National achievement rate</span>
                    </div>
                    <div>
                      <span className="font-mono text-2xl md:text-3xl font-bold text-white">38.1%</span>
                      <span className="block text-xs text-text-tertiary mt-1.5">National dropout rate</span>
                    </div>
                    <div>
                      <span className="font-mono text-2xl md:text-3xl font-bold text-white">&pound;800m</span>
                      <span className="block text-xs text-text-tertiary mt-1.5">Levy returned to Treasury</span>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            )}

            {/* Pull quote if provided */}
            {pullQuote && (
              <ScrollReveal delay={0.35}>
                <blockquote
                  className="relative my-12 pl-12"
                  style={{
                    borderLeft: '3px solid rgba(234, 28, 51, 0.3)',
                  }}
                >
                  {/* Decorative quotation mark */}
                  <span
                    className="absolute -left-2 -top-4 font-display"
                    style={{
                      fontSize: '6rem',
                      color: 'var(--rr-accent)',
                      opacity: 0.2,
                      lineHeight: 1,
                      pointerEvents: 'none',
                      userSelect: 'none',
                    }}
                    aria-hidden="true"
                  >
                    &ldquo;
                  </span>
                  <p
                    className="font-display italic text-text-primary leading-[1.3]"
                    style={{ fontSize: 'clamp(1.5rem, 3.5vw, 2.8rem)' }}
                  >
                    {pullQuote.text}
                  </p>
                </blockquote>
              </ScrollReveal>
            )}

            {/* CTA */}
            <ScrollReveal delay={0.45}>
              <a
                href={cta.href}
                className={
                  ctaVariant === 'accent'
                    ? 'inline-flex items-center gap-2 font-body font-semibold text-accent hover:text-accent-hover transition-colors duration-200'
                    : 'inline-flex items-center gap-2 font-body font-semibold text-text-primary border border-border px-6 py-3 rounded-full hover:border-accent hover:text-accent transition-all duration-200'
                }
              >
                {cta.label}
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M6 4L10 8L6 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
