'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface Stat {
  value: number;
  suffix?: string;
  prefix?: string;
  label: string;
}

const STATS: Stat[] = [
  { value: 14, suffix: '+', label: 'years in education' },
  { value: 200, suffix: '+', label: 'programmes delivered' },
  { value: 97, suffix: '%', label: 'client retention' },
  { value: 23, label: 'UK cities' },
];

export function SocialProofBar() {
  const sectionRef = useRef<HTMLElement>(null);
  const statRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (!sectionRef.current) return;

    const trigger = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: 'top 85%',
      onEnter: () => {
        if (hasAnimated.current) return;
        hasAnimated.current = true;

        const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        STATS.forEach((stat, i) => {
          const el = statRefs.current[i];
          if (!el) return;

          if (prefersReduced) {
            el.textContent = `${stat.prefix || ''}${stat.value}${stat.suffix || ''}`;
            return;
          }

          const obj = { val: 0 };
          gsap.to(obj, {
            val: stat.value,
            duration: 2,
            ease: 'power2.out',
            delay: i * 0.15,
            onUpdate: () => {
              el.textContent = `${stat.prefix || ''}${Math.round(obj.val)}${stat.suffix || ''}`;
            },
          });
        });
      },
      once: true,
    });

    return () => {
      trigger.kill();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-16 relative bg-bg-primary"
      aria-label="Key statistics"
    >
      <div className="max-w-[1080px] mx-auto px-5 md:px-10 xl:px-20">
        {/* Stats grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 text-center">
          {STATS.map((stat, i) => (
            <div key={stat.label} className="flex flex-col items-center gap-2">
              <span
                ref={(el) => { statRefs.current[i] = el; }}
                className="font-mono font-bold text-accent leading-none"
                style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', letterSpacing: '-0.02em' }}
              >
                {stat.prefix || ''}0{stat.suffix || ''}
              </span>
              <span
                className="font-body text-sm uppercase tracking-[0.05em] text-text-secondary"
              >
                {stat.label}
              </span>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
