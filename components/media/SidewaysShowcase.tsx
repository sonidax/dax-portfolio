"use client";

import React, { useRef } from "react";
import { gsap, registerScrollTrigger } from "@/lib/motion";
import { useGSAP } from "@gsap/react";

export interface SidewaysShowcaseProps {
  children: React.ReactNode;
  direction?: "rtl" | "ltr";
  className?: string;
}

export function SidewaysShowcase({
  children,
  direction = "rtl",
  className = "",
}: SidewaysShowcaseProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      registerScrollTrigger();

      const container = containerRef.current;
      const track = trackRef.current;
      if (!container || !track) return;

      const mm = gsap.matchMedia();

      // Desktop (>= 1024px)
      mm.add("(min-width: 1024px)", () => {
        const isReduced =
          document.documentElement.getAttribute("data-motion") === "reduced";

        if (isReduced) {
          // In reduced motion, leave as native scrollable track
          gsap.set(track, { clearProps: "all" });
          return;
        }

        const distance = track.scrollWidth - container.clientWidth;
        if (distance <= 0) return;

        const startX = direction === "rtl" ? 0 : -distance;
        const endX = direction === "rtl" ? -distance : 0;

        gsap.fromTo(
          track,
          { x: startX },
          {
            x: endX,
            ease: "none",
            scrollTrigger: {
              trigger: container,
              start: "top 15%",
              end: () => `+=${distance + 300}`,
              pin: true,
              scrub: 1,
              anticipatePin: 1,
              invalidateOnRefresh: true,
            },
          }
        );
      });

      // Mobile (< 1024px): native swipe row with scroll-snap
      mm.add("(max-width: 1023px)", () => {
        gsap.set(track, { clearProps: "all" });
      });

      return () => {
        mm.revert();
      };
    },
    { scope: containerRef, dependencies: [direction] }
  );

  return (
    <div
      ref={containerRef}
      className={`w-full overflow-hidden py-6 ${className}`.trim()}
    >
      <div
        ref={trackRef}
        className="flex gap-6 overflow-x-auto lg:overflow-visible snap-x snap-mandatory lg:snap-none pb-4 lg:pb-0 scrollbar-none"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      >
        {React.Children.map(children, (child) => (
          <div className="shrink-0 snap-start w-[260px] sm:w-[300px] md:w-[340px]">
            {child}
          </div>
        ))}
      </div>
    </div>
  );
}
