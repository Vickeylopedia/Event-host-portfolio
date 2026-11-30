import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  X,
} from 'lucide-react';
import {
  SELECTED_STAGES,
  StageCategory,
  StageShowcaseItem,
} from '../data/portfolioData';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import {
  EDITORIAL_VIEWPORT,
  sectionHeaderContainer,
  sectionHeaderItem,
  sectionHeaderSideItem,
} from '../lib/editorialMotion';
import heroSanyanSwatch from '../assets/images/hero_sanyan_swatch_panel_1795775861523.jpg';

interface StagesCommandedProps {
  onBookSimilarCeremony: (bookingFormat: string, city: string) => void;
  onEventClick?: () => void;
  onStoryModalChange?: (isOpen: boolean) => void;
}

const CATEGORIES: StageCategory[] = [
  'All Events',
  'Hosting',
  'Engagements',
  'Packaging',
  'Catering',
];

const RIBBON_ITEMS = [
  'CHAIR LADY',
  'EVENT MC',
  'BRIDE PRICE PACKAGING',
  'EVENT CATERING',
  'ACCEPTANCE LETTERS',
  'WEDDINGS & PARTIES',
];

const SIGNATURE_PILLARS = [
  {
    id: 'pillar-hosting',
    category: 'Hosting' as StageCategory,
    title: 'EVENT MC & CHAIR LADY.',
    copy: 'Warm, lively mic hosting for traditional engagements, wedding receptions, birthdays, and family parties.',
    image: '/portfolio-images/event-live-hosting.jpg',
    objectPosition: 'object-[50%_18%]',
    imagePosition: 'bottom' as const,
  },
  {
    id: 'pillar-packaging',
    category: 'Packaging' as StageCategory,
    title: 'BRIDE PRICE PACKAGING.',
    copy: 'Luxury Eru Iyawo gift boxes, yams, fresh fruit hampers, and gold-framed Proposal & Acceptance Letters.',
    image: '/portfolio-images/service-bride-price-packaging.jpg',
    objectPosition: 'object-center',
    imagePosition: 'top' as const,
  },
  {
    id: 'pillar-catering',
    category: 'Catering' as StageCategory,
    title: 'EVENT CATERING & HOSTING.',
    copy: 'Delicious Nigerian party dishes, small chops, traditional refreshments, and neat serving for happy guests.',
    image: '/portfolio-images/event-outdoor-celebration.jpg',
    objectPosition: 'object-[50%_16%]',
    imagePosition: 'bottom' as const,
  },
];

const CLONE_COUNT = 2;
const AUTOPLAY_MS = 6200;

export const StagesCommanded: React.FC<StagesCommandedProps> = ({
  onBookSimilarCeremony,
  onEventClick,
  onStoryModalChange,
}) => {
  const [activeCategory, setActiveCategory] =
    useState<StageCategory>('All Events');
  const [featuredPillarIdx, setFeaturedPillarIdx] = useState<number>(1);
  const [selectedStage, setSelectedStage] = useState<StageShowcaseItem | null>(
    null
  );

  // Horizontal infinite carousel state
  const totalStages = SELECTED_STAGES.length;
  const [trackIndex, setTrackIndex] = useState<number>(CLONE_COUNT);
  const [isInstantJump, setIsInstantJump] = useState<boolean>(false);
  const [isHovered, setIsHovered] = useState<boolean>(false);
  const [dragOffset, setDragOffset] = useState<number>(0);
  const [isDragging, setIsDragging] = useState<boolean>(false);

  const dragStartXRef = useRef<number>(0);
  const dragStartYRef = useRef<number>(0);
  const didDragRef = useRef<boolean>(false);
  const pointerActiveRef = useRef<boolean>(false);

  const pillarsReveal = useRevealOnScroll<HTMLDivElement>(0.12);
  const galleryReveal = useRevealOnScroll<HTMLDivElement>(0.08);

  const extendedSlides = useMemo(() => {
    const headClones = SELECTED_STAGES.slice(-CLONE_COUNT);
    const tailClones = SELECTED_STAGES.slice(0, CLONE_COUNT);
    return [...headClones, ...SELECTED_STAGES, ...tailClones];
  }, []);

  const activeRealIndex =
    (((trackIndex - CLONE_COUNT) % totalStages) + totalStages) % totalStages;

  // Normalize clone index seamlessly back to its identical real index
  const normalizeTrackIfClone = useCallback(() => {
    if (trackIndex < CLONE_COUNT || trackIndex >= CLONE_COUNT + totalStages) {
      const normalized = CLONE_COUNT + activeRealIndex;
      setIsInstantJump(true);
      setTrackIndex(normalized);
    }
  }, [trackIndex, totalStages, activeRealIndex]);

  useEffect(() => {
    if (!isInstantJump) return;
    let raf2 = 0;
    const raf1 = requestAnimationFrame(() => {
      raf2 = requestAnimationFrame(() => {
        setIsInstantJump(false);
      });
    });
    return () => {
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
    };
  }, [isInstantJump]);

  // Fallback normalization in case reduced-motion disables transitionend
  useEffect(() => {
    if (trackIndex >= CLONE_COUNT && trackIndex < CLONE_COUNT + totalStages) {
      return;
    }
    const timer = window.setTimeout(() => {
      normalizeTrackIfClone();
    }, 760);
    return () => window.clearTimeout(timer);
  }, [trackIndex, totalStages, normalizeTrackIfClone]);

  const goNext = useCallback(() => {
    setIsInstantJump(false);
    setTrackIndex((prev) => {
      if (prev >= CLONE_COUNT + totalStages) return prev;
      return prev + 1;
    });
  }, [totalStages]);

  const goPrev = useCallback(() => {
    setIsInstantJump(false);
    setTrackIndex((prev) => {
      if (prev <= CLONE_COUNT - 1) return prev;
      return prev - 1;
    });
  }, []);

  const goToRealIndex = useCallback((targetRealIdx: number) => {
    setIsInstantJump(false);
    setTrackIndex(CLONE_COUNT + targetRealIdx);
  }, []);

  // Auto-glide timer (pauses on hover, drag, or open lightbox modal)
  const shouldAutoGlide = !isHovered && !isDragging && !selectedStage;

  useEffect(() => {
    if (!shouldAutoGlide) return;
    const timer = window.setInterval(() => {
      goNext();
    }, AUTOPLAY_MS);
    return () => window.clearInterval(timer);
  }, [shouldAutoGlide, goNext]);

  // Keep category filter pill synchronized when sliding manually or via category selection
  const handleSelectCategory = (category: StageCategory) => {
    setActiveCategory(category);
    if (category === 'All Events') {
      goToRealIndex(0);
      return;
    }
    const matchingIdx = SELECTED_STAGES.findIndex(
      (item) => item.category === category
    );
    if (matchingIdx !== -1) {
      goToRealIndex(matchingIdx);
    }
  };

  useEffect(() => {
    onStoryModalChange?.(Boolean(selectedStage));
    if (!selectedStage) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedStage(null);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedStage, onStoryModalChange]);

  const handleCardSpotlight = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--spot-x', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--spot-y', `${e.clientY - rect.top}px`);
  };

  const handlePillarClick = (category: StageCategory) => {
    handleSelectCategory(category);
    onEventClick?.();
    const el = document.getElementById('stages-lookbook');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  // Pointer drag / touch swipe handlers for tactile horizontal gliding
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    pointerActiveRef.current = true;
    didDragRef.current = false;
    dragStartXRef.current = e.clientX;
    dragStartYRef.current = e.clientY;
    setDragOffset(0);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!pointerActiveRef.current) return;
    const dx = e.clientX - dragStartXRef.current;
    const dy = e.clientY - dragStartYRef.current;

    if (!didDragRef.current && Math.abs(dx) > 10 && Math.abs(dx) > Math.abs(dy)) {
      didDragRef.current = true;
      setIsDragging(true);
    }
    if (didDragRef.current) {
      setDragOffset(dx);
    }
  };

  const finishPointerDrag = () => {
    if (!pointerActiveRef.current) return;
    pointerActiveRef.current = false;
    const finalOffset = dragOffset;
    setIsDragging(false);
    setDragOffset(0);

    if (finalOffset <= -55) {
      goNext();
    } else if (finalOffset >= 55) {
      goPrev();
    }
  };

  const ribbonLoop = [...RIBBON_ITEMS, ...RIBBON_ITEMS, ...RIBBON_ITEMS];

  return (
    <section id="stages" className="relative overflow-hidden bg-[#14110F]">
      {/* Slanted Kinetic Electric-Lime Graphic Ribbon Divider (Echoing the Hero Slash & Agency Poster Style) */}
      <div className="relative z-20 pt-5 pb-2">
        <div className="-mx-8 -rotate-[1.15deg] border-y-2 border-[#120E0C] bg-[#A3E635] py-3.5 text-[#120E0C] shadow-[0_14px_40px_rgba(0,0,0,0.5)] sm:py-4">
          <div className="animate-marquee-fast items-center">
          {ribbonLoop.map((label, i) => (
            <div key={`${label}-${i}`} className="flex shrink-0 items-center">
              <span className="font-display-syne px-5 text-sm font-extrabold tracking-[0.06em] uppercase sm:px-7 sm:text-lg lg:text-xl">
                {label}
              </span>
              <span aria-hidden="true" className="font-mono-tech text-sm font-bold opacity-55">
                /
              </span>
            </div>
          ))}
          </div>
        </div>
      </div>

      {/* BAND A: High-Contrast Dark Editorial Pillar Triad (Inspired by Agency Color-Blocked Showcase) */}
      <div className="relative overflow-hidden bg-[#14110F] py-20 text-[#F8F5F1] sm:py-24">
        {/* Subtle Nigerian Adire Geometric Background Art */}
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.055]"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern
              id="adire-stages-grid"
              width="120"
              height="120"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M60 8 L112 60 L60 112 L8 60 Z"
                fill="none"
                stroke="#E5B869"
                strokeWidth="0.9"
              />
              <circle cx="60" cy="60" r="10" fill="none" stroke="#A3E635" strokeWidth="0.7" />
              <line x1="0" y1="60" x2="120" y2="60" stroke="#E5B869" strokeWidth="0.4" strokeDasharray="4 6" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#adire-stages-grid)" />
        </svg>

        <div
          ref={pillarsReveal.ref}
          className="relative z-10 mx-auto max-w-[1380px] px-4 sm:px-8 lg:px-12"
        >
          {/* Poster Header Row */}
          <motion.div
            variants={sectionHeaderContainer}
            initial="hidden"
            whileInView="visible"
            viewport={EDITORIAL_VIEWPORT}
            className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between"
          >
            <div className="max-w-2xl">
              <motion.div
                variants={sectionHeaderItem}
                className="flex items-center gap-2.5"
              >
                <span
                  aria-hidden="true"
                  className="inline-block h-2 w-2 bg-[#A3E635]"
                />
                <p className="font-mono-tech text-[11px] tracking-[0.2em] text-[#E5B869] uppercase">
                  02 · What I Do
                </p>
              </motion.div>
              <motion.h2
                variants={sectionHeaderItem}
                className="font-display-syne mt-3 text-3xl font-extrabold leading-[1.03] tracking-tight text-[#F8F5F1] uppercase sm:text-4xl lg:text-[2.85rem]"
              >
                Making Every Event Feel{' '}
                <span className="font-serif-editorial font-semibold italic normal-case text-[#E5B869]">
                  Easy &amp;
                </span>{' '}
                Unforgettable.
              </motion.h2>
            </div>

            <motion.button
              variants={sectionHeaderSideItem}
              type="button"
              onClick={() =>
                onBookSimilarCeremony('Corporate Event / Dinner', 'Lagos')
              }
              className="group inline-flex w-fit cursor-pointer items-center gap-3 rounded-[2px] border border-[#F5EFE9]/25 bg-[#1B1714] px-5 py-3 text-xs font-semibold tracking-[0.14em] text-[#F8F5F1] uppercase transition-all duration-200 hover:border-[#A3E635] hover:bg-[#A3E635] hover:text-[#120E0C]"
            >
              <span>Book Your Event</span>
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#A3E635] text-[#120E0C] transition-colors group-hover:bg-[#120E0C] group-hover:text-[#A3E635]">
                <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </motion.button>
          </motion.div>

          {/* Interactive 3-Column Color-Blocked Pillar Cards (Center / Hovered Card Switches to High-Impact Gold/Bronze Block) */}
          <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3 lg:gap-6">
            {SIGNATURE_PILLARS.map((pillar, idx) => {
              const isSpotlight = featuredPillarIdx === idx;
              return (
                <article
                  key={pillar.id}
                  onMouseEnter={() => setFeaturedPillarIdx(idx)}
                  onMouseMove={handleCardSpotlight}
                  onClick={() => handlePillarClick(pillar.category)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handlePillarClick(pillar.category);
                    }
                  }}
                  style={{
                    transitionDelay: `${idx * 70}ms`,
                  }}
                  className={`portfolio-spotlight-card group flex cursor-pointer flex-col justify-between overflow-hidden rounded-[3px] border p-5 transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] sm:p-6 ${
                    pillarsReveal.isVisible
                      ? 'translate-y-0 opacity-100'
                      : 'translate-y-8 opacity-0'
                  } ${
                    isSpotlight
                      ? 'border-[#E5B869] bg-gradient-to-b from-[#9E6B38] via-[#7A4F26] to-[#4A2E14] text-[#F8F5F1] shadow-[0_24px_60px_rgba(0,0,0,0.55)] md:-translate-y-2'
                      : 'border-[#F5EFE9]/12 bg-[#1B1714] text-[#F8F5F1] hover:border-[#E5B869]/55'
                  }`}
                >
                  {pillar.imagePosition === 'top' && (
                    <div className="mb-5 overflow-hidden rounded-[2px] border border-[#F8F5F1]/20 bg-[#120E0C]">
                      <img
                        src={pillar.image}
                        alt={pillar.title}
                        referrerPolicy="no-referrer"
                        className={`aspect-[16/10] w-full object-cover ${pillar.objectPosition} transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105`}
                      />
                    </div>
                  )}

                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="font-display-syne text-lg font-extrabold leading-tight tracking-tight uppercase sm:text-xl">
                        {pillar.title}
                      </h3>
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-transform duration-300 group-hover:rotate-45 ${
                          isSpotlight
                            ? 'bg-[#A3E635] text-[#120E0C]'
                            : 'bg-[#A3E635]/90 text-[#120E0C]'
                        }`}
                      >
                        <ArrowUpRight className="h-4 w-4 stroke-[2.5]" />
                      </span>
                    </div>

                    <p
                      className={`mt-3 text-xs leading-relaxed sm:text-sm ${
                        isSpotlight ? 'text-[#F8F0E5]' : 'text-[#BDB4AC]'
                      }`}
                    >
                      {pillar.copy}
                    </p>
                  </div>

                  {pillar.imagePosition === 'bottom' && (
                    <div className="mt-5 overflow-hidden rounded-[2px] border border-[#F8F5F1]/14 bg-[#120E0C]">
                      <img
                        src={pillar.image}
                        alt={pillar.title}
                        referrerPolicy="no-referrer"
                        className={`aspect-[16/10] w-full object-cover ${pillar.objectPosition} transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105`}
                      />
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </div>

      {/* BAND B: Staggered Asymmetric Editorial Lookbook on Textured Adire Sandstone (NOT Flat White!) */}
      <div
        id="stages-lookbook"
        className="bg-adire-sandstone relative border-t border-[#171311]/15 py-20 text-[#171311] sm:py-24"
      >
        {/* Subtle Nigerian Woven Aso-Oke Vertical Textile Graphic Border Strips */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 hidden w-3 opacity-80 xl:block"
        >
          <img
            src={heroSanyanSwatch}
            alt=""
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover"
          />
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 hidden w-3 opacity-80 xl:block"
        >
          <img
            src={heroSanyanSwatch}
            alt=""
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover"
          />
        </div>

        <div
          ref={galleryReveal.ref}
          className="relative z-10 mx-auto max-w-[1340px] px-4 sm:px-8 lg:px-12"
        >
          {/* Editorial Lookbook Header + Interactive Filter Bar */}
          <motion.div
            variants={sectionHeaderContainer}
            initial="hidden"
            whileInView="visible"
            viewport={EDITORIAL_VIEWPORT}
            className="flex flex-col gap-6 border-b border-[#171311]/18 pb-8 lg:flex-row lg:items-end lg:justify-between"
          >
            <div className="max-w-xl">
              <motion.p
                variants={sectionHeaderItem}
                className="font-mono-tech text-[10px] tracking-[0.22em] text-[#7D5524] uppercase"
              >
                Recent Events · 2024 – 2025
              </motion.p>
              <motion.h2
                variants={sectionHeaderItem}
                className="font-display-syne mt-2 text-3xl font-extrabold leading-[1.02] tracking-tight text-[#171311] uppercase sm:text-4xl lg:text-[2.65rem]"
              >
                Turning Big Days Into{' '}
                <span className="font-serif-editorial italic font-bold normal-case text-[#7D5524]">
                  Memorable
                </span>{' '}
                Moments.
              </motion.h2>
            </div>

            {/* Crisp Interactive Category Jump Tabs */}
            <motion.div
              variants={sectionHeaderSideItem}
              role="tablist"
              aria-label="Jump to portfolio stage category"
              className="flex flex-wrap items-center gap-2"
            >
              {CATEGORIES.map((category) => {
                const currentStageCategory =
                  SELECTED_STAGES[activeRealIndex]?.category;
                const active =
                  activeCategory === 'All Events'
                    ? category === 'All Events'
                    : category === currentStageCategory;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => handleSelectCategory(category)}
                    className={`cursor-pointer whitespace-nowrap rounded-[2px] border px-3.5 py-2 text-[11px] font-bold tracking-[0.1em] uppercase transition-all duration-200 ${
                      active
                        ? 'border-[#171311] bg-[#171311] text-[#A3E635]'
                        : 'border-[#171311]/20 bg-[#F3ECE4]/75 text-[#3B332D] hover:border-[#171311] hover:text-[#171311]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </motion.div>
          </motion.div>
        </div>

        {/* Full-Width Horizontal Editorial Carousel Stage */}
        <div
          className={`relative z-10 mt-10 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] sm:mt-12 ${
            galleryReveal.isVisible
              ? 'translate-y-0 opacity-100'
              : 'translate-y-8 opacity-0'
          }`}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => {
            setIsHovered(false);
            finishPointerDrag();
          }}
        >
          {/* Carousel Stage Wrapper with Flanking Left & Right Side Buttons */}
          <div className="relative">
            {/* Left Side Carousel Button */}
            <button
              type="button"
              onPointerDown={(e) => e.stopPropagation()}
              onClick={goPrev}
              aria-label="Previous memorable moment"
              className="group absolute left-2 top-1/2 z-30 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#F8F5F1]/22 bg-[#14110F]/84 text-[#F8F5F1] shadow-[0_14px_34px_rgba(0,0,0,0.36)] backdrop-blur-md transition-all duration-200 hover:scale-105 hover:border-[#A3E635] hover:bg-[#A3E635] hover:text-[#120E0C] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A3E635] sm:left-4 sm:h-12 sm:w-12 lg:left-6 lg:h-14 lg:w-14 xl:left-[max(2rem,calc(14%-4.5rem))]"
            >
              <ChevronLeft className="h-5 w-5 transition-transform duration-200 group-hover:-translate-x-0.5 sm:h-6 sm:w-6" />
            </button>

            {/* Right Side Carousel Button */}
            <button
              type="button"
              onPointerDown={(e) => e.stopPropagation()}
              onClick={goNext}
              aria-label="Next memorable moment"
              className="group absolute right-2 top-1/2 z-30 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#F8F5F1]/22 bg-[#14110F]/84 text-[#F8F5F1] shadow-[0_14px_34px_rgba(0,0,0,0.36)] backdrop-blur-md transition-all duration-200 hover:scale-105 hover:border-[#A3E635] hover:bg-[#A3E635] hover:text-[#120E0C] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A3E635] sm:right-4 sm:h-12 sm:w-12 lg:right-6 lg:h-14 lg:w-14 xl:right-[max(2rem,calc(14%-4.5rem))]"
            >
              <ChevronRight className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-0.5 sm:h-6 sm:w-6" />
            </button>

            {/* Carousel Track Viewport with Drag & Keyboard Navigation */}
            <div
              role="region"
              aria-roledescription="carousel"
              aria-label="Memorable Moments horizontal showcase"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'ArrowRight') {
                  e.preventDefault();
                  goNext();
                } else if (e.key === 'ArrowLeft') {
                  e.preventDefault();
                  goPrev();
                }
              }}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={finishPointerDrag}
              onPointerCancel={finishPointerDrag}
              className={`moments-carousel-viewport relative w-full select-none overflow-hidden py-3 outline-none focus-visible:ring-2 focus-visible:ring-[#171311] ${
                isDragging ? 'cursor-grabbing' : 'cursor-grab'
              }`}
              style={{ touchAction: 'pan-y' }}
            >
              {/* Subtle Left/Right Sandstone Edge Vignettes for Cinematic Depth */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 z-20 hidden w-16 bg-gradient-to-r from-[#E8DFD5] via-[#E8DFD5]/60 to-transparent lg:block xl:w-28"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 right-0 z-20 hidden w-16 bg-gradient-to-l from-[#E8DFD5] via-[#E8DFD5]/60 to-transparent lg:block xl:w-28"
              />

            {/* Sliding Horizontal Rail */}
            <div
              onTransitionEnd={(e) => {
                if (e.target === e.currentTarget && e.propertyName === 'transform') {
                  normalizeTrackIfClone();
                }
              }}
              className={`flex w-full items-stretch will-change-transform ${
                isInstantJump || isDragging
                  ? 'transition-none'
                  : 'transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]'
              }`}
              style={{
                transform: `translate3d(calc((100% - var(--slide-w)) / 2 - var(--slide-w) * ${trackIndex} + ${dragOffset}px), 0, 0)`,
              }}
            >
              {extendedSlides.map((stage, idx) => {
                const offset = idx - trackIndex;
                const isActive = offset === 0;
                const isAdjacent = Math.abs(offset) === 1;

                return (
                  <div
                    key={`${stage.id}-slot-${idx}`}
                    style={{
                      flex: '0 0 var(--slide-w)',
                      width: 'var(--slide-w)',
                    }}
                    className="px-2 sm:px-3.5 lg:px-5"
                  >
                    <article
                      onClick={() => {
                        if (didDragRef.current) return;
                        onEventClick?.();
                        if (isActive) {
                          setSelectedStage(stage);
                        } else if (offset > 0) {
                          goNext();
                        } else {
                          goPrev();
                        }
                      }}
                      className={`group relative grid h-full grid-cols-1 overflow-hidden rounded-[3px] border bg-[#15110E] text-[#F8F5F1] lg:grid-cols-12 ${
                        isInstantJump
                          ? 'transition-none'
                          : 'transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]'
                      } ${
                        isActive
                          ? 'scale-100 cursor-pointer border-[#171311] opacity-100 shadow-[0_28px_70px_rgba(23,19,17,0.32)]'
                          : isAdjacent
                            ? 'scale-[0.92] cursor-pointer border-[#171311]/35 opacity-65 shadow-[0_14px_34px_rgba(23,19,17,0.16)] hover:opacity-85'
                            : 'pointer-events-none scale-[0.86] border-[#171311]/20 opacity-30'
                      }`}
                    >
                      {/* Left Side: Wide Cinematic Stage Photograph with Horizontal Depth Parallax */}
                      <div className="relative overflow-hidden bg-[#120E0C] lg:col-span-7">
                        <div className="aspect-[16/10] h-full w-full overflow-hidden lg:aspect-auto lg:min-h-[410px]">
                          <img
                            src={stage.image}
                            alt={`${stage.title} at ${stage.cityVenue}`}
                            draggable={false}
                            referrerPolicy="no-referrer"
                            className={`h-full w-full object-cover ${
                              stage.imagePosition || 'object-center'
                            } ${
                              isInstantJump
                                ? 'transition-none'
                                : 'transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]'
                            } ${
                              isActive
                                ? 'translate-x-0 scale-[1.01] group-hover:scale-[1.05]'
                                : offset < 0
                                  ? 'translate-x-4 scale-[1.1]'
                                  : '-translate-x-4 scale-[1.1]'
                            }`}
                          />
                        </div>

                        {/* Subtle Editorial Scrim */}
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#120E0C]/75 via-transparent to-[#120E0C]/25 lg:bg-gradient-to-r lg:from-transparent lg:via-transparent lg:to-[#15110E]/35"
                        />

                        {/* Plate Index & Category Badge */}
                        <div className="absolute left-4 top-4 flex items-center gap-2">
                          <span className="font-mono-tech border border-[#E5B869]/55 bg-[#120E0C]/88 px-2.5 py-1 text-[10px] font-bold tracking-[0.18em] text-[#E5B869] backdrop-blur-md">
                            {stage.indexNumber}
                          </span>
                          <span className="font-mono-tech border border-[#F8F5F1]/20 bg-[#120E0C]/75 px-2.5 py-1 text-[10px] font-medium tracking-[0.14em] text-[#F8F5F1] uppercase backdrop-blur-md">
                            {stage.category}
                          </span>
                        </div>

                        {/* Kinetic Lime Hover Arrow Badge on Active Card */}
                        {isActive && (
                          <span className="absolute bottom-4 right-4 flex h-11 w-11 items-center justify-center rounded-full bg-[#A3E635] text-[#120E0C] shadow-lg transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110 group-hover:rotate-45">
                            <ArrowUpRight className="h-5 w-5 stroke-[2.4]" />
                          </span>
                        )}
                      </div>

                      {/* Right Side: Horizontal Editorial Story Panel + Woven Sanyan Trim */}
                      <div className="relative flex flex-col justify-between p-5 sm:p-7 lg:col-span-5 lg:p-8">
                        {/* Authentic Vertical Sanyan Native Textile Strip Dividing Image & Narrative */}
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-y-0 left-0 hidden w-2 overflow-hidden border-r border-[#E5B869]/45 lg:block"
                        >
                          <img
                            src={heroSanyanSwatch}
                            alt=""
                            draggable={false}
                            referrerPolicy="no-referrer"
                            className="h-full w-full object-cover"
                          />
                        </div>

                        <div className="lg:pl-3">
                          <div className="flex items-center justify-between gap-3">
                            <p className="font-mono-tech text-[10px] font-bold tracking-[0.18em] text-[#A3E635] uppercase tabular-nums">
                              {stage.cityShort} · {stage.year}
                            </p>
                            <span className="font-mono-tech text-[10px] tracking-[0.12em] text-[#B8AEA6] uppercase">
                              {stage.guestCapacity}
                            </span>
                          </div>

                          <h3 className="mt-3 font-serif-editorial text-2xl font-bold leading-[1.12] text-[#F8F5F1] transition-colors group-hover:text-[#E5B869] sm:text-[1.85rem]">
                            {stage.title}
                          </h3>

                          <p className="mt-3 line-clamp-3 text-xs leading-relaxed text-[#CFC6BE] sm:text-sm">
                            {stage.brief}
                          </p>
                        </div>

                        <div className="mt-6 border-t border-[#F8F5F1]/12 pt-4 lg:pl-3">
                          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                            <div>
                              <span className="block font-mono-tech text-[9px] tracking-[0.16em] text-[#9E948C] uppercase">
                                Venue
                              </span>
                              <span className="mt-0.5 block font-medium text-[#EFE8E1]">
                                {stage.cityVenue}
                              </span>
                            </div>
                          </div>

                          <div className="mt-4 flex items-center justify-between gap-3">
                            <span className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.14em] text-[#E5B869] uppercase transition-colors group-hover:text-[#A3E635]">
                              <span>
                                {isActive ? 'Read Full Story' : 'View Event'}
                              </span>
                              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                            </span>
                            <span className="font-mono-tech text-[10px] tracking-[0.12em] text-[#8E847C] uppercase">
                              {stage.rolePlayed}
                            </span>
                          </div>
                        </div>
                      </div>
                    </article>
                  </div>
                );
              })}
              </div>
            </div>
          </div>
        </div>

        {/* Graphic Editorial Callout Strip (Inspired by "OUR WORK SPEAKS FOR ITSELF" Block) */}
        <div className="relative z-10 mx-auto max-w-[1340px] px-4 sm:px-8 lg:px-12">
          <motion.div
            variants={sectionHeaderContainer}
            initial="hidden"
            whileInView="visible"
            viewport={EDITORIAL_VIEWPORT}
            className="mt-14 grid grid-cols-1 items-center gap-6 overflow-hidden rounded-[3px] border border-[#171311] bg-[#14110F] p-6 text-[#F8F5F1] shadow-[0_24px_60px_rgba(23,19,17,0.22)] sm:p-8 lg:grid-cols-12"
          >
            <motion.div
              variants={sectionHeaderItem}
              className="flex items-center gap-5 lg:col-span-7"
            >
              <div className="hidden h-20 w-16 shrink-0 overflow-hidden rounded-[2px] border border-[#E5B869]/50 sm:block">
                <img
                  src={heroSanyanSwatch}
                  alt="Nigerian Sanyan hand-woven textile accent"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>
              <div>
                <p className="font-mono-tech text-[10px] tracking-[0.2em] text-[#A3E635] uppercase">
                  340+ Events Hosted · Nigeria, UK &amp; Beyond · Always On Time
                </p>
                <h3 className="font-display-syne mt-1 text-2xl font-extrabold tracking-tight uppercase sm:text-3xl">
                  My Work Speaks For Itself.
                </h3>
              </div>
            </motion.div>

            <motion.div
              variants={sectionHeaderSideItem}
              className="flex flex-wrap items-center gap-4 lg:col-span-5 lg:justify-end"
            >
              <span className="inline-flex items-center gap-2 text-xs text-[#C7BEB8]">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#A3E635]" />
                <span>2026 / 2027 Dates Open</span>
              </span>
              <button
                type="button"
                onClick={() =>
                  onBookSimilarCeremony('Wedding Reception', 'Lagos')
                }
                className="inline-flex cursor-pointer items-center gap-2 rounded-[2px] bg-[#A3E635] px-5 py-3 text-xs font-extrabold tracking-[0.12em] text-[#120E0C] uppercase transition-colors hover:bg-[#E5B869]"
              >
                <span>Book Your Event</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Crisp Centered Editorial Story Lightbox Modal (Zero Oriki Audio Widget) */}
      {selectedStage && (
        <div
          onClick={() => setSelectedStage(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="stage-modal-title"
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[#0F0C0A]/86 p-3 backdrop-blur-md sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-[2px] border border-[#E5B869]/40 bg-[#EFE7DE] text-[#171311] shadow-[0_32px_90px_rgba(0,0,0,0.8)]"
          >
            <div className="flex items-center justify-between gap-4 border-b border-[#171311]/15 bg-[#E6DDD2] px-5 py-4 sm:px-8">
              <div className="min-w-0">
                <p className="font-mono-tech text-[10px] tracking-[0.18em] text-[#7D5524] uppercase tabular-nums">
                  {selectedStage.indexNumber} · {selectedStage.category} ·{' '}
                  {selectedStage.year}
                </p>
                <h3
                  id="stage-modal-title"
                  className="truncate font-serif-editorial text-xl font-bold text-[#171311] sm:text-2xl"
                >
                  {selectedStage.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedStage(null)}
                aria-label="Close event story"
                className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-[2px] border border-[#171311]/25 bg-[#EFE7DE] text-[#171311] transition-colors hover:bg-[#171311] hover:text-[#A3E635]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="overflow-y-auto p-5 sm:p-8">
              <div className="grid grid-cols-1 gap-7 lg:grid-cols-12">
                <div className="lg:col-span-6">
                  <div className="overflow-hidden rounded-[2px] border border-[#171311]/15 bg-[#171311]">
                    <img
                      src={selectedStage.image}
                      alt={selectedStage.title}
                      referrerPolicy="no-referrer"
                      className={`aspect-[4/3] w-full object-cover ${
                        selectedStage.imagePosition || 'object-center'
                      }`}
                    />
                  </div>
                  <div className="mt-4 grid grid-cols-2 gap-4 border-t border-[#171311]/15 pt-4 text-xs tabular-nums">
                    <div>
                      <span className="block text-[#756A61]">Venue</span>
                      <span className="mt-0.5 block font-semibold text-[#171311]">
                        {selectedStage.cityVenue}
                      </span>
                    </div>
                    <div>
                      <span className="block text-[#756A61]">Guests</span>
                      <span className="mt-0.5 block font-semibold text-[#171311]">
                        {selectedStage.guestCapacity}
                      </span>
                    </div>
                    <div>
                      <span className="block text-[#756A61]">My Role</span>
                      <span className="mt-0.5 block font-semibold text-[#7D5524]">
                        {selectedStage.rolePlayed}
                      </span>
                    </div>
                    <div>
                      <span className="block text-[#756A61]">Planner / Host</span>
                      <span className="mt-0.5 block font-semibold text-[#171311]">
                        {selectedStage.clientPartner}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col justify-between lg:col-span-6">
                  <div>
                    <div className="space-y-3.5 text-sm leading-relaxed text-[#38312B]">
                      {selectedStage.storyParagraphs.map((paragraph, i) => (
                        <p key={i}>{paragraph}</p>
                      ))}
                    </div>

                    <div className="mt-6 border-t border-[#171311]/15 pt-5">
                      <p className="font-mono-tech text-[10px] tracking-[0.18em] text-[#7D5524] uppercase">
                        Event Highlights
                      </p>
                      <ul className="mt-3 space-y-2.5">
                        {selectedStage.highlights.map((hl) => (
                          <li
                            key={hl}
                            className="flex items-start gap-2.5 text-xs leading-relaxed text-[#241F1B] sm:text-sm"
                          >
                            <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#7D5524]" />
                            <span>{hl}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-7 border-t border-[#171311]/15 pt-5">
                    <button
                      type="button"
                      onClick={() => {
                        const fmt = selectedStage.bookingFormat;
                        const city = selectedStage.cityShort;
                        setSelectedStage(null);
                        onBookSimilarCeremony(fmt, city);
                      }}
                      className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-[2px] bg-[#171311] px-6 py-3.5 text-xs font-bold tracking-[0.14em] text-[#A3E635] uppercase transition-colors hover:bg-[#7D5524] hover:text-[#F8F5F1]"
                    >
                      <span>Book Me For A Similar Event</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
