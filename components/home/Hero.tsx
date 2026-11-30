"use client";

import { useEffect, useRef } from "react";
import { homeCopy } from "@/content/copy/home";
import { Button } from "@/components/ui/Button";
import { Clock } from "@/components/layout/Clock";
import { gsap, ScrollTrigger, registerScrollTrigger } from "@/lib/motion";

export function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const desktopWordmarkRef = useRef<HTMLHeadingElement>(null);
  const mobileWordmarkRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    registerScrollTrigger();

    const hero = heroRef.current;
    const desktopWordmark = desktopWordmarkRef.current;
    const mobileWordmark = mobileWordmarkRef.current;

    if (!hero) return;

    const mm = gsap.matchMedia();

    // Desktop: sharpen wordmark on scroll in the first screen
    mm.add("(min-width: 768px)", () => {
      const isReduced =
        document.documentElement.getAttribute("data-motion") === "reduced";

      if (isReduced) {
        if (desktopWordmark) {
          desktopWordmark.style.fontVariationSettings = "'wght' 900, 'opsz' 96";
        }
        return;
      }

      // Initial state: weight 500, optical size 6 (installed min)
      const fontObj = { wght: 500, opsz: 6 };
      if (desktopWordmark) {
        desktopWordmark.style.fontVariationSettings = `'wght' ${fontObj.wght}, 'opsz' ${fontObj.opsz}`;
      }

      gsap.to(fontObj, {
        wght: 900,
        opsz: 96,
        ease: "none",
        scrollTrigger: {
          trigger: hero,
          start: "top top",
          end: "+=100%",
          scrub: true,
        },
        onUpdate: () => {
          if (desktopWordmark) {
            desktopWordmark.style.fontVariationSettings = `'wght' ${Math.round(
              fontObj.wght
            )}, 'opsz' ${Math.round(fontObj.opsz)}`;
          }
        },
      });
    });

    // Mobile: show final sharp state with no animation
    mm.add("(max-width: 767px)", () => {
      if (mobileWordmark) {
        mobileWordmark.style.fontVariationSettings = "'wght' 900, 'opsz' 96";
      }
      if (desktopWordmark) {
        desktopWordmark.style.fontVariationSettings = "'wght' 900, 'opsz' 96";
      }
    });

    const handleMotionChange = () => {
      ScrollTrigger.refresh();
    };

    window.addEventListener("dax-motion-change", handleMotionChange);

    return () => {
      window.removeEventListener("dax-motion-change", handleMotionChange);
      if (mm) {
        mm.revert();
      }
    };
  }, []);

  return (
    <section
      ref={heroRef}
      id="top"
      data-world="web"
      className="relative min-h-[calc(100vh-80px)] flex flex-col justify-between max-w-[1440px] mx-auto px-4 sm:px-6 md:px-12 pt-8 pb-12 overflow-x-hidden"
    >
      {/* Mobile Wordmark (two lines: DAX / SONI) at top of content */}
      <div
        ref={mobileWordmarkRef}
        className="md:hidden flex flex-col font-display text-[clamp(4.25rem,21vw,7.5rem)] leading-[0.85] tracking-tight text-text select-none mb-6"
        style={{ fontVariationSettings: "'wght' 900, 'opsz' 96" }}
        aria-hidden="true"
      >
        <span>DAX</span>
        <span>SONI</span>
      </div>

      {/* Main Grid: Left copy, Right 3D card placeholder */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center my-auto">
        {/* Left Column (Desktop) / Below Card (Mobile) */}
        <div className="order-2 md:order-1 md:col-span-7 flex flex-col gap-6 items-start">
          <p className="text-statement text-text font-normal max-w-xl leading-snug">
            {homeCopy.hero.heroLine}
          </p>

          <p className="text-ui text-muted">
            {homeCopy.hero.roleLine}
          </p>

          <div className="flex items-center gap-2 text-ui text-muted">
            <Clock city="Ahmedabad" />
          </div>

          {/* Desktop inline CTA button */}
          <div className="hidden md:block pt-2">
            <Button href="/contact" variant="primary">
              {homeCopy.hero.ctaButton}
            </Button>
          </div>
        </div>

        {/* Right Column: 3D card placeholder box (order-1 on mobile, order-2 on desktop) */}
        <div className="order-1 md:order-2 md:col-span-5 flex flex-col items-center gap-4 w-full">
          {/* Card model ratio is 1.586 : 1 */}
          <div className="aspect-[1.586/1] w-full max-w-[420px] rounded-[16px] border border-line-strong bg-surface flex flex-col items-center justify-center p-6 text-center select-none shadow-sm">
            <span className="text-ui font-medium text-text mb-2">
              {homeCopy.hero.cardPlaceholder}
            </span>
            <span className="text-small text-muted max-w-[240px]">
              {homeCopy.hero.cardHint}
            </span>
          </div>

          {/* Card Switcher Placeholder */}
          <div className="flex items-center justify-center gap-3 text-small text-muted py-2 select-none">
            <span className="px-3 py-1 rounded-pill border border-line bg-surface text-text font-medium">
              Card A
            </span>
            <span className="px-3 py-1 rounded-pill border border-line text-muted">
              Card B
            </span>
            <span className="px-3 py-1 rounded-pill border border-line text-muted">
              Card C
            </span>
            <span className="px-3 py-1 rounded-pill border border-line text-muted">
              Card D
            </span>
          </div>
        </div>
      </div>

      {/* Bottom Area: Full-width DAX SONI wordmark (desktop) & Scroll cue */}
      <div className="w-full flex flex-col gap-4 mt-8 md:mt-12">
        {/* Desktop single-line wordmark */}
        <div className="w-full overflow-hidden">
          <h1
            ref={desktopWordmarkRef}
            className="hidden md:block font-display text-[clamp(3.5rem,13.2vw,14.5rem)] leading-[0.85] tracking-tight text-text whitespace-nowrap select-none"
            style={{ fontVariationSettings: "'wght' 500, 'opsz' 6" }}
          >
            {homeCopy.hero.wordmark}
          </h1>
        </div>

        {/* Scroll cue */}
        <div className="flex items-center justify-between text-small text-muted pt-4 border-t border-line/50">
          <span className="uppercase tracking-widest text-[0.75rem]">
            {homeCopy.hero.scrollCue}
          </span>
          <span className="text-[0.75rem] select-none" aria-hidden="true">
            ↓
          </span>
        </div>
      </div>

      {/* Fixed bottom CTA for phones only */}
      <div className="md:hidden fixed bottom-4 left-4 right-4 z-30">
        <Button href="/contact" variant="primary" className="w-full shadow-lg">
          {homeCopy.hero.ctaButton}
        </Button>
      </div>
    </section>
  );
}
