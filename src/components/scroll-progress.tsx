"use client";

import { motion, useScroll } from "motion/react";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();

  return (
    <motion.div
      className="absolute inset-x-0 bottom-0 h-px origin-left bg-foreground"
      style={{ scaleX: scrollYProgress }}
    />
  );
}
