import Lenis from "lenis";
import { gsap, ScrollTrigger, registerScrollTrigger } from "@/lib/motion";

let lenisInstance: Lenis | null = null;
let tickerCallback: ((time: number) => void) | null = null;

export function getLenis(): Lenis | null {
  return lenisInstance;
}

export function initLenis(): Lenis | null {
  if (typeof window === "undefined") return null;

  // If already initialized, return existing instance
  if (lenisInstance) return lenisInstance;

  registerScrollTrigger();

  const lenis = new Lenis({
    lerp: 0.1,
    syncTouch: false, // native touch scrolling stays on mobile
  });

  lenisInstance = lenis;

  // Sync with GSAP exactly as required
  lenis.on("scroll", ScrollTrigger.update);

  tickerCallback = (time: number) => {
    lenis.raf(time * 1000);
  };

  gsap.ticker.add(tickerCallback);
  gsap.ticker.lagSmoothing(0);

  return lenis;
}

export function destroyLenis(): void {
  if (tickerCallback) {
    gsap.ticker.remove(tickerCallback);
    tickerCallback = null;
  }

  if (lenisInstance) {
    lenisInstance.destroy();
    lenisInstance = null;
  }
}

export function stopLenis(): void {
  if (lenisInstance) {
    lenisInstance.stop();
  }
}

export function startLenis(): void {
  if (lenisInstance) {
    lenisInstance.start();
  }
}

export function scrollToTarget(
  target: string | number | HTMLElement,
  options?: Parameters<Lenis["scrollTo"]>[1]
): void {
  if (lenisInstance) {
    lenisInstance.scrollTo(target, options);
  } else if (typeof window !== "undefined") {
    if (typeof target === "number") {
      window.scrollTo({ top: target, behavior: "smooth" });
    } else if (typeof target === "string") {
      if (target === "#top" || target === "#") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        const el = document.querySelector(target);
        if (el) {
          el.scrollIntoView({ behavior: "smooth" });
        }
      }
    } else if (target instanceof HTMLElement) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  }
}
