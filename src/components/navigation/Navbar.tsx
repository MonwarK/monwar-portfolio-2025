"use client";

import { useState } from "react";
import { motion, useMotionValueEvent, useScroll } from "motion/react";
import classNames from "classnames";
import { useSectionNav } from "@/components/layout/SectionNavProvider";
import { easeOut, springSoft } from "@/lib/motion";
import type { SectionId } from "@/lib/sections";
import DesktopNav from "./DesktopNav";
import MenuToggle from "./MenuToggle";
import MobileNav from "./MobileNav";
import ScrollProgress from "./ScrollProgress";

export default function Navbar() {
  const { activeSection, scrollToSection } = useSectionNav();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 24));

  const navigate = (id: SectionId) => {
    scrollToSection(id);
    setIsOpen(false);
  };

  return (
    <>
      <ScrollProgress />

      <motion.header
        className="fixed inset-x-0 top-0 z-50 flex justify-center px-4"
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, ease: easeOut, delay: 0.2 }}
      >
        <motion.nav
          className={classNames(
            "w-full max-w-6xl rounded-2xl backdrop-blur-md transition-colors duration-500",
            scrolled || isOpen
              ? "bg-blur"
              : "bg-transparent border border-transparent"
          )}
          animate={{ marginTop: scrolled ? 12 : 20 }}
          transition={springSoft}
        >
          <div className="flex justify-between items-center py-3 px-6">
            <button
              onClick={() => navigate("home")}
              className="uppercase font-semibold tracking-[0.2em] text-gray-200 text-sm cursor-pointer"
            >
              Monwar
            </button>

            <DesktopNav active={activeSection} onNavigate={navigate} />
            <MenuToggle isOpen={isOpen} onToggle={() => setIsOpen((o) => !o)} />
          </div>

          <MobileNav
            isOpen={isOpen}
            active={activeSection}
            onNavigate={navigate}
          />
        </motion.nav>
      </motion.header>
    </>
  );
}
