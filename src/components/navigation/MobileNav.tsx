"use client";

import { AnimatePresence, motion, Variants } from "motion/react";
import classNames from "classnames";
import { easeOut } from "@/lib/motion";
import { SECTIONS, SectionId } from "@/lib/sections";

interface Props {
  isOpen: boolean;
  active: SectionId;
  onNavigate: (id: SectionId) => void;
}

const listVariants: Variants = {
  hidden: { transition: { staggerChildren: 0.03, staggerDirection: -1 } },
  visible: { transition: { staggerChildren: 0.05, delayChildren: 0.05 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, x: -16 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.4, ease: easeOut } },
};

export default function MobileNav({ isOpen, active, onNavigate }: Props) {
  return (
    <AnimatePresence initial={false}>
      {isOpen && (
        <motion.div
          key="mobile-menu"
          className="lg:hidden overflow-hidden"
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.45, ease: easeOut }}
        >
          <motion.ul
            className="px-3 pb-4 pt-2"
            variants={listVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
          >
            {SECTIONS.map(({ id, label }) => {
              const isActive = active === id;
              return (
                <motion.li key={id} variants={itemVariants}>
                  <button
                    onClick={() => onNavigate(id)}
                    aria-current={isActive ? "true" : undefined}
                    className={classNames(
                      "w-full flex items-center justify-between rounded-xl px-4 py-3.5 text-left font-medium tracking-wide cursor-pointer transition-colors",
                      isActive
                        ? "text-white bg-white/5"
                        : "text-gray-500 hover:text-gray-200 hover:bg-white/[0.03]"
                    )}
                  >
                    {label}
                    {isActive && (
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                    )}
                  </button>
                </motion.li>
              );
            })}
          </motion.ul>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
