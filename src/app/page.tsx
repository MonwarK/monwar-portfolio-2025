import SiteShell from "@/components/layout/SiteShell";
import About from "@/components/sections/About";
import Contact from "@/components/sections/Contact";
import Introduction from "@/components/sections/hero/Introduction";
import Projects from "@/components/sections/projects/Projects";
import Skills from "@/components/sections/skills/Skills";

export default function Home() {
  return (
    <SiteShell>
      <Introduction />
      <About />
      <Skills />
      <Projects />
      <Contact />
    </SiteShell>
  );
}
