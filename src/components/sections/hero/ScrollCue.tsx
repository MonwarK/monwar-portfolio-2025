"use client";

import { motion } from "motion/react";
import { ChevronDown } from "lucide-react";
import { useSectionNav } from "@/components/layout/SectionNavProvider";
import { itemVariants } from "@/lib/motion";

export default function ScrollCue() {
  const { scrollToSection } = useSectionNav();

  return (
    <motion.button
      onClick={() => scrollToSection("about")}
      aria-label="Scroll to about section"
      className="cursor-pointer text-gray-500 hover:text-gray-300 transition-colors"
      variants={itemVariants}
    >
      <motion.span
        className="block"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <ChevronDown className="w-7 h-7 mx-auto" />
      </motion.span>
    </motion.button>
  );
}
