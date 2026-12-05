import { motion } from "motion/react";
import { itemVariants } from "../animations/motionVariants";
import Section from "../Section";
import SectionHeading from "../SectionHeading";

const paragraphs = [
  <>
    Hi, I&apos;m Monwar — a Software Developer with a strong interest in
    building <span className="text-white">sleek, performant web and mobile
    applications</span>.
  </>,
  <>
    I recently completed my BSc in Computer Science with Software Development
    (with a Year in Industry) at the University of Liverpool. During my studies
    and <span className="text-white">2 years of industrial experience</span>, I
    worked on a range of real-world projects using modern tech like React,
    React Native, .NET, and Next.js.
  </>,
  <>
    I&apos;m passionate about crafting smooth user experiences, learning new
    frameworks, and writing clean, maintainable code. Whether it&apos;s
    building dashboards, mobile apps, or full-stack platforms, I enjoy solving
    problems through code and bringing ideas to life. Let&apos;s build
    something great.
  </>,
];

export default function About() {
  return (
    <Section>
      <SectionHeading index="01" title="About Me" />

      <div className="max-w-3xl space-y-6 text-gray-400 text-lg md:text-xl leading-relaxed">
        {paragraphs.map((p, i) => (
          <motion.p key={i} variants={itemVariants}>
            {p}
          </motion.p>
        ))}
      </div>
    </Section>
  );
}
