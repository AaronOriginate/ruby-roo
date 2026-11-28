'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { LogoWordmark, LogoIcon } from '@/components/brand';
import { cn } from '@/lib/utils';

gsap.registerPlugin(ScrollTrigger);

const NAV_ITEMS = [
  { label: 'Education', href: '#education-pathway' },
  { label: 'Strategy', href: '#strategy-pathway' },
  { label: 'How We Work', href: '#how-we-work' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export function Navigation() {
  const navRef = useRef<HTMLElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [hidden, setHidden] = useState(false);
  const lastScrollY = useRef(0);
  const mobileItemsRef = useRef<HTMLDivElement>(null);

  // Scroll detection: frosted glass + logo scale
  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      setScrolled(currentY > 100);

      // Mobile: hide on scroll down, show on scroll up
      if (window.innerWidth < 1024) {
        if (currentY > lastScrollY.current && currentY > 100) {
          setHidden(true);
        } else {
          setHidden(false);
        }
      } else {
        setHidden(false);
      }
      lastScrollY.current = currentY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Active section highlighting via ScrollTrigger
  useEffect(() => {
    const sectionIds = ['education-pathway', 'strategy-pathway', 'how-we-work', 'about', 'contact'];
    const triggers: ScrollTrigger[] = [];

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;

      const trigger = ScrollTrigger.create({
        trigger: el,
        start: 'top 40%',
        end: 'bottom 40%',
        onEnter: () => setActiveSection(`#${id}`),
        onEnterBack: () => setActiveSection(`#${id}`),
      });
      triggers.push(trigger);
    });

    return () => {
      triggers.forEach((t) => t.kill());
    };
  }, []);

  // Mobile menu staggered animation
  useEffect(() => {
    if (mobileOpen && mobileItemsRef.current) {
      const items = mobileItemsRef.current.querySelectorAll('.mobile-nav-item');
      gsap.fromTo(
        items,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: 'power3.out',
          stagger: 0.08,
        }
      );
    }
  }, [mobileOpen]);

  // Lock body scroll when mobile menu open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleNavClick = useCallback(
    (href: string) => {
      setMobileOpen(false);
      const id = href.replace('#', '');
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    },
    []
  );

  return (
    <>
      <header
        ref={navRef}
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-400',
          hidden && !mobileOpen ? '-translate-y-full' : 'translate-y-0'
        )}
        style={{
          padding: scrolled ? '16px 80px' : '24px 80px',
          background: scrolled ? 'rgba(15, 15, 16, 0.85)' : 'transparent',
          backdropFilter: scrolled ? 'blur(12px)' : 'none',
          WebkitBackdropFilter: scrolled ? 'blur(12px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(255, 255, 255, 0.06)' : '1px solid transparent',
          transitionTimingFunction: 'cubic-bezier(0.4, 0, 0.2, 1)',
        }}
      >
        <nav className="max-w-[var(--max-width)] mx-auto flex items-center justify-between" aria-label="Main navigation">
          {/* Logo: wordmark on desktop, icon on mobile */}
          <a
            href="#"
            className="relative z-50 block"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            aria-label="Ruby Roo - Back to top"
          >
            <div
              className="hidden lg:block text-text-primary"
              style={{
                transform: scrolled ? 'scale(0.8)' : 'scale(1)',
                transformOrigin: 'left center',
                transition: 'transform 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
              }}
            >
              <LogoWordmark className="h-[40px] w-auto" />
            </div>
            <div className="lg:hidden text-text-primary">
              <LogoIcon className="h-[32px] w-auto" />
            </div>
          </a>

          {/* Desktop nav items */}
          <div className="hidden lg:flex items-center gap-8">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.href);
                }}
                className={cn(
                  'font-body text-[0.9375rem] font-medium tracking-[0.01em] leading-none transition-colors duration-200 relative group',
                  activeSection === item.href
                    ? 'text-accent'
                    : 'text-text-primary hover:text-accent-hover'
                )}
              >
                {item.label}
                <span
                  className={cn(
                    'absolute -bottom-1 left-0 h-[1px] bg-accent transition-all duration-300 ease-out',
                    activeSection === item.href ? 'w-full' : 'w-0 group-hover:w-full'
                  )}
                  aria-hidden="true"
                />
              </a>
            ))}
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('#contact');
              }}
              className="font-body text-[0.9375rem] font-semibold bg-accent text-white px-6 py-[10px] rounded-full hover:bg-accent-hover transition-colors duration-200"
            >
              Book a free call
            </a>
          </div>

          {/* Mobile: CTA + Hamburger */}
          <div className="flex lg:hidden items-center gap-4">
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('#contact');
              }}
              className="font-body text-xs font-semibold bg-accent text-white px-4 py-2 rounded-full hover:bg-accent-hover transition-colors duration-200"
            >
              Book a call
            </a>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="relative z-50 w-12 h-12 flex flex-col items-center justify-center gap-[6px]"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
            >
              <span
                className={cn(
                  'block w-6 h-[2px] bg-text-primary transition-all duration-300 ease-out',
                  mobileOpen && 'rotate-45 translate-y-[8px]'
                )}
              />
              <span
                className={cn(
                  'block w-6 h-[2px] bg-text-primary transition-all duration-300 ease-out',
                  mobileOpen && 'opacity-0'
                )}
              />
              <span
                className={cn(
                  'block w-6 h-[2px] bg-text-primary transition-all duration-300 ease-out',
                  mobileOpen && '-rotate-45 -translate-y-[8px]'
                )}
              />
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile overlay */}
      <div
        className={cn(
          'fixed inset-0 z-40 flex flex-col items-center justify-center transition-opacity duration-300 ease-out lg:hidden bg-bg-primary',
          mobileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        )}
        aria-hidden={!mobileOpen}
      >
        <div ref={mobileItemsRef} className="flex flex-col items-center gap-6">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(item.href);
              }}
              className="mobile-nav-item font-display text-[clamp(1.5rem,4vw,2rem)] font-semibold text-text-primary hover:text-accent transition-colors duration-200 opacity-0"
            >
              {item.label}
            </a>
          ))}
        </div>
      </div>

      {/* Responsive padding override */}
      <style jsx>{`
        @media (max-width: 1439px) {
          header {
            padding-left: 40px !important;
            padding-right: 40px !important;
          }
        }
        @media (max-width: 767px) {
          header {
            padding-left: 20px !important;
            padding-right: 20px !important;
          }
        }
      `}</style>
    </>
  );
}
