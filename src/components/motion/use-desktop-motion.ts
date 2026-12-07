"use client";

import { useSyncExternalStore } from "react";

const QUERY = "(min-width: 768px) and (prefers-reduced-motion: no-preference)";
const REDUCE_QUERY = "(prefers-reduced-motion: reduce)";
const MOBILE_QUERY = "(max-width: 767px)";

export type MotionMode = "off" | "mobile" | "full";

function subscribeMode(onStoreChange: () => void) {
  const reduce = window.matchMedia(REDUCE_QUERY);
  const mobile = window.matchMedia(MOBILE_QUERY);
  reduce.addEventListener("change", onStoreChange);
  mobile.addEventListener("change", onStoreChange);
  return () => {
    reduce.removeEventListener("change", onStoreChange);
    mobile.removeEventListener("change", onStoreChange);
  };
}

function modeSnapshot(): MotionMode {
  if (window.matchMedia(REDUCE_QUERY).matches) return "off";
  if (window.matchMedia(MOBILE_QUERY).matches) return "mobile";
  return "full";
}

export function useMotionMode() {
  return useSyncExternalStore(subscribeMode, modeSnapshot, () => "off" as const);
}

export function useReducedMotion() {
  return useSyncExternalStore(
    (onStoreChange) => {
      const media = window.matchMedia(REDUCE_QUERY);
      media.addEventListener("change", onStoreChange);
      return () => media.removeEventListener("change", onStoreChange);
    },
    () => window.matchMedia(REDUCE_QUERY).matches,
    () => false,
  );
}

function subscribe(onStoreChange: () => void) {
  const media = window.matchMedia(QUERY);
  media.addEventListener("change", onStoreChange);
  return () => media.removeEventListener("change", onStoreChange);
}

function snapshot() {
  return window.matchMedia(QUERY).matches;
}

export function useDesktopMotion() {
  return useSyncExternalStore(subscribe, snapshot, () => false);
}
