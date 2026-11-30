import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { VENUE_AND_PLANNER_LOGOS } from '../data/portfolioData';
import { CutoutAlagaPortrait } from './CutoutAlagaPortrait';
import { EDITORIAL_EASE } from '../lib/editorialMotion';
import heroSanyanBackdrop from '../assets/images/hero_sanyan_brown_backdrop_1795775858809.jpg';

interface HeroSectionProps {
  onOpenBookingDrawer: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onOpenBookingDrawer,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mediaQuery.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mediaQuery.addEventListener('change', onChange);
    return () => mediaQuery.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (reducedMotion) {
      setScrollProgress(0);
      return;
    }

    let rafId = 0;
    const updateParallax = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = Math.max(rect.height, 1);
      const progress = Math.min(1, Math.max(0, -rect.top / total));
      setScrollProgress(progress);
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateParallax);
    };

    updateParallax();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
    };
  }, [reducedMotion]);

  const p = reducedMotion ? 0 : scrollProgress;
  const marqueeLogos = [...VENUE_AND_PLANNER_LOGOS, ...VENUE_AND_PLANNER_LOGOS];

  return (
    <section
      id="heritage"
      ref={sectionRef}
      className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden bg-[#130F0D] pt-[74px] sm:pt-[84px]"
    >
      {/* Layer 0: Full-Bleed Authentic Cool-Brown Nigerian Hand-Loomed Sanyan Aso-Oke Native Attire Photograph */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-y-12 inset-x-0 z-0 will-change-transform"
        style={{ transform: `translate3d(0, ${p * 68}px, 0)` }}
      >
        <motion.div
          initial={{ scale: 1.07, opacity: 0.45 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.3, ease: EDITORIAL_EASE }}
          className="h-full w-full"
        >
          <img
            src={heroSanyanBackdrop}
            alt=""
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-center opacity-[0.76] contrast-[1.06] saturate-[0.95]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#130F0D]/80 via-[#1B1512]/38 to-[#110D0B]/94" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_46%,rgba(34,26,21,0.12)_0%,rgba(16,12,10,0.82)_82%)]" />
        </motion.div>
      </div>

      {/* Architectural Editorial Broadsheet Grid Hairlines */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.14, ease: EDITORIAL_EASE }}
        className="pointer-events-none absolute inset-x-0 bottom-[56px] top-[76px] z-[5] mx-auto hidden max-w-[1400px] border-x border-[#F5EFE9]/[0.1] lg:block"
      >
        <div className="absolute inset-y-0 left-1/2 w-px bg-[#F5EFE9]/[0.06]" />
        <div className="absolute inset-x-0 top-[210px] h-px bg-[#F5EFE9]/[0.06]" />
      </motion.div>

      {/* Main Editorial Poster Stage */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1400px] flex-1 flex-col justify-between px-4 sm:px-8 lg:px-12">
        {/* Top Editorial Masthead Row (flanks the centered curved-halo portrait on desktop) */}
        <div className="relative z-30 flex flex-col gap-5 pt-4 sm:pt-6 lg:flex-row lg:items-start lg:justify-between lg:pt-8">
          {/* Upper-Left: Editorial Intro Copy */}
          <div
            className="w-fit max-w-[295px] will-change-transform"
            style={{ transform: `translate3d(0, ${-p * 28}px, 0)` }}
          >
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.72, delay: 0.3, ease: EDITORIAL_EASE }}
              className="hidden border-t border-[#F5EFE9]/16 pt-3.5 lg:block"
            >
              <p className="text-xs leading-relaxed text-[#E3DCD6]">
                I host weddings, traditional engagements, corporate dinners, and private parties—bringing warmth, good humour, and easy energy to every room.
              </p>
              <p className="font-mono-tech mt-2.5 text-[10px] tracking-[0.18em] text-[#E5B869] uppercase">
                Ogun State · Lagos · Nationwide · Anywhere You Celebrate
              </p>
            </motion.div>
          </div>

          {/* Upper-Right: Refined Editorial Title & Action Block (lets the curved halo around her head own the name) */}
          <div
            className="text-left will-change-transform lg:max-w-[330px] lg:text-right"
            style={{ transform: `translate3d(0, ${-p * 22}px, 0)` }}
          >
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.22, ease: EDITORIAL_EASE }}
              className="font-mono-tech mb-1.5 text-[10px] tracking-[0.22em] text-[#E5B869] uppercase"
            >
              Event Host &amp; Chair Lady
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.78, delay: 0.3, ease: EDITORIAL_EASE }}
              className="font-display-syne text-[clamp(1.75rem,2.9vw,2.55rem)] font-bold leading-[1.06] tracking-[-0.03em] text-[#F8F5F1] drop-shadow-[0_6px_24px_rgba(8,5,3,0.85)]"
            >
              <span className="sr-only">SHOBOWALE Oluwakemi — </span>
              Your Event Host
              <span className="font-mc-signature mt-1 block text-[0.96em] font-normal not-italic leading-[1.12] tracking-[-0.015em] text-[#E5B869]">
                &amp; Master of Ceremonies
              </span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.68, delay: 0.42, ease: EDITORIAL_EASE }}
              className="mt-4 flex flex-wrap items-center gap-5 border-t border-[#F5EFE9]/18 pt-3.5 lg:justify-end"
            >
              <button
                type="button"
                onClick={onOpenBookingDrawer}
                className="group inline-flex cursor-pointer items-center gap-2 text-xs font-semibold tracking-[0.14em] text-[#F8F5F1] uppercase transition-colors hover:text-[#E5B869]"
              >
                <span className="border-b border-[#E5B869] pb-0.5">
                  Book Your Date
                </span>
                <ArrowUpRight className="h-4 w-4 text-[#E5B869] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
              <a
                href="#stages"
                className="inline-flex items-center gap-1.5 text-xs font-medium tracking-[0.12em] text-[#D7CFC9] uppercase transition-colors hover:text-[#F8F5F1]"
              >
                Past Events
              </a>
            </motion.div>
          </div>
        </div>

        {/* Central Poster Artwork Stage */}
        <div className="relative mt-14 flex min-h-[430px] w-full flex-1 items-end justify-center sm:mt-16 sm:min-h-[520px] lg:-mt-24 lg:min-h-[590px]">
          {/* Faint Vertically Stacked Editorial Typography Behind Left Shoulder */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[2%] top-[14%] z-10 hidden select-none flex-col items-start leading-[0.83] will-change-transform lg:flex xl:left-[7%]"
            style={{ transform: `translate3d(0, ${p * 26}px, 0)` }}
          >
            {['HOST', 'PARTY', 'STAGE', 'WARMTH'].map((word, idx) => (
              <motion.span
                key={word}
                initial={{ opacity: 0, x: idx * 10 - 22 }}
                animate={{ opacity: 1, x: idx * 10 }}
                transition={{
                  duration: 0.8,
                  delay: 0.34 + idx * 0.08,
                  ease: EDITORIAL_EASE,
                }}
                className="font-hero-sculpture text-[4.3rem] tracking-tight text-[#F5EFE9]/[0.075] xl:text-[5.2rem]"
              >
                {word}
              </motion.span>
            ))}
          </div>


          {/*
            Unified 2:3 Architectural Gold Arch Portal + Subject Inside Frame + Outside Curved Name + Radiating Ribbons.
            - Subject sits cleanly INSIDE the gold arch portal (left pillar straight up from bottom -> top arch over head -> right pillar).
            - All three ribbons start strictly behind the solid center of the subject (left-[47%], z-10 behind z-20 subject) so their start edges never show.
            - Gold arch line cuts cleanly BEFORE the green ribbon and resumes cleanly AFTER the bronze ribbon down to the bottom edge, never touching any ribbon.
            - "SHOBOWALE · OLUWAKEMI" curves cleanly OUTSIDE the gold arch frame, stopping a clear space before the green ribbon.
          */}
          <div
            className="relative z-20 mx-auto aspect-[2/3] w-[268px] shrink-0 will-change-transform sm:w-[348px] lg:w-[392px] xl:w-[418px]"
            style={{ transform: `translate3d(0, ${p * 34}px, 0)` }}
          >
            {/* Radiating Three Sharp-Edged Architectural Accent Ribbons Emerging From Behind the Subject Through the Right Arch Cut */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-[47%] top-[34%] z-10 h-[40%] w-[82%] sm:w-[95%] lg:w-[108%]"
            >
              {/* Electric Lime (Green) Architectural Ribbon — Starts Behind Subject's Head/Gele */}
              <motion.div
                initial={{ scaleX: 0, opacity: 0, rotate: -19 }}
                animate={{ scaleX: 1, opacity: 1, rotate: -19 }}
                transition={{ duration: 0.72, delay: 0.42, ease: EDITORIAL_EASE }}
                style={{ transformOrigin: 'left center' }}
                className="absolute left-0 top-[8%] h-7 w-[92%] rounded-none border border-[#130F0D]/40 bg-[#A3E635] shadow-[0_12px_30px_rgba(163,230,53,0.22)] sm:h-9 lg:h-10"
              />
              {/* Brushed Champagne Gold Architectural Ribbon — Starts Behind Subject's Neck/Chest */}
              <motion.div
                initial={{ scaleX: 0, opacity: 0, rotate: -10 }}
                animate={{ scaleX: 1, opacity: 1, rotate: -10 }}
                transition={{ duration: 0.72, delay: 0.5, ease: EDITORIAL_EASE }}
                style={{ transformOrigin: 'left center' }}
                className="absolute left-0 top-[38%] h-7 w-full rounded-none border border-[#130F0D]/40 bg-[#E5B869] shadow-[0_12px_30px_rgba(229,184,105,0.24)] sm:h-9 lg:h-10"
              />
              {/* Cool Smoked Umber-Bronze Architectural Ribbon — Starts Behind Subject's Torso */}
              <motion.div
                initial={{ scaleX: 0, opacity: 0, rotate: -2 }}
                animate={{ scaleX: 1, opacity: 1, rotate: -2 }}
                transition={{ duration: 0.72, delay: 0.58, ease: EDITORIAL_EASE }}
                style={{ transformOrigin: 'left center' }}
                className="absolute left-0 top-[68%] h-7 w-[86%] rounded-none border border-[#E5B869]/35 bg-[#5C4436] shadow-[0_12px_30px_rgba(10,6,4,0.45)] sm:h-9 lg:h-10"
              />
            </div>

            {/* Arch Portal Interior: Subject Framed Inside the Gold Arch (x=4%..96%, top=12.89%..100%, exact R=276 semicircle) */}
            <motion.div
              initial={{ opacity: 0, y: 34, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.95, delay: 0.08, ease: EDITORIAL_EASE }}
              className="absolute bottom-0 left-[4%] right-[4%] top-[12.89%] z-20 overflow-hidden rounded-t-[9999px] bg-gradient-to-b from-[#17120F]/55 via-[#130F0D]/20 to-[#110D0B]/70"
            >
              <CutoutAlagaPortrait
                src="/portfolio-images/erasebg-transformed-hq.png"
                webpSrc="/portfolio-images/erasebg-transformed-hq.webp"
                alt="SHOBOWALE Oluwakemi — Nigerian Event Host, Master of Ceremonies and Chair Lady"
                className="relative z-20 h-full w-full origin-bottom translate-x-[6.5%] scale-[1.24] object-contain object-bottom drop-shadow-[0_24px_48px_rgba(8,5,3,0.92)]"
              />
            </motion.div>

            {/* Gold Architectural Arch Frame (with clean cut across the 3 ribbons) + Outside Curved "SHOBOWALE · OLUWAKEMI" */}
            <motion.svg
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.9, delay: 0.22, ease: EDITORIAL_EASE }}
              viewBox="0 0 600 900"
              aria-label="SHOBOWALE Oluwakemi"
              className="pointer-events-none absolute inset-0 z-30 h-full w-full overflow-visible select-none"
            >
              <defs>
                {/*
                  Gold Arch Frame Geometry (viewBox 600x900, arch center = (300, 392), R = 276):
                  - Left straight pillar: (24, 940) -> (24, 392)
                  - Semicircular arch over head (apex y = 116): sweeps from 180° (24, 392) to 314° (491.7, 193.5),
                    cutting cleanly BEFORE the green ribbon.
                  - Right straight pillar resumes cleanly AFTER the bronze ribbon at (576, 626) straight down to (576, 940).
                */}
                <linearGradient id="arch-gold-stroke" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#FCECD0" />
                  <stop offset="38%" stopColor="#E5B869" />
                  <stop offset="72%" stopColor="#C9923F" />
                  <stop offset="100%" stopColor="#F5DBA6" />
                </linearGradient>

                <linearGradient id="halo-gold-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#FBF0D9" />
                  <stop offset="48%" stopColor="#E5B869" />
                  <stop offset="100%" stopColor="#C89543" />
                </linearGradient>

                {/*
                  Outside Curved Name Orbit (R = 306 around same arch center (300, 392)):
                  30 units strictly OUTSIDE the R = 276 gold arch frame so SHOBOWALE · OLUWAKEMI is outside the frame.
                  Sweeps clockwise from left (184°: x=-5.3, y=370.7) over the gold arch apex
                  to right (312°: x=504.8, y=164.6) — stopping cleanly before the green ribbon!
                */}
                <path
                  id="shobowale-outside-arch-text"
                  d="M -5.3 370.7 A 306 306 0 0 1 504.8 164.6"
                  fill="none"
                />

                <filter id="halo-text-shadow" x="-20%" y="-20%" width="140%" height="140%">
                  <feDropShadow
                    dx="0"
                    dy="5"
                    stdDeviation="7"
                    floodColor="#090604"
                    floodOpacity="0.9"
                  />
                </filter>

                <filter id="gold-frame-glow" x="-15%" y="-15%" width="130%" height="130%">
                  <feDropShadow
                    dx="0"
                    dy="0"
                    stdDeviation="4"
                    floodColor="#E5B869"
                    floodOpacity="0.32"
                  />
                </filter>
              </defs>

              {/* Main Gold Arch Frame — Part 1: Straight Up Left Edge -> Over Crown -> Cuts Before Green Ribbon */}
              <motion.path
                d="M 24 940 L 24 392 A 276 276 0 0 1 491.7 193.5"
                fill="none"
                stroke="url(#arch-gold-stroke)"
                strokeWidth="3"
                strokeLinecap="square"
                filter="url(#gold-frame-glow)"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 1.05, delay: 0.25, ease: EDITORIAL_EASE }}
              />

              {/* Delicate Inner Gold Double-Line Accent — Part 1 */}
              <motion.path
                d="M 33 940 L 33 392 A 267 267 0 0 1 485.5 200.0"
                fill="none"
                stroke="#E5B869"
                strokeOpacity="0.42"
                strokeWidth="1"
                strokeLinecap="square"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 1.05, delay: 0.34, ease: EDITORIAL_EASE }}
              />

              {/* Architectural Gold Cut Cap Above the Three Ribbons */}
              <motion.polygon
                points="491.7,188.5 496.7,193.5 491.7,198.5 486.7,193.5"
                fill="#E5B869"
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.45, delay: 0.95, ease: EDITORIAL_EASE }}
              />

              {/* Main Gold Arch Frame — Part 2: Resumes Cleanly After the Third Ribbon Straight Down to Bottom Edge */}
              <motion.path
                d="M 576 626 L 576 940"
                fill="none"
                stroke="url(#arch-gold-stroke)"
                strokeWidth="3"
                strokeLinecap="square"
                filter="url(#gold-frame-glow)"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.65, delay: 0.68, ease: EDITORIAL_EASE }}
              />

              {/* Delicate Inner Gold Double-Line Accent — Part 2 */}
              <motion.path
                d="M 567 626 L 567 940"
                fill="none"
                stroke="#E5B869"
                strokeOpacity="0.42"
                strokeWidth="1"
                strokeLinecap="square"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.65, delay: 0.74, ease: EDITORIAL_EASE }}
              />

              {/* Architectural Gold Resume Cap Below the Third Ribbon */}
              <motion.polygon
                points="576,621 581,626 576,631 571,626"
                fill="#E5B869"
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.45, delay: 0.95, ease: EDITORIAL_EASE }}
              />

              {/* Curved Authoritative Editorial Name — OUTSIDE the Gold Arch Frame */}
              <motion.text
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.85, delay: 0.42, ease: EDITORIAL_EASE }}
                filter="url(#halo-text-shadow)"
                fontFamily="'Gloock', Georgia, serif"
                fontWeight="400"
                fontSize="38"
                letterSpacing="3.6"
              >
                <textPath
                  href="#shobowale-outside-arch-text"
                  startOffset="50%"
                  textAnchor="middle"
                >
                  <tspan fill="#F8F5F1">SHOBOWALE</tspan>
                  <tspan fill="#E5B869" fontSize="24" dy="-3">
                    {' '}·{' '}
                  </tspan>
                  <tspan fill="url(#halo-gold-grad)" dy="3">
                    OLUWAKEMI
                  </tspan>
                </textPath>
              </motion.text>
            </motion.svg>
          </div>

          {/* Lower-Right Editorial Index Caption (Desktop) */}
          <motion.div
            initial={{ opacity: 0, x: 22 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.78, delay: 0.54, ease: EDITORIAL_EASE }}
            className="absolute bottom-8 right-0 z-30 hidden max-w-[235px] border-t border-[#E5B869]/45 pt-3 text-right xl:block"
          >
            <p className="font-mono-tech text-[10px] tracking-[0.18em] text-[#E5B869] uppercase">
              Hosting Since 2016
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-[#E3DCD6]">
              Over 340 weddings, company dinners, traditional engagements, and birthdays hosted in Nigeria and abroad.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Anchored Bottom Hero Editorial Bar & Continuous Monochrome Venue/Planner Marquee */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.72, delay: 0.6, ease: EDITORIAL_EASE }}
        className="relative z-30 border-t border-[#E5B869]/30 bg-[#120E0C]/92 backdrop-blur-xl"
      >
        <div className="mx-auto flex max-w-[1440px] flex-col gap-3 px-4 py-3.5 sm:px-8 lg:flex-row lg:items-center lg:gap-8 lg:px-12">
          <div className="flex shrink-0 items-center text-xs text-[#DFD8D2]">
            <a
              href="#inquiry"
              className="font-mono-tech text-[11px] tracking-wider text-[#CFC7C0] transition-colors hover:text-[#E5B869]"
            >
              @shobowaleoluwakemi
            </a>
          </div>

          <div
            aria-hidden="true"
            className="hidden h-4 w-px shrink-0 bg-[#E5B869]/30 lg:block"
          />

          <div className="relative flex-1 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
            <div className="animate-marquee-left items-center gap-10">
              {marqueeLogos.map((item, idx) => (
                <div
                  key={`${item.name}-${idx}`}
                  className="flex shrink-0 items-center gap-10"
                >
                  <div className="flex items-baseline gap-2.5 whitespace-nowrap">
                    <span className="font-serif-editorial text-sm font-semibold tracking-[0.1em] text-[#F8F5F1]/78 transition-colors hover:text-[#F8F5F1]">
                      {item.name}
                    </span>
                    <span className="font-mono-tech text-[9px] tracking-[0.14em] text-[#ACA39C]">
                      {item.tag}
                    </span>
                  </div>
                  <span
                    aria-hidden="true"
                    className="text-[9px] text-[#E5B869]/55"
                  >
                    ◆
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};
