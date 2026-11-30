import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Plus } from 'lucide-react';
import { MagneticButton } from './MagneticButton';
import { EDITORIAL_EASE } from '../lib/editorialMotion';

interface NavbarProps {
  onOpenBookingDrawer: () => void;
  isMinimized?: boolean;
  onMinimizedChange?: (minimized: boolean) => void;
}

const NAV_LINKS = [
  { id: 'heritage', index: '01', label: 'Home', href: '#heritage' },
  { id: 'stages', index: '02', label: 'Events', href: '#stages' },
  { id: 'repertoire', index: '03', label: 'Services', href: '#repertoire' },
  { id: 'inquiry', index: '04', label: 'Book', href: '#inquiry' },
];

export const Navbar: React.FC<NavbarProps> = ({
  onOpenBookingDrawer,
  isMinimized = false,
  onMinimizedChange,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [scrollPercent, setScrollPercent] = useState(0);
  const [activeId, setActiveId] = useState<string>('heritage');
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const prevScrollYRef = useRef(0);
  const isMinimizedRef = useRef(isMinimized);
  const onMinimizedChangeRef = useRef(onMinimizedChange);

  useEffect(() => {
    isMinimizedRef.current = isMinimized;
  }, [isMinimized]);

  useEffect(() => {
    onMinimizedChangeRef.current = onMinimizedChange;
  }, [onMinimizedChange]);

  useEffect(() => {
    let rafId = 0;

    const handleScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const y = window.scrollY;
        const prevY = prevScrollYRef.current;
        prevScrollYRef.current = y;

        setScrolled(y > 24);

        // Automatically restore expanded bar only when scrolling upward back into the top hero
        if (prevY >= 120 && y < 90 && isMinimizedRef.current) {
          onMinimizedChangeRef.current?.(false);
        }

        const docHeight =
          document.documentElement.scrollHeight - window.innerHeight;
        const pct = docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0;
        setScrollPercent(pct);

        const viewportMid = y + window.innerHeight * 0.35;
        let current = 'heritage';
        for (const item of NAV_LINKS) {
          const el = document.getElementById(item.id);
          if (el && el.offsetTop <= viewportMid) {
            current = item.id;
          }
        }
        setActiveId(current);
      });
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
    id: string
  ) => {
    e.preventDefault();
    setActiveId(id);
    setMobileMenuOpen(false);

    // Minimize animatedly when Events is clicked; expand for other sections
    if (id === 'stages') {
      onMinimizedChange?.(true);
    } else {
      onMinimizedChange?.(false);
    }

    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const activeLink =
    NAV_LINKS.find((link) => link.id === activeId) || NAV_LINKS[0];

  const indicatorKey = hoveredId || activeId;

  // Colorless pure frosted neutral glass (zero blue tint, zero border/outline)
  const glassSurfaceClass = scrolled
    ? 'bg-neutral-950/[0.34] shadow-[0_18px_48px_rgba(0,0,0,0.28)] backdrop-blur-2xl backdrop-saturate-[1.15]'
    : 'bg-white/[0.06] shadow-[0_14px_38px_rgba(0,0,0,0.18)] backdrop-blur-2xl backdrop-saturate-[1.15]';

  return (
    <header className="pointer-events-none fixed inset-x-0 top-3 z-50 flex flex-col items-center px-3 sm:top-4 sm:px-6 lg:px-10">
      <motion.div
        layout
        transition={{
          layout: { duration: 0.52, ease: EDITORIAL_EASE },
        }}
        className={`pointer-events-auto relative overflow-hidden rounded-full transition-colors duration-300 ${glassSurfaceClass} ${
          isMinimized
            ? 'w-fit'
            : 'w-full max-w-[440px] md:w-fit md:max-w-[92vw]'
        }`}
      >
        {/* Ultra-subtle colorless glass top sheen (zero border/outline) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/[0.09] to-transparent"
        />

        <AnimatePresence mode="wait" initial={false}>
          {isMinimized ? (
            /* Minimized Creative Editorial Floating Capsule */
            <motion.button
              key="nav-minimized"
              type="button"
              onClick={() => onMinimizedChange?.(false)}
              initial={{ opacity: 0, scale: 0.88 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.34, ease: EDITORIAL_EASE }}
              aria-label="Expand navigation bar"
              className="group relative z-10 flex cursor-pointer items-center gap-2.5 px-3.5 py-1.5 text-[#F8F5F1] focus-visible:outline-none sm:gap-3 sm:px-4"
            >
              <span className="h-6 w-6 shrink-0 overflow-hidden rounded-full shadow-sm">
                <img
                  src="/portfolio-images/brand-logo.png"
                  alt="Oluwakemi Entertainment World logo"
                  className="h-full w-full object-cover"
                />
              </span>
              <span className="font-mono-tech text-[10px] tracking-[0.18em] text-[#E5B869] uppercase">
                {activeLink.index}
              </span>
              <span className="font-serif-editorial text-lg italic leading-none tracking-wide text-[#F8F5F1]">
                {activeLink.label}
              </span>
              <span
                aria-hidden="true"
                className="h-3.5 w-px bg-white/20"
              />
              <span className="inline-flex items-center gap-1 font-mono-tech text-[9px] tracking-[0.18em] text-white/75 uppercase transition-colors group-hover:text-white">
                <span>Menu</span>
                <Plus className="h-3 w-3 transition-transform duration-300 group-hover:rotate-90" />
              </span>
            </motion.button>
          ) : (
            /* Full Modern Creative Editorial Bar */
            <motion.div
              key="nav-expanded"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.36, ease: EDITORIAL_EASE }}
              className="relative z-10 flex items-center justify-between gap-2.5 px-2.5 py-1.5 sm:gap-3.5 sm:px-3 sm:py-1.5"
            >
              {/* Brand Emblem Anchor (Circular Transparent Logo) */}
              <div className="flex items-center gap-2">
                <a
                  href="#heritage"
                  onClick={(e) => handleNavClick(e, '#heritage', 'heritage')}
                  aria-label="SHOBOWALE Oluwakemi — Back to top"
                  className="group flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full shadow-[0_4px_14px_rgba(0,0,0,0.35)] transition-transform duration-200 hover:scale-105 focus-visible:outline-none"
                >
                  <img
                    src="/portfolio-images/brand-logo.png"
                    alt="Oluwakemi Entertainment World logo"
                    className="h-full w-full object-cover"
                  />
                </a>

                {/* Mobile Interactive Menu Trigger */}
                <button
                  type="button"
                  aria-expanded={mobileMenuOpen}
                  aria-label={
                    mobileMenuOpen
                      ? 'Close navigation menu'
                      : 'Open navigation menu'
                  }
                  onClick={() => setMobileMenuOpen((prev) => !prev)}
                  className="inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-white/[0.08] px-3 py-2 text-[#F8F5F1] transition-colors duration-200 hover:bg-white/[0.15] active:scale-95 focus-visible:outline-none md:hidden"
                >
                  <span className="flex flex-col items-center justify-center gap-1.5">
                    <span
                      className={`block h-[1.5px] w-4 bg-[#E5B869] transition-transform duration-200 ease-out ${
                        mobileMenuOpen ? 'translate-y-[3.75px] rotate-45' : ''
                      }`}
                    />
                    <span
                      className={`block h-[1.5px] w-4 bg-[#F8F5F1] transition-transform duration-200 ease-out ${
                        mobileMenuOpen ? '-translate-y-[3.75px] -rotate-45' : ''
                      }`}
                    />
                  </span>
                  <span className="flex items-baseline gap-1.5 whitespace-nowrap">
                    <span className="font-mono-tech text-[9px] tracking-[0.16em] text-[#E5B869]">
                      {activeLink.index}
                    </span>
                    <span className="font-serif-editorial text-lg italic leading-none text-[#F8F5F1]">
                      {activeLink.label}
                    </span>
                  </span>
                </button>
              </div>

              {/* Delicate Colorless Hairline Divider After Logo on Desktop */}
              <span
                aria-hidden="true"
                className="hidden h-4 w-px bg-white/18 md:block"
              />

              {/* Desktop Creative Editorial Navigation Links */}
              <nav
                aria-label="Primary Navigation"
                onMouseLeave={() => setHoveredId(null)}
                className="relative hidden items-center gap-1 md:flex"
              >
                {NAV_LINKS.map((link) => {
                  const isHighlighted = indicatorKey === link.id;
                  const isActive = activeId === link.id;
                  return (
                    <a
                      key={link.id}
                      href={link.href}
                      onMouseEnter={() => setHoveredId(link.id)}
                      onClick={(e) => handleNavClick(e, link.href, link.id)}
                      className="relative flex shrink-0 items-baseline gap-1.5 whitespace-nowrap rounded-full px-4 py-2 transition-colors duration-200 focus-visible:outline-none"
                    >
                      {isHighlighted && (
                        <motion.span
                          layoutId="editorial-nav-pill"
                          transition={{
                            type: 'spring',
                            stiffness: 420,
                            damping: 34,
                          }}
                          className="pointer-events-none absolute inset-0 rounded-full bg-white/[0.12]"
                        />
                      )}

                      <span
                        className={`relative z-10 font-mono-tech text-[9px] tracking-[0.16em] transition-colors duration-200 ${
                          isActive || isHighlighted
                            ? 'text-[#E5B869]'
                            : 'text-white/45'
                        }`}
                      >
                        {link.index}
                      </span>

                      <span
                        className={`relative z-10 font-serif-editorial text-[1.15rem] leading-none tracking-[0.02em] transition-all duration-200 ${
                          isActive || isHighlighted
                            ? 'italic text-white'
                            : 'text-white/75'
                        }`}
                      >
                        {link.label}
                      </span>
                    </a>
                  );
                })}
              </nav>

              {/* Delicate Colorless Hairline Divider on Desktop */}
              <span
                aria-hidden="true"
                className="hidden h-4 w-px bg-white/18 md:block"
              />

              {/* Borderless Frosted CTA Button */}
              <div className="flex shrink-0 items-center">
                <MagneticButton
                  type="button"
                  strength={0.2}
                  onClick={onOpenBookingDrawer}
                  className="group relative inline-flex shrink-0 cursor-pointer items-center gap-1.5 overflow-hidden whitespace-nowrap rounded-full bg-white/[0.14] px-4 py-2 text-[11px] font-semibold tracking-[0.12em] text-[#F8F5F1] uppercase transition-colors duration-200 hover:text-[#130F0D] focus-visible:outline-none sm:px-5 sm:text-xs"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 -z-0 translate-y-full bg-[#F8F5F1] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0"
                  />
                  <span className="relative z-10 sm:hidden">Book</span>
                  <span className="relative z-10 hidden sm:inline">
                    Book Your Date
                  </span>
                  <ArrowUpRight className="relative z-10 h-3.5 w-3.5 text-[#E5B869] transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#130F0D]" />
                </MagneticButton>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Hairline Colorless Shimmer Progress Line */}
        <div aria-hidden="true" className="h-[1px] w-full bg-transparent">
          <div
            className="h-full w-full origin-left bg-gradient-to-r from-white/30 via-[#E5B869]/80 to-white/60 transition-transform duration-75"
            style={{ transform: `scaleX(${Math.max(0.03, scrollPercent)})` }}
          />
        </div>
      </motion.div>

      {/* Borderless Colorless Blurred Mobile Command Sheet */}
      <AnimatePresence>
        {mobileMenuOpen && !isMinimized && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.97 }}
            transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
            className="pointer-events-auto mt-2.5 w-full max-w-[440px] overflow-hidden rounded-2xl bg-neutral-950/[0.58] shadow-[0_24px_60px_rgba(0,0,0,0.45)] backdrop-blur-2xl backdrop-saturate-[1.15] md:hidden"
          >
            <nav
              aria-label="Mobile Navigation"
              className="flex flex-col divide-y divide-white/10 px-5 py-2"
            >
              {NAV_LINKS.map((link) => {
                const isActive = activeId === link.id;
                return (
                  <a
                    key={link.id}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href, link.id)}
                    className={`group flex items-center justify-between py-3.5 transition-colors ${
                      isActive
                        ? 'text-[#E5B869]'
                        : 'text-[#F8F5F1] hover:text-[#E5B869]'
                    }`}
                  >
                    <span className="flex items-baseline gap-3">
                      <span className="font-mono-tech text-[10px] tracking-[0.16em] text-[#E5B869]">
                        {link.index}
                      </span>
                      <span className="font-serif-editorial text-2xl italic leading-none tracking-wide">
                        {link.label}
                      </span>
                    </span>
                    <ArrowUpRight
                      className={`h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                        isActive ? 'text-[#E5B869]' : 'text-white/55'
                      }`}
                    />
                  </a>
                );
              })}

              <div className="flex items-center justify-between pt-3.5 pb-2.5 text-[11px] text-white/70">
                <span>Now Booking · 2026 / 2027</span>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenBookingDrawer();
                  }}
                  className="cursor-pointer font-semibold tracking-[0.12em] text-[#E5B869] uppercase underline underline-offset-4"
                >
                  Book Now
                </button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
