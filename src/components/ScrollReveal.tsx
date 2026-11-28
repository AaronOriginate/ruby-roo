'use client';

import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { cn } from '@/lib/utils';

gsap.registerPlugin(ScrollTrigger);

interface ScrollRevealProps {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  duration?: number;
  ease?: string;
  start?: string;
  className?: string;
}

export function ScrollReveal({
  children,
  delay = 0,
  y = 80,
  duration = 1.2,
  ease = 'power3.out',
  start = 'top 85%',
  className,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const fromVars = prefersReduced
      ? { opacity: 0 }
      : { opacity: 0, y };

    const toVars = prefersReduced
      ? {
          opacity: 1,
          duration: 0.15,
          delay,
          scrollTrigger: {
            trigger: ref.current,
            start: 'top 90%',
            toggleActions: 'play none none none' as const,
          },
        }
      : {
          opacity: 1,
          y: 0,
          duration,
          delay,
          ease,
          scrollTrigger: {
            trigger: ref.current,
            start,
            toggleActions: 'play none none none' as const,
          },
        };

    const tween = gsap.fromTo(ref.current, fromVars, toVars);

    return () => {
      tween.kill();
    };
  }, [delay, y, duration, ease, start]);

  return (
    <div ref={ref} className={cn('opacity-0', className)}>
      {children}
    </div>
  );
}
