"use client";

import { motion } from "motion/react";
import classNames from "classnames";
import { springSoft } from "@/lib/motion";
import { SECTIONS, SectionId } from "@/lib/sections";

interface Props {
  active: SectionId;
  onNavigate: (id: SectionId) => void;
}

export default function DesktopNav({ active, onNavigate }: Props) {
  return (
    <ul className="hidden lg:flex items-center gap-1">
      {SECTIONS.map(({ id, label }) => {
        const isActive = active === id;
        return (
          <li key={id}>
            <button
              onClick={() => onNavigate(id)}
              aria-current={isActive ? "true" : undefined}
              className={classNames(
                "relative px-4 py-2 text-sm font-medium rounded-full cursor-pointer transition-colors duration-300",
                isActive ? "text-white" : "text-gray-500 hover:text-gray-200"
              )}
            >
              {isActive && (
                <motion.span
                  layoutId="nav-pill"
                  className="absolute inset-0 rounded-full bg-white/10 border border-white/10"
                  transition={springSoft}
                />
              )}
              <span className="relative">{label}</span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}
