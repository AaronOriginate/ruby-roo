'use client';

import { useRef, useEffect, useCallback, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';
import { CursorSpotlight } from '@/components/CursorSpotlight';
import { ScrollReveal } from '@/components/ScrollReveal';

gsap.registerPlugin(ScrollTrigger);

export function AudienceRouter() {
  const sectionRef = useRef<HTMLElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  const handleMouseEnter = useCallback(
    (side: 'left' | 'right') => {
      if (isMobile) return;
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReduced) return;

      if (side === 'left') {
        gsap.to(leftRef.current, { flex: 1.5, duration: 0.4, ease: 'power2.out' });
        gsap.to(rightRef.current, { flex: 1, duration: 0.4, ease: 'power2.out' });
      } else {
        gsap.to(rightRef.current, { flex: 1.5, duration: 0.4, ease: 'power2.out' });
        gsap.to(leftRef.current, { flex: 1, duration: 0.4, ease: 'power2.out' });
      }
    },
    [isMobile]
  );

  const handleMouseLeave = useCallback(() => {
    if (isMobile) return;
    gsap.to([leftRef.current, rightRef.current], {
      flex: 1,
      duration: 0.4,
      ease: 'power2.out',
    });
  }, [isMobile]);

  const handleClick = useCallback((sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative bg-bg-primary"
      aria-label="Choose your path"
    >
      <CursorSpotlight enabled={true} radius={500} opacity={0.05} />

      <div className="flex flex-col md:flex-row min-h-[300px] md:min-h-[500px] relative z-20">
        {/* Education side */}
        <div
          ref={leftRef}
          className="flex-1 relative overflow-hidden cursor-pointer group"
          style={{ flex: 1 }}
          onMouseEnter={() => handleMouseEnter('left')}
          onMouseLeave={handleMouseLeave}
          onClick={() => handleClick('education-pathway')}
          role="link"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              handleClick('education-pathway');
            }
          }}
          aria-label="Learn more about education services"
        >
          {/* Background image */}
          <Image
            src="/images/education-classroom-students.jpg"
            alt=""
            fill
            className="object-cover object-center"
            aria-hidden="true"
          />
          {/* Dark overlay */}
          <div
            className="absolute inset-0 z-[1]"
            style={{
              background:
                'linear-gradient(to bottom, rgba(15,15,16,0.55), rgba(15,15,16,0.75)), linear-gradient(to bottom, rgba(234,28,51,0.03), rgba(234,28,51,0.03))',
            }}
            aria-hidden="true"
          />
          {/* Content */}
          <div className="relative z-[2] flex flex-col justify-center h-full min-h-[300px] md:min-h-[500px] p-12 md:p-16">
            <ScrollReveal y={40} duration={1.0}>
              <span className="inline-block font-mono text-[10px] uppercase tracking-[0.15em] px-3 py-1 rounded-full border border-accent/30 bg-accent/5 text-accent mb-4">
                Education
              </span>
              <h3
                className="font-display font-semibold text-text-primary mb-4 leading-[1.2]"
                style={{ fontSize: 'clamp(1.375rem, 3vw, 2.25rem)', letterSpacing: '-0.02em' }}
              >
                Skills England is here. Your curriculum isn&apos;t ready.
              </h3>
              <p className="font-body text-base leading-[1.6] text-text-secondary mb-6 max-w-[400px]">
                IfATE is gone. Skills England is rewriting the rules. Your existing programmes need redesigning. Not tweaking. Redesigning.
              </p>
              <span className="inline-flex items-center gap-2 font-body text-base text-text-primary group-hover:text-accent transition-colors duration-200">
                Learn more
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="transition-transform duration-200 group-hover:translate-x-1">
                  <path d="M6 4L10 8L6 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </ScrollReveal>
          </div>
        </div>

        {/* Strategy side */}
        <div
          ref={rightRef}
          className="flex-1 relative overflow-hidden cursor-pointer group"
          style={{ flex: 1 }}
          onMouseEnter={() => handleMouseEnter('right')}
          onMouseLeave={handleMouseLeave}
          onClick={() => handleClick('strategy-pathway')}
          role="link"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              handleClick('strategy-pathway');
            }
          }}
          aria-label="Learn more about strategy services"
        >
          {/* Background image */}
          <Image
            src="/images/strategy-planning-board.jpg"
            alt=""
            fill
            className="object-cover object-center"
            aria-hidden="true"
          />
          {/* Dark overlay - neutral */}
          <div
            className="absolute inset-0 z-[1]"
            style={{
              background: 'linear-gradient(to bottom, rgba(15,15,16,0.55), rgba(15,15,16,0.75))',
            }}
            aria-hidden="true"
          />
          {/* Content */}
          <div className="relative z-[2] flex flex-col justify-center h-full min-h-[300px] md:min-h-[500px] p-12 md:p-16">
            <ScrollReveal y={40} duration={1.0} delay={0.2}>
              <span className="inline-block font-mono text-[10px] uppercase tracking-[0.15em] px-3 py-1 rounded-full border border-accent/30 bg-accent/5 text-accent mb-4">
                Strategy
              </span>
              <h3
                className="font-display font-semibold text-text-primary mb-4 leading-[1.2]"
                style={{ fontSize: 'clamp(1.375rem, 3vw, 2.25rem)', letterSpacing: '-0.02em' }}
              >
                You built this business. Now it runs you.
              </h3>
              <p className="font-body text-base leading-[1.6] text-text-secondary mb-6 max-w-[400px]">
                You stopped being a business owner and started being a firefighter. Action without direction is just exhaustion with extra steps.
              </p>
              <span className="inline-flex items-center gap-2 font-body text-base text-text-primary group-hover:text-accent transition-colors duration-200">
                Learn more
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="transition-transform duration-200 group-hover:translate-x-1">
                  <path d="M6 4L10 8L6 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
