"use client";

import { useState } from "react";
import { AnimatePresence, motion, PanInfo, Variants } from "motion/react";
import Reveal from "@/components/ui/Reveal";
import { easeOut } from "@/lib/motion";
import type { Project } from "@/types/Project";
import CarouselControls from "./CarouselControls";
import CarouselDots from "./CarouselDots";
import ProjectCard from "./ProjectCard";

const SWIPE_THRESHOLD = 80;

const slideVariants: Variants = {
  enter: (dir: number) => ({ opacity: 0, x: dir * 80, filter: "blur(8px)" }),
  center: {
    opacity: 1,
    x: 0,
    filter: "blur(0px)",
    transition: { duration: 0.7, ease: easeOut },
  },
  exit: (dir: number) => ({
    opacity: 0,
    x: dir * -80,
    filter: "blur(8px)",
    transition: { duration: 0.35, ease: [0.4, 0, 1, 1] },
  }),
};

interface Props {
  projects: Project[];
  heading: React.ReactNode;
}

export default function ProjectCarousel({ projects, heading }: Props) {
  const [[index, direction], setState] = useState<[number, number]>([0, 0]);
  const count = projects.length;

  const paginate = (dir: number) =>
    setState(([i]) => [(i + dir + count) % count, dir]);

  const goTo = (i: number) => setState(([cur]) => [i, i > cur ? 1 : -1]);

  const onDragEnd = (_: unknown, info: PanInfo) => {
    const swipe = info.offset.x + info.velocity.x * 0.2;
    if (swipe < -SWIPE_THRESHOLD) paginate(1);
    else if (swipe > SWIPE_THRESHOLD) paginate(-1);
  };

  return (
    <>
      <div className="flex items-end justify-between gap-6">
        {heading}
        <CarouselControls
          index={index}
          count={count}
          onPrev={() => paginate(-1)}
          onNext={() => paginate(1)}
        />
      </div>

      <Reveal className="relative">
        <AnimatePresence mode="wait" custom={direction} initial={false}>
          <motion.div
            key={index}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.15}
            onDragEnd={onDragEnd}
            className="cursor-grab active:cursor-grabbing"
          >
            <ProjectCard project={projects[index]} />
          </motion.div>
        </AnimatePresence>
      </Reveal>

      <CarouselDots
        labels={projects.map((p) => p.title)}
        index={index}
        onSelect={goTo}
      />
    </>
  );
}
