import React from "react";
import { ResponsiveImage } from "@/components/media/ResponsiveImage";

export interface BrowserFrameProps {
  children?: React.ReactNode;
  url?: string;
  imageSrc?: string;
  imageAlt?: string;
  blurDataURL?: string;
  className?: string;
}

export function BrowserFrame({
  children,
  url,
  imageSrc,
  imageAlt,
  blurDataURL,
  className = "",
}: BrowserFrameProps) {
  const displayUrl =
    url && !url.includes("example.com") && url !== "daxsoni.com" ? url : "";

  return (
    <div
      className={`w-full rounded-[16px] border border-line-strong bg-surface overflow-hidden shadow-sm flex flex-col ${className}`.trim()}
    >
      {/* Top browser bar */}
      <div className="h-10 px-4 border-b border-line flex items-center gap-3 bg-surface select-none">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="w-2.5 h-2.5 rounded-full bg-line-strong opacity-60" />
          <span className="w-2.5 h-2.5 rounded-full bg-line-strong opacity-60" />
          <span className="w-2.5 h-2.5 rounded-full bg-line-strong opacity-60" />
        </div>
        <div className="flex-1 max-w-xs mx-auto px-3 py-0.5 min-h-[22px] rounded-pill bg-bg border border-line text-center text-[0.75rem] text-muted truncate">
          {displayUrl || "\u00A0"}
        </div>
      </div>

      {/* Content viewport */}
      <div className="relative w-full aspect-[16/10] overflow-hidden flex items-center justify-center">
        {imageSrc ? (
          <ResponsiveImage
            src={imageSrc}
            alt={imageAlt || (displayUrl ? `Preview of ${displayUrl}` : "Website preview")}
            blurDataURL={blurDataURL}
            aspectRatio="aspect-[16/10]"
          />
        ) : (
          children
        )}
      </div>
    </div>
  );
}
