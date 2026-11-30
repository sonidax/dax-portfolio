import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export const easeTokens = {
  out: "cubic-bezier(0.16, 1, 0.3, 1)",
  inOut: "cubic-bezier(0.65, 0, 0.35, 1)",
  gsapOut: "power3.out",
  gsapInOut: "power3.inOut",
} as const;

export const durationTokens = {
  fast: 0.15,
  base: 0.3,
  slow: 0.6,
  reveal: 0.9,
} as const;

export const durationMs = {
  fast: 150,
  base: 300,
  slow: 600,
  reveal: 900,
} as const;

let isScrollTriggerRegistered = false;

export function registerScrollTrigger() {
  if (typeof window !== "undefined" && !isScrollTriggerRegistered) {
    gsap.registerPlugin(ScrollTrigger);
    isScrollTriggerRegistered = true;
  }
}

if (typeof window !== "undefined") {
  registerScrollTrigger();
}

export { gsap, ScrollTrigger };
export { useGSAP } from "@gsap/react";
