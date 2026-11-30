"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import Lenis from "lenis";
import {
  initLenis,
  destroyLenis,
  stopLenis,
  startLenis,
  scrollToTarget,
  getLenis,
} from "@/lib/lenis";

interface SmoothScrollContextValue {
  lenis: Lenis | null;
  stop: () => void;
  start: () => void;
  scrollTo: typeof scrollToTarget;
}

const SmoothScrollContext = createContext<SmoothScrollContextValue>({
  lenis: null,
  stop: stopLenis,
  start: startLenis,
  scrollTo: scrollToTarget,
});

export function useSmoothScroll(): SmoothScrollContextValue {
  const context = useContext(SmoothScrollContext);
  if (!context) {
    return {
      lenis: getLenis(),
      stop: stopLenis,
      start: startLenis,
      scrollTo: scrollToTarget,
    };
  }
  return context;
}

export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  const [lenisState, setLenisState] = useState<Lenis | null>(null);

  useEffect(() => {
    const checkAndSyncMotion = () => {
      const motion = document.documentElement.getAttribute("data-motion");
      if (motion === "full") {
        const instance = initLenis();
        setLenisState(instance);
      } else {
        destroyLenis();
        setLenisState(null);
      }
    };

    // Initial check
    checkAndSyncMotion();

    // Watch for data-motion changes on <html>
    const observer = new MutationObserver((mutations) => {
      for (const mutation of mutations) {
        if (
          mutation.type === "attributes" &&
          mutation.attributeName === "data-motion"
        ) {
          checkAndSyncMotion();
        }
      }
    });

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-motion"],
    });

    const handleCustomChange = () => checkAndSyncMotion();
    window.addEventListener("dax-motion-change", handleCustomChange);

    // Anchor link handling using Lenis when active
    const handleAnchorClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement).closest("a");
      if (!target) return;

      const href = target.getAttribute("href");
      if (!href) return;

      if (href === "#top" || href === "#") {
        e.preventDefault();
        scrollToTarget(0);
        return;
      }

      if (href.startsWith("#") && href.length > 1) {
        const targetEl = document.querySelector(href);
        if (targetEl instanceof HTMLElement) {
          e.preventDefault();
          scrollToTarget(targetEl, { offset: 0 });
        }
      }
    };

    document.addEventListener("click", handleAnchorClick);

    return () => {
      observer.disconnect();
      window.removeEventListener("dax-motion-change", handleCustomChange);
      document.removeEventListener("click", handleAnchorClick);
      destroyLenis();
      setLenisState(null);
    };
  }, []);

  const value: SmoothScrollContextValue = {
    lenis: lenisState,
    stop: stopLenis,
    start: startLenis,
    scrollTo: scrollToTarget,
  };

  return (
    <SmoothScrollContext.Provider value={value}>
      {children}
    </SmoothScrollContext.Provider>
  );
}
