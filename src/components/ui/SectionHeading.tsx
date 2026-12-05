import { motion } from "motion/react";
import { easeOut, itemVariants } from "./animations/motionVariants";

interface Props {
  index: string;
  title: string;
}

export default function SectionHeading({ index, title }: Props) {
  return (
    <motion.div className="mb-10 md:mb-12" variants={itemVariants}>
      <p className="font-mono text-sm tracking-widest text-cyan-400/80 mb-3">
        {index}
      </p>
      <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-gradient w-fit">
        {title}
      </h2>
      <motion.div
        className="mt-5 h-px w-24 origin-left bg-gradient-to-r from-cyan-400 to-transparent"
        variants={{
          hidden: { scaleX: 0 },
          visible: {
            scaleX: 1,
            transition: { duration: 1.1, ease: easeOut, delay: 0.25 },
          },
        }}
      />
    </motion.div>
  );
}
