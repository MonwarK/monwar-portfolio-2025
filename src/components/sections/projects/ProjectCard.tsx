"use client";

import { MouseEvent, useState } from "react";
import Image from "next/image";
import { motion, useMotionTemplate, useMotionValue } from "motion/react";
import MotionLink from "@/components/ui/MotionLink";
import type { Project } from "@/types/Project";

export default function ProjectCard({ project }: { project: Project }) {
  const [expanded, setExpanded] = useState(false);

  // Spotlight that follows the cursor across the card
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const spotlight = useMotionTemplate`radial-gradient(500px circle at ${mx}px ${my}px, rgba(34, 211, 238, 0.08), transparent 80%)`;

  const onMouseMove = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mx.set(e.clientX - rect.left);
    my.set(e.clientY - rect.top);
  };

  return (
    <article
      onMouseMove={onMouseMove}
      className="group relative grid lg:grid-cols-5 gap-6 lg:gap-10 rounded-2xl p-5 md:p-7 bg-white/[0.03] backdrop-blur-lg border border-white/10 hover:border-white/20 transition-colors duration-500"
    >
      <motion.div
        className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ background: spotlight }}
      />

      <div className="relative lg:col-span-3 aspect-video overflow-hidden rounded-xl border border-white/10 self-start">
        <Image
          src={project.thumbnail}
          alt={`${project.title} screenshot`}
          fill
          sizes="(min-width: 1024px) 640px, 100vw"
          draggable={false}
          className="object-cover object-top transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
        />
      </div>

      <div className="relative lg:col-span-2 flex flex-col gap-5">
        <div className="flex items-center gap-4">
          <div className="w-11 h-11 shrink-0 rounded-xl bg-gradient-to-br from-cyan-400 to-purple-500 flex items-center justify-center text-white shadow-lg shadow-cyan-500/10">
            {project.icon}
          </div>
          <h3 className="text-2xl font-bold text-white">{project.title}</h3>
        </div>

        <div>
          <p
            className={`text-gray-400 leading-relaxed text-[15px] ${
              expanded ? "" : "line-clamp-4 lg:line-clamp-5"
            }`}
          >
            {project.description}
          </p>
          <button
            onClick={() => setExpanded((v) => !v)}
            className="mt-2 text-sm font-medium text-cyan-400 hover:text-cyan-300 cursor-pointer"
          >
            {expanded ? "Show less" : "Read more"}
          </button>
        </div>

        <ul className="flex flex-wrap gap-2">
          {project.tech.map((tech) => (
            <li
              key={tech}
              className="px-3 py-1 rounded-full text-xs font-medium text-cyan-300 bg-cyan-400/10 border border-cyan-400/10"
            >
              {tech}
            </li>
          ))}
        </ul>

        {project.link && (
          <div className="flex flex-col sm:flex-row gap-3 mt-auto">
            {project.link.map((link) => (
              <MotionLink
                key={link.link}
                href={link.link}
                external
                lift={2}
                hoverScale={1}
                className="flex items-center justify-center rounded-xl px-5 py-3 text-sm font-semibold bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-colors"
              >
                {link.logo} {link.caption}
              </MotionLink>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}
