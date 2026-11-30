"use client";

import { useSyncExternalStore } from "react";

export type MotionPreference = "full" | "reduced";

const MOTION_KEY = "motion";
const MOTION_EVENT = "dax-motion-change";

function subscribeMotion(callback: () => void) {
  window.addEventListener(MOTION_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(MOTION_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

function getMotionSnapshot(): MotionPreference {
  const current = document.documentElement.getAttribute("data-motion") as MotionPreference | null;
  if (current === "full" || current === "reduced") return current;
  const stored = localStorage.getItem(MOTION_KEY) as MotionPreference | null;
  if (stored === "full" || stored === "reduced") return stored;
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  return prefersReduced ? "reduced" : "full";
}

function getMotionServerSnapshot(): MotionPreference {
  return "full";
}

const emptySubscribe = () => () => {};

export function useMotionPreference(): {
  motion: MotionPreference;
  setMotion: (preference: MotionPreference) => void;
  toggleMotion: () => void;
  mounted: boolean;
} {
  const mounted = useSyncExternalStore(emptySubscribe, () => true, () => false);
  const motion = useSyncExternalStore(subscribeMotion, getMotionSnapshot, getMotionServerSnapshot);

  const setMotion = (preference: MotionPreference) => {
    try {
      localStorage.setItem(MOTION_KEY, preference);
      document.documentElement.setAttribute("data-motion", preference);
      window.dispatchEvent(new CustomEvent(MOTION_EVENT));
    } catch {
      // storage unavailable
    }
  };

  const toggleMotion = () => {
    const next = motion === "full" ? "reduced" : "full";
    setMotion(next);
  };

  return { motion, setMotion, toggleMotion, mounted };
}
