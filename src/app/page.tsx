"use client";

import Navbar, { SectionRefs } from "@/components/navigation/Navbar";
import Particles from "@/components/Particles";
import About from "@/components/sections/About";
import Contact from "@/components/sections/Contact";
import Introduction from "@/components/sections/Introduction";
import Projects from "@/components/sections/Projects";
import Skills from "@/components/sections/Skills";
import { useSectionScroll } from "@/hooks/useSectionScroll";
import { MotionConfig } from "motion/react";
import { useEffect, useRef, useState } from "react";

export default function Home() {
  const refs: SectionRefs = {
    home: useRef<HTMLDivElement>(null),
    about: useRef<HTMLDivElement>(null),
    skills: useRef<HTMLDivElement>(null),
    projects: useRef<HTMLDivElement>(null),
    contact: useRef<HTMLDivElement>(null),
  };

  const sectionKeys = Object.keys(refs) as (keyof SectionRefs)[];
  const { scrollToIndex } = useSectionScroll(Object.values(refs));

  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    // A section is "active" when it crosses the middle band of the viewport.
    // This works regardless of how tall the section is.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("data-section");
            if (id) setActiveSection(id);
          }
        }
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 }
    );

    const nodes = Object.entries(refs)
      .map(([key, ref]) => {
        ref.current?.setAttribute("data-section", key);
        return ref.current;
      })
      .filter((node): node is HTMLDivElement => !!node);

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <Particles />
      <Navbar
        refs={refs}
        activeSection={activeSection}
        onNavigate={(key) => scrollToIndex(sectionKeys.indexOf(key))}
      />

      <main>
        <div ref={refs.home}>
          <Introduction
            scrollToAbout={() => scrollToIndex(sectionKeys.indexOf("about"))}
          />
        </div>
        <div ref={refs.about}>
          <About />
        </div>
        <div ref={refs.skills}>
          <Skills />
        </div>
        <div ref={refs.projects}>
          <Projects />
        </div>
        <div ref={refs.contact}>
          <Contact />
        </div>
      </main>
    </MotionConfig>
  );
}
