import MotionLink from "@/components/ui/MotionLink";
import Reveal from "@/components/ui/Reveal";
import Section from "@/components/ui/Section";

export default function Contact() {
  return (
    <Section id="contact">
      <div className="max-w-3xl mx-auto text-center">
        <Reveal
          as="p"
          className="font-mono text-sm tracking-widest text-cyan-400/80 mb-4"
        >
          04 — What&apos;s next?
        </Reveal>

        <Reveal
          as="h2"
          className="text-5xl md:text-6xl font-bold tracking-tight mb-6 text-gradient w-fit mx-auto pb-1"
        >
          Let&apos;s Connect
        </Reveal>

        <Reveal
          as="p"
          className="text-lg md:text-xl text-gray-400 mb-12 leading-relaxed"
        >
          Ready to bring your next project to life? Let&apos;s discuss how we
          can work together.
        </Reveal>

        <Reveal className="flex flex-col sm:flex-row justify-center gap-4">
          <MotionLink
            href="mailto:monwar259@gmail.com"
            className="px-8 py-4 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full text-white font-semibold shadow-lg shadow-cyan-500/20 hover:shadow-cyan-400/40 transition-shadow duration-500"
          >
            Send Email
          </MotionLink>

          <MotionLink
            href="#"
            className="px-8 py-4 border border-white/15 rounded-full text-gray-200 font-semibold hover:border-cyan-400/60 hover:text-white hover:bg-white/5 transition-colors duration-300"
          >
            Download CV
          </MotionLink>
        </Reveal>
      </div>
    </Section>
  );
}
