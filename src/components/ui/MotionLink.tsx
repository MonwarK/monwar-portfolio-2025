"use client";

import { ComponentProps } from "react";
import { motion } from "motion/react";
import { springSoft } from "@/lib/motion";

type Props = ComponentProps<typeof motion.a> & {
  /** Opens in a new tab with safe rel attributes. */
  external?: boolean;
  lift?: number;
  hoverScale?: number;
};

export default function MotionLink({
  external,
  lift = 3,
  hoverScale = 1.03,
  ...props
}: Props) {
  return (
    <motion.a
      whileHover={{ y: -lift, scale: hoverScale }}
      whileTap={{ scale: 0.96 }}
      transition={springSoft}
      {...(external && { target: "_blank", rel: "noopener noreferrer" })}
      {...props}
    />
  );
}
