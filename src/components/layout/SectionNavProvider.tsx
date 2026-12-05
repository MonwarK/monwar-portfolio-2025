"use client";

import { createContext, useCallback, useContext, useMemo } from "react";
import { useActiveSection } from "@/hooks/useActiveSection";
import { useSectionScroll } from "@/hooks/useSectionScroll";
import { SECTION_IDS, SectionId } from "@/lib/sections";

interface SectionNav {
  activeSection: SectionId;
  scrollToSection: (id: SectionId) => void;
}

const SectionNavContext = createContext<SectionNav | null>(null);

export function SectionNavProvider({ children }: { children: React.ReactNode }) {
  const activeSection = useActiveSection(SECTION_IDS);
  const { scrollToIndex } = useSectionScroll(SECTION_IDS);

  const scrollToSection = useCallback(
    (id: SectionId) => scrollToIndex(SECTION_IDS.indexOf(id)),
    [scrollToIndex]
  );

  const value = useMemo(
    () => ({ activeSection, scrollToSection }),
    [activeSection, scrollToSection]
  );

  return (
    <SectionNavContext.Provider value={value}>
      {children}
    </SectionNavContext.Provider>
  );
}

export function useSectionNav() {
  const ctx = useContext(SectionNavContext);
  if (!ctx) {
    throw new Error("useSectionNav must be used inside <SectionNavProvider>");
  }
  return ctx;
}
