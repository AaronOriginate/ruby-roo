'use client';

import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollReveal } from '@/components/ScrollReveal';

gsap.registerPlugin(ScrollTrigger);

interface Model {
  label: string;
  title: string;
  body: string;
  emphasis: 'high' | 'medium' | 'low';
}

const MODELS: Model[] = [
  {
    label: 'DONE FOR YOU',
    title: 'We take it from here.',
    body: 'We take the brief, do the work, deliver the finished product.',
    emphasis: 'high',
  },
  {
    label: 'DONE WITH YOU',
    title: 'We drive. You navigate.',
    body: 'We work alongside your team with the frameworks and the pace.',
    emphasis: 'medium',
  },
  {
    label: 'DONE BY YOU',
    title: 'We set you up.',
    body: 'The right tools, templates, and thinking. Then we step back.',
    emphasis: 'low',
  },
];

const emphasisBorder = {
  high: 'var(--rr-accent)',
  medium: 'rgba(234, 28, 51, 0.5)',
  low: 'rgba(234, 28, 51, 0.2)',
};

export function DeliveryModels() {
  const sectionRef = useRef<HTMLElement>(null);

  // Background transition
  useEffect(() => {
    if (!sectionRef.current) return;

    const trigger = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: 'top 60%',
      end: 'top 20%',
      onUpdate: (self) => {
        if (!sectionRef.current) return;
        const bgColor = self.progress > 0.5 ? '#242426' : '#1A1A1C';
        gsap.to(sectionRef.current, {
          backgroundColor: bgColor,
          duration: 0.6,
          ease: 'power2.out',
        });
      },
    });

    return () => { trigger.kill(); };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="how-we-work"
      className="relative py-24 md:py-32 overflow-hidden bg-bg-secondary"
    >
      <div className="max-w-[var(--max-width)] mx-auto px-5 md:px-10 xl:px-20">
        {/* Headline */}
        <ScrollReveal>
          <h2
            className="font-display font-semibold text-text-primary leading-[1.05] mb-5"
            style={{
              fontSize: 'clamp(2.5rem, 6vw, 5rem)',
              letterSpacing: '-0.03em',
            }}
          >
            We don&apos;t advise. We build.
          </h2>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <p className="text-text-secondary text-lg leading-relaxed max-w-xl mb-16 md:mb-20">
            Fixed scope. Clear price. Defined timeline.{' '}
            <span className="text-text-primary font-medium">Finished.</span>
          </p>
        </ScrollReveal>

        {/* 3-column service cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {MODELS.map((model, i) => (
            <ScrollReveal key={model.label} delay={i * 0.12}>
              <div
                className="group p-8 rounded-[4px] bg-bg-primary border border-border hover:border-accent/50 transition-colors duration-300 h-full"
                style={{ borderTop: `3px solid ${emphasisBorder[model.emphasis]}` }}
              >
                <span className="inline-block font-mono text-[10px] uppercase tracking-[0.15em] px-3 py-1 rounded-full border border-accent/30 bg-accent/5 text-accent mb-4">
                  {model.label}
                </span>
                <h3
                  className="font-display font-semibold text-text-primary mb-4 leading-[1.2]"
                  style={{ fontSize: 'clamp(1.25rem, 2.5vw, 1.75rem)', letterSpacing: '-0.02em' }}
                >
                  {model.title}
                </h3>
                <p className="font-body text-base leading-[1.6] text-text-secondary">
                  {model.body}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
