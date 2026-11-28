'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import Image from 'next/image';
import { CursorSpotlight } from '@/components/CursorSpotlight';
import { MagneticButton } from '@/components/MagneticButton';

const CYCLING_LINES: [string, string][] = [
  ['You know something', "isn't working."],
  ["You've known", 'for a while.'],
  ["Advice didn't", 'fix it.'],
  ["We don't just advise.", 'We build.'],
];

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const line1Ref = useRef<HTMLSpanElement>(null);
  const line2Ref = useRef<HTMLSpanElement>(null);
  const cursor1Ref = useRef<HTMLSpanElement>(null);
  const cursor2Ref = useRef<HTMLSpanElement>(null);
  const staticContentRef = useRef<HTMLDivElement>(null);
  const scrollIndicatorRef = useRef<HTMLDivElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const cycleRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Animate a single headline pair with clip-path reveal + cursor bar
  const animateHeadline = (index: number, isFirst: boolean = false) => {
    if (!line1Ref.current || !line2Ref.current || !cursor1Ref.current || !cursor2Ref.current) return;

    const tl = gsap.timeline();

    // Set text content
    line1Ref.current.textContent = CYCLING_LINES[index][0];
    line2Ref.current.textContent = CYCLING_LINES[index][1];

    // Reset: hide text, position cursors at start
    gsap.set([line1Ref.current, line2Ref.current], { clipPath: 'inset(0 100% 0 0)' });
    gsap.set([cursor1Ref.current, cursor2Ref.current], { left: '0%', opacity: 1 });

    // Line 1: cursor sweeps right, text reveals
    tl.to(cursor1Ref.current, {
      left: '100%',
      duration: 1.0,
      ease: 'power2.inOut',
    }, 0);
    tl.to(line1Ref.current, {
      clipPath: 'inset(0 0% 0 0)',
      duration: 1.0,
      ease: 'power2.inOut',
    }, 0);

    // Line 2: cursor sweeps right, text reveals (staggered by 0.3s)
    tl.to(cursor2Ref.current, {
      left: '100%',
      duration: 1.0,
      ease: 'power2.inOut',
    }, 0.3);
    tl.to(line2Ref.current, {
      clipPath: 'inset(0 0% 0 0)',
      duration: 1.0,
      ease: 'power2.inOut',
    }, 0.3);

    // Fade out cursors after reveal
    tl.to([cursor1Ref.current, cursor2Ref.current], {
      opacity: 0,
      duration: 0.3,
    }, '+=0.2');

    // If first time, reveal static content after this headline
    if (isFirst) {
      // Badge animates first
      tl.fromTo(
        badgeRef.current,
        { opacity: 0, y: -10 },
        { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out' },
        0
      );

      tl.fromTo(
        staticContentRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' },
        '+=0.2'
      );
      tl.fromTo(
        scrollIndicatorRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.6, ease: 'power3.out' },
        '-=0.3'
      );
    }

    timelineRef.current = tl;
  };

  // Initial animation + cycling
  useEffect(() => {
    // Wait for fonts
    document.fonts.ready.then(() => {
      // Start with first headline
      animateHeadline(0, true);

      // Cycle every 8 seconds
      let idx = 0;
      cycleRef.current = setInterval(() => {
        idx = (idx + 1) % CYCLING_LINES.length;
        setCurrentIndex(idx);
        animateHeadline(idx, false);
      }, 8000);
    });

    return () => {
      if (cycleRef.current) clearInterval(cycleRef.current);
      if (timelineRef.current) timelineRef.current.kill();
    };
  }, []);

  // Scroll indicator: fade out on scroll
  useEffect(() => {
    const handleScroll = () => {
      if (scrollIndicatorRef.current) {
        const progress = Math.min(window.scrollY / 100, 1);
        scrollIndicatorRef.current.style.opacity = String(1 - progress);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex items-center overflow-hidden bg-bg-primary"
    >
      {/* Background image — full bleed */}
      <Image
        src="/images/hero-architecture.jpg"
        alt=""
        fill
        priority
        className="object-cover"
        sizes="100vw"
      />

      {/* Dark overlay — let image show through */}
      <div className="absolute inset-0 bg-bg-primary/55" aria-hidden="true" />

      {/* Bottom fade into next section */}
      <div
        className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-[var(--bg-primary)] to-transparent"
        aria-hidden="true"
      />

      {/* Cursor spotlight */}
      <CursorSpotlight enabled={true} radius={400} opacity={0.04} />

      {/* Content */}
      <div className="relative z-20 w-full max-w-[var(--max-width)] mx-auto px-5 md:px-10 xl:px-20">
        <div className="max-w-[720px]">
          {/* Badge */}
          <div ref={badgeRef} className="mb-8 opacity-0">
            <span
              className="inline-block font-mono text-[10px] uppercase tracking-[0.15em] px-4 py-1.5 rounded-full border border-accent/30 bg-accent/5 text-text-secondary"
            >
              Education &amp; Business Consultancy
            </span>
          </div>

          {/* Cycling headline */}
          <div
            className="font-display font-semibold tracking-[-0.03em] leading-[1.1] text-text-primary mb-8"
            style={{ fontSize: 'clamp(3.5rem, 9vw, 8rem)' }}
            aria-live="polite"
            aria-atomic="true"
          >
            {/* Line 1 */}
            <div className="relative block overflow-hidden">
              <span
                ref={line1Ref}
                className="block"
                style={{ clipPath: 'inset(0 100% 0 0)' }}
              >
                {CYCLING_LINES[0][0]}
              </span>
              <span
                ref={cursor1Ref}
                className="absolute top-0 w-[3px] h-full bg-accent"
                style={{
                  left: '0%',
                  boxShadow: '0 0 12px rgba(234, 28, 51, 0.5)',
                }}
                aria-hidden="true"
              />
            </div>
            {/* Line 2 */}
            <div className="relative block overflow-hidden">
              <span
                ref={line2Ref}
                className="block"
                style={{ clipPath: 'inset(0 100% 0 0)' }}
              >
                {CYCLING_LINES[0][1]}
              </span>
              <span
                ref={cursor2Ref}
                className="absolute top-0 w-[3px] h-full bg-accent"
                style={{
                  left: '0%',
                  boxShadow: '0 0 12px rgba(234, 28, 51, 0.5)',
                }}
                aria-hidden="true"
              />
            </div>
          </div>

          {/* Static content: subtext + CTAs */}
          <div ref={staticContentRef} className="opacity-0">
            <p
              className="font-body leading-[1.6] text-text-secondary mb-10"
              style={{ fontSize: 'clamp(1.125rem, 1.8vw, 1.25rem)' }}
            >
              You need someone who&apos;ll ask the hard questions, do the actual work, and hand you a finished outcome — not a PowerPoint deck.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4">
              <MagneticButton variant="primary" href="#contact">
                Book a free call
              </MagneticButton>
              <MagneticButton variant="ghost" href="#how-we-work">
                See how it works
              </MagneticButton>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        ref={scrollIndicatorRef}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-0"
        aria-hidden="true"
      >
        <span
          className="font-mono text-xs uppercase tracking-[0.1em] text-text-secondary"
          style={{ animation: 'pulse-subtle 2s ease-in-out infinite' }}
        >
          Scroll
        </span>
        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          className="text-text-secondary"
          style={{ animation: 'pulse-subtle 2s ease-in-out infinite' }}
        >
          <path
            d="M4 6L8 10L12 6"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </section>
  );
}
