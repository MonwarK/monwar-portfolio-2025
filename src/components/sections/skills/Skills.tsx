import Reveal from "@/components/ui/Reveal";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import { skills } from "@/data/skills";
import SkillPill from "./SkillPill";

export default function Skills() {
  return (
    <Section id="skills">
      <SectionHeading index="02" title="Skills" />

      <div className="divide-y divide-white/5">
        {skills.map((category) => (
          <Reveal
            key={category.name}
            className="grid md:grid-cols-3 gap-4 md:gap-8 py-6 md:py-7 first:pt-0"
          >
            <h3 className="text-2xl md:text-3xl font-bold uppercase tracking-tight text-gray-500">
              {category.name}
            </h3>

            <Reveal
              as="ul"
              variant="list"
              className="md:col-span-2 flex flex-wrap gap-3"
            >
              {category.skills.map((skill) => (
                <SkillPill key={skill.name} skill={skill} />
              ))}
            </Reveal>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
