"use client";

import { motion } from "motion/react";
import Reveal from "@/components/ui/Reveal";
import { springSoft } from "@/lib/motion";

interface Props {
  labels: string[];
  index: number;
  onSelect: (i: number) => void;
}

export default function CarouselDots({ labels, index, onSelect }: Props) {
  return (
    <Reveal className="flex justify-center items-center gap-2 mt-8">
      {labels.map((label, i) => (
        <motion.button
          key={label}
          onClick={() => onSelect(i)}
          aria-label={`Show ${label}`}
          aria-current={i === index ? "true" : undefined}
          className="relative h-2 rounded-full cursor-pointer p-0"
          animate={{ width: i === index ? 28 : 8 }}
          transition={springSoft}
        >
          <span className="absolute inset-0 rounded-full bg-white/15" />
          {i === index && (
            <motion.span
              layoutId="project-dot"
              className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-400 to-purple-500"
              transition={springSoft}
            />
          )}
        </motion.button>
      ))}
    </Reveal>
  );
}
