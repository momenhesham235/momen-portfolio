/**
 * Reusable animation variants for Motion library.
 * Defined outside components to prevent recreation on every render.
 */

import { ANIMATION_STAGGER_DELAY } from "./constants";

export const fadeInUp = {
  hidden: { opacity: 0, y: 40, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 120,
      damping: 18,
    },
  },
  exit: {
    opacity: 0,
    y: -30,
    scale: 0.95,
    transition: { duration: 0.2 },
  },
};

export const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: ANIMATION_STAGGER_DELAY,
    },
  },
};
