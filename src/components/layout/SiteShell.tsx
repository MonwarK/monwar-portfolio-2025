"use client";

import { MotionConfig } from "motion/react";
import Particles from "@/components/background/Particles";
import Navbar from "@/components/navigation/Navbar";
import { SectionNavProvider } from "./SectionNavProvider";

/**
 * Client-side chrome around the (server-rendered) page sections:
 * background, navigation and section-to-section scrolling.
 */
export default function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <SectionNavProvider>
        <Particles />
        <Navbar />
        <main>{children}</main>
      </SectionNavProvider>
    </MotionConfig>
  );
}
