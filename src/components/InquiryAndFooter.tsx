import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  MessageCircle,
  X,
} from 'lucide-react';
import { MagneticButton } from './MagneticButton';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import {
  EDITORIAL_EASE,
  EDITORIAL_VIEWPORT,
  posterHeadlineReveal,
  sectionHeaderContainer,
  sectionHeaderItem,
} from '../lib/editorialMotion';
import heroSanyanBackdrop from '../assets/images/hero_sanyan_brown_backdrop_1795775858809.jpg';

export interface BookingPrefill {
  eventType?: string;
  location?: string;
}

interface InquiryAndFooterProps {
  isDrawerOpen: boolean;
  onCloseDrawer: () => void;
  onOpenDrawer: () => void;
  prefill: BookingPrefill;
}

const SOCIAL_LINKS = [
  { label: 'Instagram', href: 'https://instagram.com' },
  { label: 'YouTube', href: 'https://youtube.com' },
  { label: 'LinkedIn', href: 'https://linkedin.com' },
];

export const InquiryAndFooter: React.FC<InquiryAndFooterProps> = ({
  isDrawerOpen,
  onCloseDrawer,
  onOpenDrawer,
  prefill,
}) => {
  const [message, setMessage] = useState<string>('');
  const [validationError, setValidationError] = useState<string | null>(null);
  const [messageReady, setMessageReady] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);

  const footerReveal = useRevealOnScroll<HTMLDivElement>(0.12);

  useEffect(() => {
    if (!prefill.eventType && !prefill.location) return;
    const placePart = prefill.location ? ` in ${prefill.location}` : '';
    setMessage(
      `Hi SHOBOWALE, I’d love to check if you’re available to host my upcoming event${placePart}.`
    );
    setMessageReady(false);
  }, [prefill]);

  useEffect(() => {
    if (!isDrawerOpen) return;
    setValidationError(null);
    setCopied(false);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCloseDrawer();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isDrawerOpen, onCloseDrawer]);

  const outgoingMessage = useMemo(() => {
    const trimmed = message.trim();
    return (
      trimmed ||
      'Hi SHOBOWALE, I’d love to check if you are available to host my upcoming event.'
    );
  }, [message]);

  const whatsappHref = useMemo(
    () =>
      `https://wa.me/2348029281153?text=${encodeURIComponent(outgoingMessage)}`,
    [outgoingMessage]
  );

  const emailHref = useMemo(() => {
    const subject = 'Booking Inquiry — SHOBOWALE Oluwakemi';
    return `mailto:oluwapelumioluwakemi18@gmail.com?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(outgoingMessage)}`;
  }, [outgoingMessage]);

  const handleInlineSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (message.trim()) {
      setMessageReady(true);
    }
    onOpenDrawer();
  };

  const handlePrepareMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) {
      setValidationError('Please write a short message about your event.');
      return;
    }
    setValidationError(null);
    setMessageReady(true);
  };

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(outgoingMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      <footer
        id="inquiry"
        className="relative overflow-hidden border-t border-[#E5B869]/25 bg-[#110D0B] text-[#F8F5F1]"
      >
        {/* Subtle Sanyan Native Fabric Atmospheric Layer */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0"
        >
          <img
            src={heroSanyanBackdrop}
            alt=""
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover opacity-[0.2]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#110D0B]/90 via-[#110D0B]/84 to-[#0D0A08]/96" />
        </div>

        <div
          ref={footerReveal.ref}
          className="relative z-10 mx-auto max-w-[1380px] px-4 pt-18 pb-12 sm:px-8 sm:pt-24 lg:px-12"
        >
          {/* High-Impact Architectural Photo Banner + Simple Message Booking Box */}
          <div
            className={`relative overflow-hidden rounded-[3px] border border-[#E5B869]/40 bg-[#17120F] shadow-[0_28px_72px_rgba(0,0,0,0.68)] transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              footerReveal.isVisible
                ? 'translate-y-0 opacity-100'
                : 'translate-y-8 opacity-0'
            }`}
          >
            {/* Full-Bleed Atmospheric Event Photography Banner Backdrop */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-0"
            >
              <img
                src="/portfolio-images/brand-showcase-banner.jpg"
                alt=""
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-[50%_26%] opacity-[0.28] contrast-[1.06]"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#14100D]/94 via-[#14100D]/84 to-[#14100D]/72" />
            </div>

            <div className="relative z-10 p-6 sm:p-9 lg:p-11">
              <motion.div
                variants={sectionHeaderContainer}
                initial="hidden"
                whileInView="visible"
                viewport={EDITORIAL_VIEWPORT}
                className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between"
              >
                <div className="max-w-2xl">
                  <motion.p
                    variants={sectionHeaderItem}
                    className="font-mono-tech inline-flex items-center gap-2.5 text-[10px] tracking-[0.22em] text-[#A3E635] uppercase"
                  >
                    <span
                      aria-hidden="true"
                      className="inline-block h-2 w-2 bg-[#A3E635]"
                    />
                    <span>04 · Book Your Date</span>
                  </motion.p>
                  <motion.h2
                    variants={sectionHeaderItem}
                    className="font-display-syne mt-2 text-2xl font-extrabold leading-[1.06] tracking-tight text-[#F8F5F1] uppercase sm:text-4xl"
                  >
                    Let’s Make Your Day{' '}
                    <span className="font-serif-editorial font-semibold italic normal-case text-[#E5B869]">
                      Truly
                    </span>{' '}
                    Unforgettable.
                  </motion.h2>
                </div>

                {/* Spinning Electric-Lime Graphic Seal */}
                <motion.button
                  initial={{ opacity: 0, scale: 0.84, rotate: -24 }}
                  whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                  viewport={EDITORIAL_VIEWPORT}
                  transition={{
                    duration: 0.72,
                    delay: 0.16,
                    ease: EDITORIAL_EASE,
                  }}
                  type="button"
                  onClick={onOpenDrawer}
                  aria-label="Open booking drawer"
                  className="group relative hidden h-20 w-20 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#A3E635]/60 bg-[#14100D]/85 text-[#A3E635] transition-colors hover:bg-[#A3E635] hover:text-[#120E0C] lg:flex"
                >
                  <span className="animate-spin-slow font-mono-tech absolute inset-1 rounded-full border border-dashed border-current opacity-60" />
                  <ArrowUpRight className="h-7 w-7 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </motion.button>
              </motion.div>

              {/* Simple Message-Only Booking Form */}
              <form
                onSubmit={handleInlineSubmit}
                className="mt-8 flex flex-col gap-4 border-t border-[#F5EFE9]/15 pt-7 lg:flex-row lg:items-end"
              >
                <div className="flex-1">
                  <label
                    htmlFor="footer-booking-message"
                    className="mb-2 block text-xs font-medium text-[#E0D8D1]"
                  >
                    Your Message
                  </label>
                  <textarea
                    id="footer-booking-message"
                    rows={2}
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      setMessageReady(false);
                    }}
                    placeholder="Write a quick message with your date, city, or anything you’d like to plan..."
                    className="w-full resize-none rounded-[2px] border border-[#F5EFE9]/20 bg-[#110D0B]/92 px-4 py-3 text-sm text-[#F8F5F1] placeholder:text-[#8F857E] focus:border-[#A3E635] focus:outline-none"
                  />
                </div>

                <div className="shrink-0">
                  <MagneticButton
                    type="submit"
                    strength={0.18}
                    className="inline-flex w-full cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-[2px] bg-[#A3E635] px-7 py-3.5 text-xs font-extrabold tracking-[0.14em] text-[#120E0C] uppercase transition-colors hover:bg-[#E5B869] lg:w-auto"
                  >
                    <span>Send Message</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </MagneticButton>
                </div>
              </form>
            </div>
          </div>

          {/* Oversized Edge-to-Edge Editorial Headline */}
          <div className="mt-14 overflow-hidden border-b border-[#F5EFE9]/12 pb-10 sm:mt-20 sm:pb-14">
            <motion.h2
              variants={posterHeadlineReveal}
              initial="hidden"
              whileInView="visible"
              viewport={EDITORIAL_VIEWPORT}
              className="w-full font-serif-editorial text-[clamp(3.1rem,10.5vw,9.2rem)] font-bold leading-[0.92] tracking-tight text-[#F8F5F1]"
            >
              Let’s Host <span className="italic text-[#E5B869]">Your Day</span>
            </motion.h2>
          </div>

          {/* Direct Booking Desks & Tactile Links */}
          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-12 md:items-end">
            <div className="flex items-start gap-4 sm:gap-5 md:col-span-7">
              <div className="h-14 w-14 shrink-0 overflow-hidden rounded-full shadow-[0_8px_24px_rgba(0,0,0,0.45)] sm:h-16 sm:w-16">
                <img
                  src="/portfolio-images/brand-logo.png"
                  alt="Oluwakemi Entertainment World logo"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="min-w-0 space-y-2">
                <p className="font-mono-tech text-[10px] tracking-[0.18em] text-[#E5B869] uppercase">
                  SHOBOWALE Oluwakemi · Oluwakemi Entertainment World
                </p>
                <a
                  href="mailto:oluwapelumioluwakemi18@gmail.com"
                  className="block break-all font-serif-editorial text-xl font-semibold text-[#F8F5F1] transition-colors hover:text-[#A3E635] sm:text-2xl lg:text-[1.75rem]"
                >
                  oluwapelumioluwakemi18@gmail.com
                </a>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#DFD8D2] tabular-nums sm:text-sm">
                  <a
                    href="https://wa.me/2348029281153"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-[#A3E635]"
                  >
                    08029281153{' '}
                    <span className="font-mono-tech text-[10px] tracking-[0.12em] text-[#A3E635] uppercase">
                      (WhatsApp)
                    </span>
                  </a>
                  <span aria-hidden="true" className="text-[#F5EFE9]/25">
                    ·
                  </span>
                  <a
                    href="tel:08069302527"
                    className="transition-colors hover:text-[#E5B869]"
                  >
                    08069302527
                  </a>
                </div>
                <p className="text-xs leading-relaxed text-[#BEB4AC] sm:text-sm">
                  4, Fajuyi Street, Off Bayo Block, Oju-Ore, Sango Otta, Ogun State
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 md:col-span-5 md:justify-end">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5 rounded-[2px] border border-[#F5EFE9]/16 bg-[#17120F] px-4 py-2.5 text-xs font-semibold tracking-[0.1em] text-[#F8F5F1] uppercase transition-colors hover:border-[#A3E635] hover:text-[#A3E635]"
                >
                  <span>{social.label}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#E5B869] transition-colors group-hover:text-[#A3E635]" />
                </a>
              ))}
              <MagneticButton
                type="button"
                strength={0.2}
                onClick={onOpenDrawer}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-[2px] border border-[#E5B869]/75 bg-[#E5B869]/15 px-4 py-2.5 text-xs font-semibold tracking-[0.1em] text-[#E5B869] uppercase transition-colors hover:bg-[#E5B869] hover:text-[#120E0C]"
              >
                <span>Chat on WhatsApp</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </MagneticButton>
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-2 border-t border-[#F5EFE9]/10 pt-6 text-xs text-[#9C928B] sm:flex-row sm:items-center sm:justify-between">
            <p>
              © {new Date().getFullYear()} SHOBOWALE Oluwakemi · Oluwakemi
              Entertainment World. All rights reserved.
            </p>
            <p>Oju-Ore, Sango Otta, Ogun State · Available Nationwide</p>
          </div>
        </div>

        {/* Woven Sanyan Bottom Hairline Border */}
        <div aria-hidden="true" className="sanyan-weave-strip h-2.5 w-full" />
      </footer>

      {/* Simple Slide-Over Message Drawer (WhatsApp & Email Handoff) */}
      {isDrawerOpen && (
        <div
          onClick={onCloseDrawer}
          role="dialog"
          aria-modal="true"
          aria-labelledby="booking-drawer-heading"
          className="fixed inset-0 z-[80] flex justify-end bg-[#0B0806]/82 backdrop-blur-sm"
        >
          <aside
            onClick={(e) => e.stopPropagation()}
            className="flex h-full w-full max-w-lg flex-col border-l border-[#E5B869]/35 bg-[#15110E] text-[#F8F5F1] shadow-[-24px_0_70px_rgba(0,0,0,0.85)]"
          >
            <div className="flex items-center justify-between gap-4 border-b border-[#F5EFE9]/12 px-6 py-5">
              <div className="flex items-center gap-3.5">
                <div className="h-11 w-11 shrink-0 overflow-hidden rounded-full shadow-md">
                  <img
                    src="/portfolio-images/brand-logo.png"
                    alt="Oluwakemi Entertainment World logo"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div>
                  <p className="font-mono-tech text-[10px] tracking-[0.18em] text-[#A3E635] uppercase">
                    Oluwakemi Entertainment · Quick Booking
                  </p>
                  <h3
                    id="booking-drawer-heading"
                    className="mt-0.5 font-serif-editorial text-2xl font-bold text-[#F8F5F1]"
                  >
                    Send a Message
                  </h3>
                </div>
              </div>
              <button
                type="button"
                onClick={onCloseDrawer}
                aria-label="Close booking inquiry drawer"
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-[2px] border border-[#F5EFE9]/18 bg-[#201915] text-[#F8F5F1] transition-colors hover:border-[#A3E635] hover:text-[#A3E635]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-6">
              <form onSubmit={handlePrepareMessage} className="space-y-4">
                <div>
                  <label
                    htmlFor="drawer-message"
                    className="mb-2 block text-xs font-medium text-[#D6CEC7]"
                  >
                    Your Message
                  </label>
                  <textarea
                    id="drawer-message"
                    rows={6}
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      setMessageReady(false);
                      setValidationError(null);
                    }}
                    placeholder="Hi SHOBOWALE, I’d love to book you for my upcoming event..."
                    className="w-full rounded-[2px] border border-[#F5EFE9]/16 bg-[#1E1814] px-4 py-3 text-sm leading-relaxed text-[#F8F5F1] placeholder:text-[#867C75] focus:border-[#A3E635] focus:outline-none"
                  />
                </div>

                {validationError && (
                  <p
                    role="alert"
                    className="rounded-[2px] border border-amber-400/40 bg-amber-500/10 px-4 py-2.5 text-xs text-amber-200"
                  >
                    {validationError}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full cursor-pointer rounded-[2px] bg-[#A3E635] px-6 py-3.5 text-xs font-extrabold tracking-[0.14em] text-[#120E0C] uppercase transition-colors hover:bg-[#E5B869]"
                >
                  Ready to Send
                </button>
              </form>

              <div
                className={`mt-6 rounded-[2px] border p-5 transition-colors ${
                  messageReady
                    ? 'border-[#A3E635]/55 bg-[#1B1714]'
                    : 'border-[#F5EFE9]/12 bg-[#110D0B]'
                }`}
              >
                <div className="flex items-center justify-between">
                  <p className="font-mono-tech text-[10px] tracking-[0.16em] text-[#E5B869] uppercase">
                    {messageReady
                      ? 'Message Ready · Send Now'
                      : 'Send Directly Via'}
                  </p>
                  {messageReady && (
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-[#A3E635]">
                      <Check className="h-3.5 w-3.5" />
                      Ready
                    </span>
                  )}
                </div>

                <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-[2px] border border-[#A3E635]/55 bg-[#A3E635]/14 px-4 py-3 text-xs font-semibold text-[#F8F5F1] transition-colors hover:bg-[#A3E635] hover:text-[#120E0C]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Send on WhatsApp</span>
                  </a>

                  <a
                    href={emailHref}
                    className="inline-flex items-center justify-center gap-2 rounded-[2px] border border-[#E5B869]/55 bg-[#E5B869]/12 px-4 py-3 text-xs font-semibold text-[#F8F5F1] transition-colors hover:bg-[#E5B869] hover:text-[#120E0C]"
                  >
                    <Mail className="h-4 w-4" />
                    <span>Send an Email</span>
                  </a>
                </div>

                <button
                  type="button"
                  onClick={handleCopyMessage}
                  className="mt-2.5 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-[2px] border border-[#F5EFE9]/14 bg-[#1E1814] px-4 py-2.5 text-xs font-medium text-[#D6CEC7] transition-colors hover:border-[#A3E635]/50 hover:text-[#F8F5F1]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#A3E635]" />
                      <span className="text-[#A3E635]">Message Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-[#E5B869]" />
                      <span>Copy Message</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </aside>
        </div>
      )}
    </>
  );
};
