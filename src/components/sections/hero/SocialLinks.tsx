import MotionLink from "@/components/ui/MotionLink";
import Reveal from "@/components/ui/Reveal";
import { socialIcons } from "@/data/socialLinks";

export default function SocialLinks() {
  return (
    <Reveal className="flex justify-center gap-4 mb-16">
      {socialIcons.map(({ name, link, icon: Icon }) => (
        <MotionLink
          key={name}
          href={link}
          external={!link.startsWith("mailto:")}
          aria-label={name}
          lift={4}
          hoverScale={1.08}
          className="w-12 h-12 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm flex items-center justify-center text-gray-300 hover:text-white hover:bg-white/10 hover:border-cyan-400/40 transition-colors"
        >
          <Icon className="w-5 h-5" />
        </MotionLink>
      ))}
    </Reveal>
  );
}
