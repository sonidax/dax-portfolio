"use client";

import { useEffect, useRef, useState } from "react";
import { PlaceholderMedia } from "@/components/media/PlaceholderMedia";

export interface VideoLoopProps {
  src?: string;
  poster?: string;
  alt?: string;
  aspectRatio?: string;
  className?: string;
  cursorLabel?: string;
}

export function VideoLoop({
  src,
  poster,
  alt = "Video loop",
  aspectRatio = "aspect-[9/16]",
  className = "",
  cursorLabel,
}: VideoLoopProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    if (!src || hasError) return;

    const video = videoRef.current;
    const container = containerRef.current;
    if (!video || !container) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => {
            // Autoplay could be blocked by browser policy
          });
        } else {
          video.pause();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(container);

    return () => {
      observer.disconnect();
    };
  }, [src, hasError]);

  if (!src || hasError) {
    const cleanAlt = alt.replace(/^Placeholder:\s*/i, "");
    return (
      <div ref={containerRef} className="relative group">
        <PlaceholderMedia
          type="video"
          aspectRatio={aspectRatio}
          label={alt !== "Video loop" ? `Placeholder: ${cleanAlt}` : undefined}
          className={className}
        />
        {cursorLabel && (
          <span className="absolute top-4 right-4 text-small px-3 py-1 rounded-pill bg-bg/80 text-text border border-line select-none backdrop-blur-sm pointer-events-none">
            {cursorLabel}
          </span>
        )}
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className={`relative w-full ${aspectRatio} rounded-[16px] overflow-hidden border border-line-strong bg-surface ${className}`.trim()}
    >
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        muted
        loop
        playsInline
        preload="metadata"
        onError={() => setHasError(true)}
        aria-label={alt}
        className="w-full h-full object-cover"
      />
      {cursorLabel && (
        <span className="absolute top-4 right-4 text-small px-3 py-1 rounded-pill bg-bg/80 text-text border border-line select-none backdrop-blur-sm pointer-events-none">
          {cursorLabel}
        </span>
      )}
    </div>
  );
}
