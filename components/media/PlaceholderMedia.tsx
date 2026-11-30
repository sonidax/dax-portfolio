import React from "react";

export interface PlaceholderMediaProps {
  type?: "video" | "image";
  aspectRatio?: string; // e.g. "aspect-[9/16]", "aspect-[16/9]"
  label?: string;
  className?: string;
  cursorLabel?: string;
}

export function PlaceholderMedia({
  type = "video",
  aspectRatio = "aspect-[9/16]",
  label,
  className = "",
  cursorLabel,
}: PlaceholderMediaProps) {
  const defaultLabel = `Placeholder: ${type}`;
  const displayLabel = label || defaultLabel;

  return (
    <div
      role="img"
      aria-label={displayLabel}
      className={`relative w-full ${aspectRatio} rounded-[16px] border border-line-strong bg-surface flex flex-col items-center justify-center p-6 text-center select-none ${className}`.trim()}
    >
      <div className="flex flex-col items-center gap-2">
        <span className="font-display text-ui text-text font-medium tracking-wide">
          {displayLabel}
        </span>
        <span className="text-small text-muted font-normal">
          Media file not yet added
        </span>
      </div>
      {cursorLabel && (
        <div className="absolute bottom-3 right-3 px-2.5 py-0.5 rounded-pill bg-bg/80 backdrop-blur border border-line text-[0.75rem] text-muted font-medium pointer-events-none select-none">
          {cursorLabel}
        </div>
      )}
    </div>
  );
}
