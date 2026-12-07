"use client";

import type { ReactNode } from "react";
import { MotionGroup } from "@/components/motion/reveal-motion";
import { useMotionMode } from "@/components/motion/use-desktop-motion";

type RevealProps = {
  children: ReactNode;
  className?: string;
  as?: "div" | "ol" | "ul";
  trigger?: "load" | "view";
  amount?: number;
  stagger?: boolean;
};

export function Reveal({
  children,
  className,
  as = "div",
  trigger = "view",
  amount = 0.2,
  stagger = false,
}: RevealProps) {
  const mode = useMotionMode();

  if (mode === "off") {
    const Tag = as;
    return <Tag className={className}>{children}</Tag>;
  }

  return (
    <MotionGroup
      as={as}
      className={className}
      trigger={trigger}
      amount={amount}
      mode={mode}
      stagger={stagger}
    >
      {children}
    </MotionGroup>
  );
}
