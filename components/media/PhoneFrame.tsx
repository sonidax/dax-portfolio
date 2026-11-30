import React from "react";
import { ResponsiveImage } from "@/components/media/ResponsiveImage";

export interface PhoneFrameProps {
  children?: React.ReactNode;
  imageSrc?: string;
  imageAlt?: string;
  blurDataURL?: string;
  className?: string;
}

export function PhoneFrame({
  children,
  imageSrc,
  imageAlt,
  blurDataURL,
  className = "",
}: PhoneFrameProps) {
  return (
    <div
      className={`w-full max-w-[280px] aspect-[9/18] rounded-[24px] border-2 border-line-strong bg-surface overflow-hidden shadow-sm flex flex-col relative ${className}`.trim()}
    >
      {/* Top speaker / camera pill */}
      <div className="absolute top-2.5 left-1/2 -translate-x-1/2 w-16 h-3.5 rounded-pill bg-line-strong/30 z-10 select-none pointer-events-none" />

      {/* Screen area */}
      <div className="relative w-full h-full pt-6 flex flex-col items-center justify-center overflow-hidden">
        {imageSrc ? (
          <ResponsiveImage
            src={imageSrc}
            alt={imageAlt || "Mobile screen preview"}
            blurDataURL={blurDataURL}
            aspectRatio="w-full h-full"
          />
        ) : (
          children
        )}
      </div>
    </div>
  );
}
