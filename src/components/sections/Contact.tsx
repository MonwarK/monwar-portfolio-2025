import { motion } from "motion/react";
import {
  containerVariants,
  itemVariants,
  springSoft,
} from "../animations/motionVariants";

export default function Contact() {
  return (
    <motion.section
      className="min-h-dvh pt-28 pb-16 relative z-10 flex items-center"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
    >
      <div className="max-w-3xl mx-auto px-6 text-center">
        <motion.p
          className="font-mono text-sm tracking-widest text-cyan-400/80 mb-4"
          variants={itemVariants}
        >
          04 — What&apos;s next?
        </motion.p>

        <motion.h2
          className="text-5xl md:text-6xl font-bold tracking-tight mb-6 text-gradient w-fit mx-auto pb-1"
          variants={itemVariants}
        >
          Let&apos;s Connect
        </motion.h2>

        <motion.p
          className="text-lg md:text-xl text-gray-400 mb-12 leading-relaxed"
          variants={itemVariants}
        >
          Ready to bring your next project to life? Let&apos;s discuss how we
          can work together.
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row justify-center gap-4"
          variants={itemVariants}
        >
          <motion.a
            href="mailto:monwar259@gmail.com"
            className="px-8 py-4 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full text-white font-semibold shadow-lg shadow-cyan-500/20 hover:shadow-cyan-400/40 transition-shadow duration-500"
            whileHover={{ y: -3, scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            transition={springSoft}
          >
            Send Email
          </motion.a>

          <motion.a
            href="#"
            className="px-8 py-4 border border-white/15 rounded-full text-gray-200 font-semibold hover:border-cyan-400/60 hover:text-white hover:bg-white/5 transition-colors duration-300"
            whileHover={{ y: -3, scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            transition={springSoft}
          >
            Download CV
          </motion.a>
        </motion.div>
      </div>
    </motion.section>
  );
}
