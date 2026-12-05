"use client";

import { motion } from "motion/react";
import {
  heroNameVariants,
  itemVariants,
  listVariants,
  popVariants,
} from "@/lib/motion";

const variants = {
  item: itemVariants,
  list: listVariants,
  pop: popVariants,
  heroName: heroNameVariants,
};

const tags = {
  div: motion.div,
  p: motion.p,
  h1: motion.h1,
  h2: motion.h2,
  ul: motion.ul,
  li: motion.li,
};

interface Props {
  as?: keyof typeof tags;
  variant?: keyof typeof variants;
  className?: string;
  children: React.ReactNode;
}

/**
 * Small client wrapper so server components can opt into scroll-reveal
 * animations. Inherits "hidden"/"visible" from the nearest animated parent.
 */
export default function Reveal({
  as = "div",
  variant = "item",
  className,
  children,
}: Props) {
  const Tag = tags[as] as typeof motion.div;
  return (
    <Tag className={className} variants={variants[variant]}>
      {children}
    </Tag>
  );
}
