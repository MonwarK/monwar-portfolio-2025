"use client";

import { motion } from "motion/react";
import { Terminal } from "lucide-react";
import { springSoft } from "@/lib/motion";

export default function HeroAvatar() {
  return (
    <motion.div
      className="relative w-32 h-32 mx-auto mb-10"
      variants={{
        hidden: { opacity: 0, scale: 0.6 },
        visible: {
          opacity: 1,
          scale: 1,
          transition: { ...springSoft, stiffness: 180, delay: 0.1 },
        },
      }}
      whileHover={{ scale: 1.06 }}
    >
      <motion.div
        className="absolute inset-0 rounded-full"
        style={{
          background: "conic-gradient(from 0deg, #22d3ee, #a855f7, #22d3ee)",
        }}
        animate={{ rotate: 360 }}
        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
      />
      <div className="absolute -inset-4 rounded-full bg-cyan-400/20 blur-2xl" />
      <div className="absolute inset-1 rounded-full bg-gray-950 flex items-center justify-center">
        <Terminal className="w-14 h-14 text-cyan-400" />
      </div>
    </motion.div>
  );
}
