"use client";

import { useEffect, useRef, useState } from "react";
import { PlaceholderMedia } from "@/components/media/PlaceholderMedia";
import { VIDEO_VIEWER_EVENT } from "@/components/media/VideoViewer";

export interface VideoLoopProps {
  src?: string;
  poster?: string;
  alt?: string;
  aspectRatio?: string;
  width?: number;
  height?: number;
  className?: string;
  cursorLabel?: string;
}

export function VideoLoop({
  src,
  poster,
  alt = "Video loop",
  aspectRatio = "aspect-[9/16]",
  width,
  height,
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

    let isInView = false;

    const syncPlayState = () => {
      const viewerOpen = Boolean(
        (window as Window & { __daxVideoViewerOpen?: boolean }).__daxVideoViewerOpen
      );
      if (isInView && !viewerOpen) {
        video.play().catch(() => {
          // Autoplay could be blocked by browser policy
        });
      } else {
        video.pause();
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isInView = entry.isIntersecting;
        syncPlayState();
      },
      { threshold: 0.1 }
    );

    observer.observe(container);
    window.addEventListener(VIDEO_VIEWER_EVENT, syncPlayState);

    return () => {
      observer.disconnect();
      window.removeEventListener(VIDEO_VIEWER_EVENT, syncPlayState);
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

  const hasDimensions = Boolean(width && height);
  const ratioStyle = hasDimensions ? { aspectRatio: `${width} / ${height}` } : undefined;
  const ratioClass = hasDimensions ? "" : aspectRatio;

  return (
    <div
      ref={containerRef}
      style={ratioStyle}
      className={`relative w-full ${ratioClass} rounded-[16px] overflow-hidden border border-line-strong bg-surface ${className}`.trim()}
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
        className="w-full h-full object-contain"
      />
      {cursorLabel && (
        <span className="absolute top-4 right-4 text-small px-3 py-1 rounded-pill bg-bg/80 text-text border border-line select-none backdrop-blur-sm pointer-events-none">
          {cursorLabel}
        </span>
      )}
    </div>
  );
}
