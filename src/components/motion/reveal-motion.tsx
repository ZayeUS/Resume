"use client";

import { motion } from "motion/react";
import { Children, type ReactNode } from "react";
import type { MotionMode } from "@/components/motion/use-desktop-motion";

const mobileTransition = { duration: 0.26, ease: [0.22, 1, 0.36, 1] as const };
const fullSpring = { type: "spring" as const, bounce: 0.18, duration: 0.38 };

const itemVariants = {
  hidden: { opacity: 0, y: 18 },
  show: {
    opacity: 1,
    y: 0,
    transition: fullSpring,
  },
};

type MotionGroupProps = {
  children: ReactNode;
  className?: string;
  as?: "div" | "ol" | "ul";
  trigger: "load" | "view";
  amount: number;
  mode: Exclude<MotionMode, "off">;
  stagger?: boolean;
};

const tags = {
  div: motion.div,
  ol: motion.ol,
  ul: motion.ul,
};

export function MotionGroup({
  children,
  className,
  as = "div",
  trigger,
  amount,
  mode,
  stagger = false,
}: MotionGroupProps) {
  const viewport = { once: true, amount };
  const playOnLoad = trigger === "load";

  if (stagger && mode === "full") {
    return (
      <motion.div
        className={className}
        initial="hidden"
        animate={playOnLoad ? "show" : undefined}
        whileInView={playOnLoad ? undefined : "show"}
        viewport={viewport}
        variants={{
          hidden: {},
          show: {
            transition: { staggerChildren: 0.07, delayChildren: 0.02 },
          },
        }}
      >
        {Children.map(children, (child, index) => (
          <motion.div key={index} variants={itemVariants}>
            {child}
          </motion.div>
        ))}
      </motion.div>
    );
  }

  const Tag = tags[as];
  const rise = mode === "mobile" ? 10 : 20;
  const transition = mode === "mobile" ? mobileTransition : fullSpring;

  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y: rise }}
      animate={playOnLoad ? { opacity: 1, y: 0 } : undefined}
      whileInView={playOnLoad ? undefined : { opacity: 1, y: 0 }}
      viewport={viewport}
      transition={transition}
    >
      {children}
    </Tag>
  );
}
