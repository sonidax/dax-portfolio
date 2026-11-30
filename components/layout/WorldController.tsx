"use client";

import { useEffect } from "react";
import { gsap, ScrollTrigger, registerScrollTrigger } from "@/lib/motion";
import { World, WORLD_HUES, getShortestHueDelta, normalizeHue } from "@/lib/world";

export function WorldController() {
  useEffect(() => {
    registerScrollTrigger();

    const sections = Array.from(
      document.querySelectorAll<HTMLElement>("[data-world]")
    );

    if (sections.length === 0) return;

    if (sections.length === 1) {
      const world = sections[0].getAttribute("data-world") as World;
      const hue = WORLD_HUES[world] ?? 158;
      document.documentElement.style.setProperty("--h", hue.toString());
      return () => {
        document.documentElement.style.removeProperty("--h");
      };
    }

    let mm: gsap.MatchMedia | null = null;

    const setupTriggers = () => {
      if (mm) {
        mm.revert();
      }

      mm = gsap.matchMedia();

      const isReducedMotion =
        document.documentElement.getAttribute("data-motion") === "reduced";

      // Desktop + Full Motion (>= 1024px)
      mm.add("(min-width: 1024px)", () => {
        if (isReducedMotion) {
          // If reduced motion is active on desktop, set without tweening
          sections.forEach((sec, idx) => {
            const world = sec.getAttribute("data-world") as World;
            const hue = WORLD_HUES[world] ?? 158;

            ScrollTrigger.create({
              trigger: sec,
              start: "top 65%",
              onEnter: () =>
                document.documentElement.style.setProperty("--h", hue.toString()),
              onEnterBack: () => {
                const prevSec = sections[idx - 1];
                const prevWorld = prevSec?.getAttribute("data-world") as World;
                const prevHue = WORLD_HUES[prevWorld] ?? 158;
                document.documentElement.style.setProperty(
                  "--h",
                  (idx === 0 ? hue : prevHue).toString()
                );
              },
            });
          });
          return;
        }

        // Full motion: scrub tween over ~30% of viewport
        const firstWorld = sections[0].getAttribute("data-world") as World;
        const initialHue = WORLD_HUES[firstWorld] ?? 158;
        document.documentElement.style.setProperty("--h", initialHue.toString());

        for (let i = 1; i < sections.length; i++) {
          const sec = sections[i];
          const prevWorld = sections[i - 1].getAttribute("data-world") as World;
          const currWorld = sec.getAttribute("data-world") as World;
          const fromHue = WORLD_HUES[prevWorld] ?? 158;
          const toHue = WORLD_HUES[currWorld] ?? 158;

          const delta = getShortestHueDelta(fromHue, toHue);
          const targetHue = fromHue + delta;

          const obj = { h: fromHue };

          gsap.fromTo(
            obj,
            { h: fromHue },
            {
              h: targetHue,
              ease: "none",
              scrollTrigger: {
                trigger: sec,
                start: "top 80%",
                end: "top 50%",
                scrub: true,
              },
              onUpdate: () => {
                document.documentElement.style.setProperty(
                  "--h",
                  normalizeHue(obj.h).toFixed(2)
                );
              },
            }
          );
        }
      });

      // Small screen (< 1024px) or Reduced motion: set at boundary without tweening
      mm.add("(max-width: 1023px)", () => {
        sections.forEach((sec, idx) => {
          const world = sec.getAttribute("data-world") as World;
          const hue = WORLD_HUES[world] ?? 158;

          ScrollTrigger.create({
            trigger: sec,
            start: "top 65%",
            onEnter: () =>
              document.documentElement.style.setProperty("--h", hue.toString()),
            onEnterBack: () => {
              const prevSec = sections[idx - 1];
              const prevWorld = prevSec?.getAttribute("data-world") as World;
              const prevHue = WORLD_HUES[prevWorld] ?? 158;
              document.documentElement.style.setProperty(
                "--h",
                (idx === 0 ? hue : prevHue).toString()
              );
            },
          });
        });
      });
    };

    setupTriggers();

    // Re-setup on motion preference change
    const handleMotionChange = () => {
      setupTriggers();
    };

    window.addEventListener("dax-motion-change", handleMotionChange);

    return () => {
      window.removeEventListener("dax-motion-change", handleMotionChange);
      if (mm) {
        mm.revert();
      }
      document.documentElement.style.removeProperty("--h");
    };
  }, []);

  return null;
}
