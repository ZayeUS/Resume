"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Fireworks } from "@/components/welcome/fireworks";

const NAME = ["U", "j", "j", "w", "a", "l"] as const;

function timingFor(mobile: boolean) {
  const drawDuration = mobile ? 0.24 : 0.32;
  const stagger = mobile ? 0.08 : 0.1;
  const drawDone = 0.04 + (NAME.length - 1) * stagger + drawDuration;
  const celebrate = mobile ? 0.85 : 1.05;
  return { drawDuration, stagger, drawDone, celebrate };
}

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function WelcomeScreen() {
  const [visible, setVisible] = useState(false);
  const [mobile, setMobile] = useState(true);
  const [run, setRun] = useState(false);
  const [fireworks, setFireworks] = useState(false);
  const finishRef = useRef(() => {});
  const closedRef = useRef(false);

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return;

    setVisible(true);

    const isMobile = window.matchMedia("(max-width: 767px)").matches;
    const { drawDone, celebrate } = timingFor(isMobile);
    setMobile(isMobile);

    const previousBody = document.body.style.overflow;
    const previousRoot = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    let cancelled = false;
    const unlock = () => {
      document.body.style.overflow = previousBody;
      document.documentElement.style.overflow = previousRoot;
    };

    const startTimer = window.setTimeout(() => {
      if (!cancelled) setRun(true);
    }, 40);

    const readyAt = drawDone * 1000;
    const fxTimer = window.setTimeout(() => {
      if (!cancelled) setFireworks(true);
    }, readyAt);

    const endTimer = window.setTimeout(() => {
      finishRef.current();
    }, readyAt + celebrate * 1000);

    function onKey(event: KeyboardEvent) {
      if (event.key === "Enter" || event.key === "Escape") {
        event.preventDefault();
        finishRef.current();
      }
    }

    window.addEventListener("keydown", onKey);

    return () => {
      cancelled = true;
      window.clearTimeout(startTimer);
      window.clearTimeout(fxTimer);
      window.clearTimeout(endTimer);
      window.removeEventListener("keydown", onKey);
      unlock();
    };
  }, []);

  function finish() {
    if (closedRef.current) return;
    closedRef.current = true;
    document.body.style.overflow = "";
    document.documentElement.style.overflow = "";
    setVisible(false);
  }

  finishRef.current = finish;

  return (
    <AnimatePresence initial={false}>
      {visible ? (
        <motion.div
          key="welcome"
          data-welcome
          role="dialog"
          aria-modal="true"
          aria-label="Ujjwal"
          className="fixed inset-0 z-[70] flex origin-center items-center justify-center bg-background text-foreground"
          exit={{ opacity: 0, scale: 0 }}
          transition={{
            duration: mobile ? 0.38 : 0.5,
            ease: [0.4, 0, 1, 1],
          }}
          onClick={finish}
        >
          {fireworks ? <Fireworks density={mobile ? "low" : "high"} /> : null}
          <DrawnName run={run} mobile={mobile} />
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

function DrawnName({ run, mobile }: { run: boolean; mobile: boolean }) {
  const { drawDuration, stagger } = timingFor(mobile);
  const size = mobile ? "clamp(4.75rem, 20vw, 6.75rem)" : "clamp(7rem, 13vw, 10.5rem)";

  return (
    <p
      className="font-display relative leading-[0.9] tracking-tight"
      style={{ fontSize: size }}
    >
      {NAME.map((letter, index) => (
        <motion.span
          key={`${letter}-${index}`}
          className="inline-block"
          initial={{ clipPath: "inset(0 100% 0 0)" }}
          animate={
            run ? { clipPath: "inset(0 0% 0 0)" } : { clipPath: "inset(0 100% 0 0)" }
          }
          transition={{
            delay: 0.04 + index * stagger,
            duration: drawDuration,
            ease: [0.42, 0, 0.2, 1],
          }}
        >
          {letter}
        </motion.span>
      ))}
    </p>
  );
}
