"use client";

import { useEffect } from "react";
import { World, WORLD_HUES } from "@/lib/world";

export function WorldSetter({ world }: { world: World }) {
  useEffect(() => {
    const hue = WORLD_HUES[world] ?? 158;
    document.documentElement.setAttribute("data-world", world);
    document.documentElement.style.setProperty("--h", hue.toString());
  }, [world]);

  return null;
}
