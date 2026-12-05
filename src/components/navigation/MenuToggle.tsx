"use client";

import { AnimatePresence, motion } from "motion/react";
import { Menu, X } from "lucide-react";

interface Props {
  isOpen: boolean;
  onToggle: () => void;
}

export default function MenuToggle({ isOpen, onToggle }: Props) {
  return (
    <button
      className="lg:hidden p-2 -mr-2 cursor-pointer text-gray-300"
      onClick={onToggle}
      aria-label={isOpen ? "Close menu" : "Open menu"}
      aria-expanded={isOpen}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={isOpen ? "close" : "open"}
          className="block"
          initial={{ rotate: -90, opacity: 0, scale: 0.6 }}
          animate={{ rotate: 0, opacity: 1, scale: 1 }}
          exit={{ rotate: 90, opacity: 0, scale: 0.6 }}
          transition={{ duration: 0.2 }}
        >
          {isOpen ? <X /> : <Menu />}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}
