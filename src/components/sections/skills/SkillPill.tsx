"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { popVariants, springSoft } from "@/lib/motion";
import type { Skill } from "@/types/Skill";

export default function SkillPill({ skill }: { skill: Skill }) {
  return (
    <motion.li
      className="flex items-center gap-2.5 bg-blur backdrop-blur-sm rounded-full py-2 pl-3 pr-5 text-gray-200 hover:border-white/20 transition-colors"
      variants={popVariants}
      whileHover={{ y: -3, scale: 1.05 }}
      transition={springSoft}
    >
      {/* Remote SVG icons: skip the optimiser, it doesn't resize SVGs anyway */}
      <Image src={skill.icon} alt="" width={20} height={20} unoptimized />
      <span className="text-sm font-medium">{skill.name}</span>
    </motion.li>
  );
}
