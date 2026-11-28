'use client';

import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

/**
 * GSAPProvider
 *
 * Registers GSAP plugins on mount. Import this in layout.tsx or page.tsx
 * to ensure ScrollTrigger is available globally.
 *
 * NOTE: SplitText is a GSAP Club plugin (paid) and is NOT imported here.
 * Manual line splitting should be implemented in individual components
 * (e.g., the Hero component) as needed.
 */
export function GSAPProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    // Check reduced motion preference and set GSAP defaults accordingly
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      gsap.defaults({
        duration: 0.15,
        ease: 'none',
      });
    }

    // Refresh ScrollTrigger after all content loads
    const handleLoad = () => {
      ScrollTrigger.refresh();
    };

    if (document.readyState === 'complete') {
      handleLoad();
    } else {
      window.addEventListener('load', handleLoad);
    }

    return () => {
      window.removeEventListener('load', handleLoad);
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return <>{children}</>;
}
