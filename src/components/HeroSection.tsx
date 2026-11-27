import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { VENUE_AND_PLANNER_LOGOS } from '../data/portfolioData';
import { CutoutAlagaPortrait } from './CutoutAlagaPortrait';
import { EDITORIAL_EASE } from '../lib/editorialMotion';
import heroSanyanBackdrop from '../assets/images/hero_sanyan_brown_backdrop_1795775858809.jpg';
import heroSanyanSwatch from '../assets/images/hero_sanyan_swatch_panel_1795775861523.jpg';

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
                Lagos · Abuja · London · Anywhere You Celebrate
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
              <span className="sr-only">SHOBOWALE Adeyemi — </span>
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

          {/* Lower-Left Edge: Authentic Framed Nigerian Hand-Woven Sanyan Aso-Oke Swatch */}
          <figure
            className="absolute bottom-7 left-0 z-30 hidden will-change-transform sm:block lg:bottom-9"
            style={{ transform: `translate3d(0, ${-p * 38}px, 0)` }}
          >
            <motion.div
              initial={{ opacity: 0, x: -24, y: 12 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5, ease: EDITORIAL_EASE }}
              className="w-[86px] rounded-none border border-[#E5B869]/55 bg-[#15100D]/92 p-1.5 shadow-[0_20px_50px_rgba(5,3,2,0.82)] backdrop-blur-md lg:w-[104px]"
            >
              <div className="relative h-[182px] w-full overflow-hidden rounded-none border border-[#F5EFE9]/16 lg:h-[218px]">
                <img
                  src={heroSanyanSwatch}
                  alt="Macro detail of hand-woven Nigerian Yoruba Sanyan Aso-Oke native attire swatch"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-center contrast-[1.06]"
                />
              </div>
              <figcaption className="font-mono-tech mt-1.5 flex items-center justify-between px-0.5 text-[9px] tracking-[0.14em] text-[#E5B869] uppercase">
                <span>SANYAN</span>
                <span>01</span>
              </figcaption>
            </motion.div>
          </figure>

          {/*
            Unified 2:3 Portrait + Curved Halo Typography + Radiating Rectangular Ribbons Frame.
            Locking all three layers to the exact portrait coordinate box guarantees that
            "ADUNNI ADEYEMI" sweeps cleanly from the left around her Gele crown without ever
            touching her headwrap, and stops a deliberate space before the green ribbon at all widths.
          */}
          <div
            className="relative z-20 mx-auto aspect-[2/3] w-[268px] shrink-0 will-change-transform sm:w-[348px] lg:w-[392px] xl:w-[418px]"
            style={{ transform: `translate3d(0, ${p * 38}px, 0)` }}
          >
            {/* Radiating Three Sharp-Edged Architectural Accent Ribbons Emerging Behind Right Side */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-[64%] top-[30%] z-10 h-[44%] w-[64%] will-change-transform sm:w-[76%] lg:w-[88%]"
              style={{ transform: `translate3d(0, ${-p * 42}px, 0)` }}
            >
              {/* Electric Lime (Green) Architectural Ribbon — emerges cleanly a deliberate space after the end of "ADEYEMI" */}
              <motion.div
                initial={{ scaleX: 0, opacity: 0, rotate: -19 }}
                animate={{ scaleX: 1, opacity: 1, rotate: -19 }}
                transition={{ duration: 0.72, delay: 0.42, ease: EDITORIAL_EASE }}
                style={{ transformOrigin: 'left center' }}
                className="absolute left-0 top-[5%] h-7 w-[88%] rounded-none border border-[#130F0D]/40 bg-[#A3E635] shadow-[0_12px_30px_rgba(163,230,53,0.22)] sm:h-9 lg:h-10"
              />
              {/* Brushed Champagne Gold Architectural Ribbon */}
              <motion.div
                initial={{ scaleX: 0, opacity: 0, rotate: -10 }}
                animate={{ scaleX: 1, opacity: 1, rotate: -10 }}
                transition={{ duration: 0.72, delay: 0.5, ease: EDITORIAL_EASE }}
                style={{ transformOrigin: 'left center' }}
                className="absolute left-[8%] top-[35%] h-7 w-[96%] rounded-none border border-[#130F0D]/40 bg-[#E5B869] shadow-[0_12px_30px_rgba(229,184,105,0.24)] sm:h-9 lg:h-10"
              />
              {/* Cool Smoked Umber-Bronze Architectural Ribbon */}
              <motion.div
                initial={{ scaleX: 0, opacity: 0, rotate: -2 }}
                animate={{ scaleX: 1, opacity: 1, rotate: -2 }}
                transition={{ duration: 0.72, delay: 0.58, ease: EDITORIAL_EASE }}
                style={{ transformOrigin: 'left center' }}
                className="absolute left-[4%] top-[65%] h-7 w-[82%] rounded-none border border-[#E5B869]/35 bg-[#5C4436] shadow-[0_12px_30px_rgba(10,6,4,0.45)] sm:h-9 lg:h-10"
              />
            </div>

            {/* Creative Curved Halo Name ("SHOBOWALE ADEYEMI") Sweeping From Left, Round Over Gele Crown, Stopping Before the Green Ribbon */}
            <motion.svg
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.92, delay: 0.28, ease: EDITORIAL_EASE }}
              viewBox="0 0 600 900"
              aria-label="SHOBOWALE Adeyemi"
              className="pointer-events-none absolute inset-0 z-30 h-full w-full overflow-visible select-none"
            >
              <defs>
                {/*
                  Gele center ≈ (286, 260), Gele outer radius ≈ 238.
                  Baseline text orbit R = 282 keeps a crisp 44-unit gap outside her Gele crown so lettering never touches the headwrap.
                  Sweeps clockwise from left (168°: x=10.2, y=318.6) over the crown (270°)
                  to right (338°: x=547.5, y=154.4) — stopping cleanly a clear space before the green ribbon!
                */}
                <path
                  id="adunni-gele-halo-arc"
                  d="M 10.2 318.6 A 282 282 0 0 1 547.5 154.4"
                  fill="none"
                />
                {/* Delicate inner editorial hairline orbit matching the sweep */}
                <path
                  id="adunni-gele-guide-arc"
                  d="M 25.8 315.3 A 266 266 0 0 1 532.6 160.4"
                  fill="none"
                />
                <linearGradient id="halo-gold-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#FBF0D9" />
                  <stop offset="48%" stopColor="#E5B869" />
                  <stop offset="100%" stopColor="#C89543" />
                </linearGradient>
                <filter id="halo-text-shadow" x="-20%" y="-20%" width="140%" height="140%">
                  <feDropShadow
                    dx="0"
                    dy="5"
                    stdDeviation="7"
                    floodColor="#090604"
                    floodOpacity="0.88"
                  />
                </filter>
              </defs>

              {/* Subtle sculptural gold hairline arc & start/end diamond ornaments */}
              <motion.use
                href="#adunni-gele-guide-arc"
                stroke="#E5B869"
                strokeOpacity="0.34"
                strokeWidth="1.2"
                strokeDasharray="3 5"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.9, delay: 0.44, ease: EDITORIAL_EASE }}
              />
              <motion.polygon
                points="25.8,310.3 30.8,315.3 25.8,320.3 20.8,315.3"
                fill="#E5B869"
                fillOpacity="0.82"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.54, ease: EDITORIAL_EASE }}
              />
              <motion.polygon
                points="532.6,155.4 537.6,160.4 532.6,165.4 527.6,160.4"
                fill="#A3E635"
                fillOpacity="0.92"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.62, ease: EDITORIAL_EASE }}
              />

              {/* Curved Authoritative Editorial Name */}
              <text
                filter="url(#halo-text-shadow)"
                fontFamily="'Gloock', Georgia, serif"
                fontWeight="400"
                fontSize="48"
                letterSpacing="5.5"
              >
                <textPath
                  href="#adunni-gele-halo-arc"
                  startOffset="50%"
                  textAnchor="middle"
                >
                  <tspan fill="#F8F5F1">SHOBOWALE</tspan>
                  <tspan fill="#E5B869" fontSize="30" dy="-5">
                    {' '}·{' '}
                  </tspan>
                  <tspan fill="url(#halo-gold-grad)" dy="5">
                    ADEYEMI
                  </tspan>
                </textPath>
              </text>
            </motion.svg>

            {/* Central Subject: High-Contrast Studio-Lit B&W Cutout Portrait Anchored to Bottom Edge */}
            <motion.div
              initial={{ opacity: 0, y: 38, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.95, delay: 0.08, ease: EDITORIAL_EASE }}
              className="relative z-20 h-full w-full"
            >
              <CutoutAlagaPortrait
                src="/images/alaga-hero-portrait-cutout.png"
                webpSrc="/images/alaga-hero-portrait-cutout.webp"
                alt="SHOBOWALE Adeyemi — Premier Nigerian Master of Ceremonies and Luxury Compere"
                className="relative z-20 h-full w-full object-contain object-bottom drop-shadow-[0_24px_48px_rgba(8,5,3,0.94)]"
              />
            </motion.div>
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
          <div className="flex shrink-0 flex-wrap items-center justify-between gap-x-5 gap-y-1 text-xs text-[#DFD8D2] lg:justify-start">
            <span className="font-medium text-[#F8F5F1]">
              Next Open Dates:{' '}
              <span className="text-[#E5B869]">Nov 2026 – Apr 2027</span>
            </span>
            <span aria-hidden="true" className="hidden text-[#F5EFE9]/25 sm:inline">
              |
            </span>
            <a
              href="#inquiry"
              className="font-mono-tech text-[11px] tracking-wider text-[#CFC7C0] transition-colors hover:text-[#E5B869]"
            >
              @shobowaleadeyemi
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
