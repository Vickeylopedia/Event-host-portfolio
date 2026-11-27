import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check } from 'lucide-react';
import {
  CLIENT_VOICES,
  REPERTOIRE_DISCIPLINES,
} from '../data/portfolioData';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import {
  EDITORIAL_VIEWPORT,
  sectionHeaderContainer,
  sectionHeaderItem,
  sectionHeaderSideItem,
} from '../lib/editorialMotion';
import heroSanyanBackdrop from '../assets/images/hero_sanyan_brown_backdrop_1795775858809.jpg';
import heroSanyanSwatch from '../assets/images/hero_sanyan_swatch_panel_1795775861523.jpg';
import stageCorporateGala from '../assets/images/stage_corporate_gala_1795776533267.jpg';
import stageLuxuryReception from '../assets/images/stage_luxury_reception_1795776536049.jpg';
import stageRoyalTraditional from '../assets/images/stage_royal_traditional_1795776536054.jpg';
import stageDestinationSummit from '../assets/images/stage_destination_summit_1795776536415.jpg';

interface ServicesBentoProps {
  onSelectServiceInquiry: (bookingFormat: string) => void;
}

const MASTERY_METRICS = [
  { label: 'Keeping Events Running On Time', value: 100, color: '#A3E635' },
  { label: 'Reading The Crowd & Good Energy', value: 98, color: '#E5B869' },
  { label: 'Yoruba & English Fluency', value: 100, color: '#171311' },
];

export const ServicesBento: React.FC<ServicesBentoProps> = ({
  onSelectServiceInquiry,
}) => {
  const [activeId, setActiveId] = useState<string>(REPERTOIRE_DISCIPLINES[0].id);
  const masteryReveal = useRevealOnScroll<HTMLDivElement>(0.15);

  const activeDiscipline =
    REPERTOIRE_DISCIPLINES.find((item) => item.id === activeId) ||
    REPERTOIRE_DISCIPLINES[0];

  const handleCardSpotlight = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--spot-x', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--spot-y', `${e.clientY - rect.top}px`);
  };

  return (
    <section
      id="repertoire"
      className="relative overflow-hidden border-t border-[#E5B869]/20 bg-[#120F0D] text-[#F8F5F1]"
    >
      {/* PART A: Iconic Inline-Photo Kinetic Statement Manifesto Band (Inspired by Agency Reference) */}
      <div className="relative overflow-hidden border-b border-[#F5EFE9]/12 py-16 sm:py-24">
        {/* Subtle Real Sanyan Native Fabric Texture Backdrop */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
          <img
            src={heroSanyanBackdrop}
            alt=""
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover opacity-[0.22]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#120F0D]/90 via-[#120F0D]/76 to-[#120F0D]/95" />
        </div>

        <motion.div
          variants={sectionHeaderContainer}
          initial="hidden"
          whileInView="visible"
          viewport={EDITORIAL_VIEWPORT}
          className="relative z-10 mx-auto max-w-[1320px] px-4 text-center sm:px-8 lg:px-12"
        >
          <motion.p
            variants={sectionHeaderItem}
            className="font-mono-tech mb-6 inline-flex items-center gap-3 text-[10px] tracking-[0.24em] text-[#E5B869] uppercase"
          >
            <span aria-hidden="true" className="h-px w-6 bg-[#A3E635]" />
            <span>03 · Services &amp; Style</span>
            <span aria-hidden="true" className="h-px w-6 bg-[#A3E635]" />
          </motion.p>

          {/* Interactive Oversized Poster Statement with Live Inline Stage Photographs */}
          <motion.h2
            variants={sectionHeaderItem}
            className="font-display-syne mx-auto max-w-5xl text-2xl font-extrabold leading-[1.35] tracking-tight text-[#F8F5F1] uppercase sm:text-4xl lg:text-[2.95rem]"
          >
            Hosting{' '}
            <button
              type="button"
              onMouseEnter={() => setActiveId('corporate-gala')}
              onClick={() => setActiveId('corporate-gala')}
              aria-label="Highlight Corporate Events"
              className={`group relative mx-1 inline-block h-9 w-16 cursor-pointer overflow-hidden rounded-[2px] border align-middle transition-all duration-300 hover:-rotate-2 hover:scale-110 sm:h-12 sm:w-24 ${
                activeId === 'corporate-gala'
                  ? 'border-[#A3E635] ring-2 ring-[#A3E635]/50'
                  : 'border-[#E5B869]/50'
              }`}
            >
              <img
                src={stageCorporateGala}
                alt="Corporate Event Dinner"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </button>{' '}
            <span className="text-[#A3E635]">Company Dinners,</span>{' '}
            <button
              type="button"
              onMouseEnter={() => setActiveId('luxury-receptions')}
              onClick={() => setActiveId('luxury-receptions')}
              aria-label="Highlight Wedding Receptions"
              className={`group relative mx-1 inline-block h-9 w-16 cursor-pointer overflow-hidden rounded-[2px] border align-middle transition-all duration-300 hover:rotate-2 hover:scale-110 sm:h-12 sm:w-24 ${
                activeId === 'luxury-receptions'
                  ? 'border-[#A3E635] ring-2 ring-[#A3E635]/50'
                  : 'border-[#E5B869]/50'
              }`}
            >
              <img
                src={stageLuxuryReception}
                alt="Wedding Reception"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </button>{' '}
            <span className="font-serif-editorial font-semibold italic normal-case text-[#E5B869]">
              Wedding Receptions,
            </span>{' '}
            <button
              type="button"
              onMouseEnter={() => setActiveId('traditional-alaga')}
              onClick={() => setActiveId('traditional-alaga')}
              aria-label="Highlight Traditional Engagements"
              className={`group relative mx-1 inline-block h-9 w-16 cursor-pointer overflow-hidden rounded-[2px] border align-middle transition-all duration-300 hover:-rotate-2 hover:scale-110 sm:h-12 sm:w-24 ${
                activeId === 'traditional-alaga'
                  ? 'border-[#A3E635] ring-2 ring-[#A3E635]/50'
                  : 'border-[#E5B869]/50'
              }`}
            >
              <img
                src={stageRoyalTraditional}
                alt="Traditional Engagement"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </button>{' '}
            Traditional Engagements &amp;{' '}
            <button
              type="button"
              onMouseEnter={() => setActiveId('destination-private')}
              onClick={() => setActiveId('destination-private')}
              aria-label="Highlight Destination Parties"
              className={`group relative mx-1 inline-block h-9 w-16 cursor-pointer overflow-hidden rounded-[2px] border align-middle transition-all duration-300 hover:rotate-2 hover:scale-110 sm:h-12 sm:w-24 ${
                activeId === 'destination-private'
                  ? 'border-[#A3E635] ring-2 ring-[#A3E635]/50'
                  : 'border-[#E5B869]/50'
              }`}
            >
              <img
                src={stageDestinationSummit}
                alt="Destination Party Abroad"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </button>{' '}
            Parties Abroad.
          </motion.h2>

          <motion.p
            variants={sectionHeaderItem}
            className="mt-5 text-xs tracking-wide text-[#BEB4AC] sm:text-sm"
          >
            Tap or hover on any photo above — or pick a service below — to see how I host each kind of event.
          </motion.p>
        </motion.div>
      </div>

      {/* PART B: Interactive Mastery Plate (Woven Parchment + Animated Bars) & 4 Hover-Sweep Repertoire Rows */}
      <div
        ref={masteryReveal.ref}
        className="mx-auto max-w-[1380px] px-4 py-16 sm:px-8 sm:py-22 lg:px-12"
      >
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: High-Contrast Woven Sandstone Mastery & Dynamic Preview Card (NOT flat white!) */}
          <div className="bg-adire-sandstone relative flex flex-col justify-between overflow-hidden rounded-[3px] border border-[#E5B869]/35 p-6 text-[#171311] shadow-[0_24px_60px_rgba(0,0,0,0.5)] sm:p-7 lg:col-span-5">
            <div>
              {/* Dynamic Live Stage Photo Frame + Rotating Nigerian Starburst Seal */}
              <div className="relative overflow-hidden rounded-[2px] border border-[#171311]/20 bg-[#14100D]">
                <img
                  key={activeDiscipline.id}
                  src={activeDiscipline.previewImage}
                  alt={activeDiscipline.title}
                  referrerPolicy="no-referrer"
                  className="aspect-[16/11] w-full object-cover transition-transform duration-500"
                />
                {/* Authentic Sanyan Textile Corner Accent Strip */}
                <div className="absolute left-0 top-0 h-full w-2.5 overflow-hidden border-r border-[#E5B869]/60">
                  <img
                    src={heroSanyanSwatch}
                    alt=""
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#120E0C]/92 via-[#120E0C]/55 to-transparent p-4 pl-6">
                  <p className="font-mono-tech text-[10px] tracking-[0.16em] text-[#A3E635] uppercase">
                    {activeDiscipline.index} · {activeDiscipline.tag}
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-[#F8F5F1]">
                    {activeDiscipline.previewCaption}
                  </p>
                </div>
              </div>

              {/* Rotating Motion-Graphic Starburst Credential + Animated Mastery Bars */}
              <div className="mt-6 flex items-center justify-between border-b border-[#171311]/15 pb-4">
                <div>
                  <p className="font-display-syne text-lg font-extrabold tracking-tight uppercase text-[#171311]">
                    Warmth Meets Good Timing
                  </p>
                  <p className="text-xs text-[#594F47]">
                    Over 10 years hosting events across Nigeria and abroad
                  </p>
                </div>
                <div className="flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-[2px] border border-[#171311] bg-[#A3E635] leading-none text-[#120E0C]">
                  <span className="font-display-syne text-sm font-extrabold">10+</span>
                  <span className="font-mono-tech text-[8px] font-bold tracking-widest uppercase">
                    YRS
                  </span>
                </div>
              </div>

              {/* Scroll-Animated Horizontal Mastery Bars (Inspired by Reference Graphic Bars) */}
              <div className="mt-5 space-y-3.5">
                {MASTERY_METRICS.map((metric, i) => (
                  <div key={metric.label}>
                    <div className="flex items-center justify-between text-xs font-semibold text-[#171311]">
                      <span>{metric.label}</span>
                      <span className="font-mono-tech tabular-nums">
                        {metric.value}%
                      </span>
                    </div>
                    <div className="mt-1.5 h-2 w-full overflow-hidden rounded-[1px] bg-[#171311]/15">
                      <div
                        className="h-full transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)]"
                        style={{
                          width: masteryReveal.isVisible
                            ? `${metric.value}%`
                            : '0%',
                          backgroundColor: metric.color,
                          transitionDelay: `${i * 140}ms`,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 pt-2">
              <button
                type="button"
                onClick={() =>
                  onSelectServiceInquiry(activeDiscipline.bookingFormat)
                }
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-[2px] bg-[#171311] px-5 py-3 text-xs font-bold tracking-[0.14em] text-[#A3E635] uppercase transition-colors hover:bg-[#7D5524] hover:text-[#F8F5F1]"
              >
                <span>Book This Service</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Right Column: 4 High-Contrast Interactive Hover-Sweep Repertoire Rows (Inspired by Reference Excellence List) */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <motion.div
              variants={sectionHeaderContainer}
              initial="hidden"
              whileInView="visible"
              viewport={EDITORIAL_VIEWPORT}
              className="mb-5 flex items-end justify-between gap-4"
            >
              <div>
                <motion.p
                  variants={sectionHeaderItem}
                  className="font-mono-tech text-[10px] tracking-[0.2em] text-[#E5B869] uppercase"
                >
                  How I Can Help
                </motion.p>
                <motion.h3
                  variants={sectionHeaderItem}
                  className="font-display-syne mt-1 text-2xl font-extrabold uppercase tracking-tight text-[#F8F5F1] sm:text-3xl"
                >
                  Four Ways We Can Work Together.
                </motion.h3>
              </div>
              <motion.span
                variants={sectionHeaderSideItem}
                className="font-mono-tech hidden text-[10px] tracking-[0.14em] text-[#A3E635] uppercase sm:inline"
              >
                Tap To See Details
              </motion.span>
            </motion.div>

            <div className="divide-y divide-[#F5EFE9]/12 border-y border-[#F5EFE9]/14">
              {REPERTOIRE_DISCIPLINES.map((discipline) => {
                const isActive = discipline.id === activeId;
                return (
                  <div
                    key={discipline.id}
                    onMouseEnter={() => setActiveId(discipline.id)}
                    className={`group relative overflow-hidden transition-colors duration-250 ${
                      isActive
                        ? 'bg-[#1D1815]'
                        : 'bg-transparent hover:bg-[#191512]'
                    }`}
                  >
                    {/* Kinetic Electric-Lime Active Top Edge Indicator */}
                    <span
                      aria-hidden="true"
                      className={`absolute inset-y-0 left-0 w-[3px] transition-all duration-300 ${
                        isActive ? 'bg-[#A3E635]' : 'bg-transparent'
                      }`}
                    />

                    <button
                      type="button"
                      aria-expanded={isActive}
                      onClick={() => setActiveId(discipline.id)}
                      className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-5 text-left focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#A3E635]"
                    >
                      <div className="flex items-baseline gap-4">
                        <span
                          className={`font-mono-tech text-xs font-bold tracking-[0.16em] ${
                            isActive ? 'text-[#A3E635]' : 'text-[#8C817A]'
                          }`}
                        >
                          {discipline.index}
                        </span>
                        <div>
                          <h4
                            className={`font-serif-editorial text-2xl font-bold transition-colors sm:text-[1.75rem] ${
                              isActive ? 'text-[#F8F5F1]' : 'text-[#CFC8C2]'
                            }`}
                          >
                            {discipline.title}
                          </h4>
                          <p className="mt-0.5 font-mono-tech text-[10px] tracking-[0.14em] text-[#E5B869] uppercase">
                            {discipline.tag}
                          </p>
                        </div>
                      </div>

                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                          isActive
                            ? 'rotate-45 border-[#A3E635] bg-[#A3E635] text-[#120E0C]'
                            : 'border-[#F5EFE9]/20 text-[#C7BEB8]'
                        }`}
                      >
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </button>

                    {isActive && (
                      <div className="px-5 pb-6 sm:pl-14">
                        <p className="text-sm leading-relaxed text-[#D8D1CB]">
                          {discipline.summary}
                        </p>

                        <ul className="mt-4 space-y-2">
                          {discipline.deliverables.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2.5 text-xs leading-relaxed text-[#ECE6E1]"
                            >
                              <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#A3E635]" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>

                        <div className="mt-5">
                          <button
                            type="button"
                            onClick={() =>
                              onSelectServiceInquiry(discipline.bookingFormat)
                            }
                            className="inline-flex cursor-pointer items-center gap-2 border-b border-[#A3E635] pb-1 text-xs font-bold tracking-[0.14em] text-[#A3E635] uppercase transition-colors hover:border-[#E5B869] hover:text-[#E5B869]"
                          >
                            <span>Ask About This Service</span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* PART C: Compact Kinetic Client & Executive Endorsements Strip */}
        <div className="mt-16 border-t border-[#F5EFE9]/12 pt-14">
          <motion.div
            variants={sectionHeaderContainer}
            initial="hidden"
            whileInView="visible"
            viewport={EDITORIAL_VIEWPORT}
            className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between"
          >
            <div>
              <motion.p
                variants={sectionHeaderItem}
                className="font-mono-tech text-[10px] tracking-[0.2em] text-[#A3E635] uppercase"
              >
                Kind Words
              </motion.p>
              <motion.h3
                variants={sectionHeaderItem}
                className="font-display-syne mt-1 text-2xl font-extrabold uppercase tracking-tight text-[#F8F5F1] sm:text-3xl"
              >
                What Past Clients Say.
              </motion.h3>
            </div>
            <motion.p
              variants={sectionHeaderSideItem}
              className="font-mono-tech text-[10px] tracking-[0.14em] text-[#A89F98] uppercase"
            >
              Lagos · Abuja · London
            </motion.p>
          </motion.div>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
            {CLIENT_VOICES.map((voice) => (
              <article
                key={voice.id}
                onMouseMove={handleCardSpotlight}
                className="portfolio-spotlight-card flex flex-col justify-between overflow-hidden rounded-[2px] border border-[#F5EFE9]/12 bg-[#191512] p-6 transition-colors duration-200 hover:border-[#E5B869]/50"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-hero-sculpture text-3xl leading-none text-[#E5B869]">
                      “
                    </span>
                    <span className="font-mono-tech text-[10px] tracking-[0.12em] text-[#A3E635] uppercase">
                      {voice.eventTag}
                    </span>
                  </div>

                  <blockquote className="mt-3 font-serif-editorial text-xl leading-relaxed text-[#F8F5F1]">
                    {voice.quote}
                  </blockquote>
                </div>

                <div className="mt-6 border-t border-[#F5EFE9]/10 pt-4">
                  <p className="text-sm font-semibold text-[#F8F5F1]">
                    {voice.author}
                  </p>
                  <p className="mt-0.5 text-xs text-[#B3AAA2]">
                    {voice.role} · {voice.location}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
