'use client';

import { useEffect, useRef } from 'react';

interface CursorSpotlightProps {
  enabled?: boolean;
  radius?: number;
  opacity?: number;
}

export function CursorSpotlight({
  enabled = true,
  radius = 400,
  opacity = 0.04,
}: CursorSpotlightProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!enabled) return;

    // Disable on touch devices
    const isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    if (isTouch) return;

    // Disable if user prefers reduced motion
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const handleMouseMove = (e: MouseEvent) => {
      if (ref.current) {
        ref.current.style.setProperty('--clientX', `${e.clientX}px`);
        ref.current.style.setProperty('--clientY', `${e.clientY}px`);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      ref={ref}
      className="pointer-events-none absolute inset-0 z-10"
      style={{
        background: `radial-gradient(${radius}px circle at var(--clientX, 50%) var(--clientY, 50%), rgba(234, 28, 51, ${opacity}), transparent)`,
      }}
      aria-hidden="true"
    />
  );
}
