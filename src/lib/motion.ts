import type { Transition, Variants } from "motion/react";

// Smooth "expo out" curve — fast start, long gentle settle.
export const easeOut = [0.16, 1, 0.3, 1] as const;

export const springSoft: Transition = {
  type: "spring",
  stiffness: 260,
  damping: 24,
  mass: 0.8,
};

export const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.09,
      delayChildren: 0.1,
    },
  },
};

export const itemVariants: Variants = {
  hidden: { opacity: 0, y: 28, filter: "blur(8px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.9, ease: easeOut },
  },
};

// Used for small repeated elements (skill pills, tags).
export const listVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.04, delayChildren: 0.15 } },
};

export const popVariants: Variants = {
  hidden: { opacity: 0, scale: 0.85, y: 10 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.6, ease: easeOut },
  },
};

export const heroNameVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 40,
    letterSpacing: "0.15em",
    filter: "blur(14px)",
  },
  visible: {
    opacity: 1,
    y: 0,
    letterSpacing: "-0.025em",
    filter: "blur(0px)",
    transition: { duration: 1.4, ease: easeOut },
  },
};
