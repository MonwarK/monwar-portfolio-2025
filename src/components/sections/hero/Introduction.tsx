import Reveal from "@/components/ui/Reveal";
import HeroAvatar from "./HeroAvatar";
import HeroParallax from "./HeroParallax";
import ScrollCue from "./ScrollCue";
import SocialLinks from "./SocialLinks";

export default function Introduction() {
  return (
    <HeroParallax>
      <HeroAvatar />

      <Reveal
        as="h1"
        variant="heroName"
        className="text-6xl md:text-8xl font-bold tracking-tight mb-6 bg-gradient-to-r from-white via-cyan-300 to-purple-400 bg-clip-text text-transparent pb-2"
      >
        Monwar Khan
      </Reveal>

      <Reveal
        as="p"
        className="text-lg md:text-2xl text-gray-400 mb-10 font-light"
      >
        Full-Stack Developer
        <span className="mx-3 text-gray-600">/</span>
        <span className="text-gray-300">React · Next.js · .NET</span>
      </Reveal>

      <SocialLinks />
      <ScrollCue />
    </HeroParallax>
  );
}
