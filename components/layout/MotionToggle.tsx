"use client";

import { useMotionPreference } from "@/hooks/useMotionPreference";
import { layoutCopy } from "@/content/copy/layout";

export function MotionToggle({ className = "" }: { className?: string }) {
  const { motion, toggleMotion, mounted } = useMotionPreference();

  const isReduced = mounted && motion === "reduced";

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isReduced}
      aria-label={`Current motion: ${motion}. Click to switch motion setting.`}
      onClick={toggleMotion}
      className={`inline-flex items-center justify-center gap-1.5 min-h-[44px] min-w-[44px] px-3 py-2 text-ui rounded-pill transition-colors duration-fast focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-3 cursor-pointer select-none ${className}`.trim()}
    >
      <span className={!mounted || motion === "full" ? "text-text font-medium" : "text-muted"}>
        {layoutCopy.toggles.motion.full}
      </span>
      <span className="text-line-strong select-none" aria-hidden="true">
        /
      </span>
      <span className={mounted && motion === "reduced" ? "text-text font-medium" : "text-muted"}>
        {layoutCopy.toggles.motion.reduced}
      </span>
    </button>
  );
}
