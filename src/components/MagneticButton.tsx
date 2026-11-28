'use client';

import { useRef, useCallback, useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { cn } from '@/lib/utils';

interface MagneticButtonProps {
  variant?: 'primary' | 'ghost';
  href?: string;
  onClick?: () => void;
  children: React.ReactNode;
  className?: string;
  magneticStrength?: number;
}

export function MagneticButton({
  variant = 'primary',
  href,
  onClick,
  children,
  className,
  magneticStrength = 0.3,
}: MagneticButtonProps) {
  const buttonRef = useRef<HTMLButtonElement | HTMLAnchorElement>(null);
  const [isTouch, setIsTouch] = useState(false);

  useEffect(() => {
    setIsTouch('ontouchstart' in window || navigator.maxTouchPoints > 0);
  }, []);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent) => {
      if (isTouch || !buttonRef.current) return;

      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReduced) return;

      const rect = buttonRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;

      gsap.to(buttonRef.current, {
        x: x * magneticStrength,
        y: y * magneticStrength,
        duration: 0.3,
        ease: 'power2.out',
      });
    },
    [isTouch, magneticStrength]
  );

  const handleMouseLeave = useCallback(() => {
    if (isTouch || !buttonRef.current) return;

    gsap.to(buttonRef.current, {
      x: 0,
      y: 0,
      duration: 0.5,
      ease: 'elastic.out(1, 0.4)',
    });
  }, [isTouch]);

  const baseStyles =
    'relative inline-flex items-center justify-center gap-2 font-body font-semibold text-base rounded-full overflow-hidden transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2 cursor-pointer active:scale-[0.98]';

  const variantStyles = {
    primary:
      'bg-accent text-white px-8 py-4 hover:bg-accent-hover before:absolute before:inset-0 before:origin-left before:scale-x-0 before:bg-accent-hover before:transition-transform before:duration-300 before:ease-out hover:before:scale-x-100',
    ghost:
      'bg-transparent text-text-primary border border-border px-8 py-4 hover:border-accent hover:text-accent before:absolute before:inset-0 before:origin-left before:scale-x-0 before:bg-accent before:transition-transform before:duration-300 before:ease-out hover:before:scale-x-100 hover:text-white hover:border-accent',
  };

  const props = {
    ref: buttonRef as React.RefObject<HTMLButtonElement & HTMLAnchorElement>,
    className: cn(baseStyles, variantStyles[variant], className),
    onMouseMove: handleMouseMove,
    onMouseLeave: handleMouseLeave,
    onClick,
  };

  if (href) {
    return (
      <a href={href} {...props}>
        <span className="relative z-10">{children}</span>
      </a>
    );
  }

  return (
    <button {...props}>
      <span className="relative z-10">{children}</span>
    </button>
  );
}
