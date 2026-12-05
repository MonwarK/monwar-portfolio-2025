"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { containerVariants } from "@/lib/motion";

/** Hero wrapper: staggers content in on load, drifts and fades out on scroll. */
export default function HeroParallax({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.92]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section
      id="home"
      ref={ref}
      className="min-h-dvh flex items-center justify-center relative z-10"
    >
      <motion.div
        className="text-center max-w-4xl mx-auto px-6"
        style={{ y, scale, opacity }}
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {children}
      </motion.div>
    </section>
  );
}
