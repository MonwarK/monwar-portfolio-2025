"use client";

import { motion } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { springSoft } from "@/lib/motion";

interface Props {
  index: number;
  count: number;
  onPrev: () => void;
  onNext: () => void;
}

const pad = (n: number) => String(n).padStart(2, "0");

export default function CarouselControls({ index, count, onPrev, onNext }: Props) {
  return (
    <Reveal className="hidden sm:flex items-center gap-4 mb-10 md:mb-12">
      <span className="font-mono text-sm text-gray-500 tabular-nums">
        <span className="text-gray-200">{pad(index + 1)}</span> / {pad(count)}
      </span>
      <ArrowButton label="Previous project" onClick={onPrev}>
        <ChevronLeft className="w-5 h-5" />
      </ArrowButton>
      <ArrowButton label="Next project" onClick={onNext}>
        <ChevronRight className="w-5 h-5" />
      </ArrowButton>
    </Reveal>
  );
}

function ArrowButton({
  children,
  label,
  onClick,
}: {
  children: React.ReactNode;
  label: string;
  onClick: () => void;
}) {
  return (
    <motion.button
      onClick={onClick}
      aria-label={label}
      className="w-11 h-11 rounded-full flex items-center justify-center border border-white/10 bg-white/5 text-gray-300 hover:text-white hover:bg-white/10 hover:border-white/20 transition-colors cursor-pointer"
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.92 }}
      transition={springSoft}
    >
      {children}
    </motion.button>
  );
}
