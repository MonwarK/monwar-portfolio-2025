import { motion } from "motion/react";
import classNames from "classnames";
import { containerVariants } from "./animations/motionVariants";

interface Props {
  children: React.ReactNode;
  className?: string;
}

export default function Section({ children, className }: Props) {
  return (
    <motion.section
      className={classNames(
        "relative z-10 min-h-dvh flex items-center pt-28 pb-16",
        className
      )}
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
    >
      <div className="w-full max-w-6xl mx-auto px-6">{children}</div>
    </motion.section>
  );
}
