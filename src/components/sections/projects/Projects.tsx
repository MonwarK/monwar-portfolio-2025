import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import { projects } from "@/data/projects";
import ProjectCarousel from "./ProjectCarousel";

export default function Projects() {
  return (
    <Section id="projects">
      <ProjectCarousel
        projects={projects}
        heading={<SectionHeading index="03" title="Projects" />}
      />
    </Section>
  );
}
