"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { homeCopy } from "@/content/copy/home";
import { gsap } from "@/lib/motion";

const PRELOADER_KEY = "dax-preloader-shown";

function subscribePreloader() {
  return () => {};
}

function getPreloaderSnapshot() {
  try {
    const hasShown = sessionStorage.getItem(PRELOADER_KEY);
    const motion = document.documentElement.getAttribute("data-motion");
    return !hasShown && motion !== "reduced";
  } catch {
    return false;
  }
}

function getPreloaderServerSnapshot() {
  // Never show on server / before JS
  return false;
}

export function Preloader() {
  const shouldShow = useSyncExternalStore(
    subscribePreloader,
    getPreloaderSnapshot,
    getPreloaderServerSnapshot
  );

  const containerRef = useRef<HTMLDivElement>(null);
  const wordmarkRef = useRef<HTMLHeadingElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!shouldShow) return;

    const container = containerRef.current;
    const wordmark = wordmarkRef.current;
    const counter = counterRef.current;

    if (!container || !wordmark || !counter) return;

    const countObj = { value: 0 };
    const fontObj = { wght: 500, opsz: 6 };

    // Initial font variation: sturdy weight 500, opsz 6
    wordmark.style.fontVariationSettings = `'wght' ${fontObj.wght}, 'opsz' ${fontObj.opsz}`;

    const tl = gsap.timeline({
      onComplete: () => {
        try {
          sessionStorage.setItem(PRELOADER_KEY, "true");
        } catch {}
        container.style.display = "none";
      },
    });

    // 0 to 1.3s: Counter 0 -> 100, Wordmark sharpening (500->900, 6->96)
    tl.to(
      countObj,
      {
        value: 100,
        duration: 1.25,
        ease: "power2.out",
        onUpdate: () => {
          if (counter) {
            counter.textContent = Math.round(countObj.value).toString();
          }
        },
      },
      0
    );

    tl.to(
      fontObj,
      {
        wght: 900,
        opsz: 96,
        duration: 1.25,
        ease: "power2.out",
        onUpdate: () => {
          if (wordmark) {
            wordmark.style.fontVariationSettings = `'wght' ${Math.round(
              fontObj.wght
            )}, 'opsz' ${Math.round(fontObj.opsz)}`;
          }
        },
      },
      0
    );

    // 1.3s to 1.8s (duration 0.5s): Slide panel up
    tl.to(
      container,
      {
        yPercent: -100,
        duration: 0.5,
        ease: "power3.inOut",
      },
      1.3
    );

    return () => {
      tl.kill();
    };
  }, [shouldShow]);

  if (!shouldShow) return null;

  return (
    <div
      ref={containerRef}
      role="presentation"
      aria-hidden="true"
      tabIndex={-1}
      className="fixed inset-0 z-50 flex flex-col justify-between items-center p-6 md:p-12 select-none pointer-events-none"
      style={{
        backgroundColor: "oklch(0.15 0.030 158)",
        color: "oklch(0.96 0.012 158)",
      }}
    >
      <div className="w-full flex justify-between items-center text-ui text-muted">
        <span>DAX SONI</span>
        <span ref={counterRef} className="tabular-nums font-medium text-text">
          0
        </span>
      </div>

      <div className="flex items-center justify-center w-full my-auto">
        <h1
          ref={wordmarkRef}
          className="font-display text-5xl sm:text-7xl md:text-8xl lg:text-9xl tracking-tight text-center"
        >
          {homeCopy.preloader.wordmark}
        </h1>
      </div>

      <div className="w-full flex justify-start text-small text-muted">
        <span>Ahmedabad</span>
      </div>
    </div>
  );
}
