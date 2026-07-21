import type { Variants } from "framer-motion";

/**
 * Shared Framer Motion variants.
 * Sections import these instead of redefining motion configs, keeping
 * scroll animations consistent across the site.
 */

/** Cubic-bezier ease used across all reveals for a consistent feel. */
export const easeOut = [0.22, 1, 0.36, 1] as const;
/** A slightly softer ease for cinematic entrances. */
export const easeLux = [0.16, 1, 0.3, 1] as const;

/** Fade up into place. The default reveal. */
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: easeOut },
  },
};

/** Simple fade for elements that should not move. */
export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.7, ease: easeOut } },
};

/** Cinematic blur-up — fade + blur to sharp. Used for hero & headings. */
export const blurIn: Variants = {
  hidden: { opacity: 0, y: 20, filter: "blur(12px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.9, ease: easeLux },
  },
};

/** Slide in from the left — used for editorial side panels. */
export const slideInLeft: Variants = {
  hidden: { opacity: 0, x: -40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.8, ease: easeOut },
  },
};

/** Slide in from the right — used for editorial side panels. */
export const slideInRight: Variants = {
  hidden: { opacity: 0, x: 40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.8, ease: easeOut },
  },
};

/** Scale up slightly while fading in. Good for cards and media. */
export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.8, ease: easeOut },
  },
};

/**
 * Container that staggers its children's reveal.
 * Pair with a child variant (e.g. fadeUp) on each item.
 */
export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.05 },
  },
};

/** A faster, tighter stagger for menu items and dense grids. */
export const staggerFast: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.06, delayChildren: 0.04 },
  },
};

/** Hero entrance: slower, more cinematic stagger. */
export const staggerHero: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.14, delayChildren: 0.1 },
  },
};

/** Viewport config for whileInView, once-only reveals. */
export const viewportOnce = { once: true, amount: 0.2 } as const;
