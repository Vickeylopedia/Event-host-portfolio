import type { Variants } from 'framer-motion';

export const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

export const EDITORIAL_VIEWPORT = {
  once: true,
  amount: 0.22,
} as const;

export const sectionHeaderContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.04,
    },
  },
};

export const sectionHeaderItem: Variants = {
  hidden: {
    opacity: 0,
    y: 22,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.72,
      ease: EDITORIAL_EASE,
    },
  },
};

export const sectionHeaderSideItem: Variants = {
  hidden: {
    opacity: 0,
    x: 18,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.68,
      ease: EDITORIAL_EASE,
    },
  },
};

export const posterHeadlineReveal: Variants = {
  hidden: {
    opacity: 0,
    y: '100%',
  },
  visible: {
    opacity: 1,
    y: '0%',
    transition: {
      duration: 0.85,
      ease: EDITORIAL_EASE,
    },
  },
};
