"use client";

import { motion } from "motion/react";
import classNames from "classnames";
import { containerVariants } from "@/lib/motion";
import type { SectionId } from "@/lib/sections";

interface Props {
  id: SectionId;
  children: React.ReactNode;
  className?: string;
}

/** Full-screen section that staggers its children in when scrolled into view. */
export default function Section({ id, children, className }: Props) {
  return (
    <motion.section
      id={id}
      className={classNames(
        "relative z-10 min-h-dvh flex items-center pt-28 pb-16",
        className
      )}
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
    >
      <div className="w-full max-w-6xl mx-auto px-6">{children}</div>
    </motion.section>
  );
}
