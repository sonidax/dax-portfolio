"use client";

import React, { useRef, useEffect } from "react";
import Image from "next/image";
import { gsap } from "@/lib/motion";
import { VideoLoop } from "@/components/media/VideoLoop";

export interface VideoCardProps {
  title: string;
  src: string;
  poster?: string;
  width: number;
  height: number;
  alt: string;
  onOpen: (buttonEl: HTMLButtonElement) => void;
  posterOnly?: boolean;
  showCaption?: boolean;
  className?: string;
}

export function VideoCard({
  title,
  src,
  poster,
  width,
  height,
  alt,
  onOpen,
  posterOnly = false,
  showCaption = true,
  className = "",
}: VideoCardProps) {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const mediaBoxRef = useRef<HTMLDivElement>(null);
  const playBadgeRef = useRef<HTMLSpanElement>(null);

  const quickXRef = useRef<gsap.QuickToFunc | null>(null);
  const quickYRef = useRef<gsap.QuickToFunc | null>(null);
  const cachedRectRef = useRef<DOMRect | null>(null);
  const isInteractiveRef = useRef(false);

  useEffect(() => {
    const badge = playBadgeRef.current;
    if (!badge) return;

    const checkInteractive = () => {
      const finePointer =
        typeof window !== "undefined" &&
        window.matchMedia("(pointer: fine)").matches;
      const fullMotion =
        document.documentElement.getAttribute("data-motion") !== "reduced";
      isInteractiveRef.current = finePointer && fullMotion;

      if (!isInteractiveRef.current) {
        gsap.set(badge, { x: 0, y: 0 });
      }
    };

    checkInteractive();

    quickXRef.current = gsap.quickTo(badge, "x", {
      duration: 0.35,
      ease: "power3.out",
    });
    quickYRef.current = gsap.quickTo(badge, "y", {
      duration: 0.35,
      ease: "power3.out",
    });

    const mq = window.matchMedia("(pointer: fine)");
    mq.addEventListener("change", checkInteractive);

    const observer = new MutationObserver(checkInteractive);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-motion"],
    });

    return () => {
      mq.removeEventListener("change", checkInteractive);
      observer.disconnect();
    };
  }, []);

  const handlePointerEnter = () => {
    if (!isInteractiveRef.current || !mediaBoxRef.current) return;
    cachedRectRef.current = mediaBoxRef.current.getBoundingClientRect();
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (
      !isInteractiveRef.current ||
      !cachedRectRef.current ||
      !quickXRef.current ||
      !quickYRef.current
    ) {
      return;
    }

    const rect = cachedRectRef.current;
    const offsetX = e.clientX - rect.left - rect.width / 2;
    const offsetY = e.clientY - rect.top - rect.height / 2;

    // Clamp inside the media box with 36px margin for the 72px button radius
    const maxX = Math.max(0, rect.width / 2 - 44);
    const maxY = Math.max(0, rect.height / 2 - 44);
    const clampedX = Math.max(-maxX, Math.min(maxX, offsetX));
    const clampedY = Math.max(-maxY, Math.min(maxY, offsetY));

    quickXRef.current(clampedX);
    quickYRef.current(clampedY);
  };

  const handlePointerLeave = () => {
    cachedRectRef.current = null;
    if (quickXRef.current && quickYRef.current) {
      quickXRef.current(0);
      quickYRef.current(0);
    }
  };

  return (
    <button
      ref={buttonRef}
      type="button"
      aria-label={`Play video: ${title}`}
      onClick={() => {
        if (buttonRef.current) {
          onOpen(buttonRef.current);
        }
      }}
      className={`group w-full flex flex-col gap-3 text-left bg-transparent border-0 p-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-3 ${className}`.trim()}
    >
      <div
        ref={mediaBoxRef}
        onPointerEnter={handlePointerEnter}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={posterOnly ? { aspectRatio: `${width} / ${height}` } : undefined}
        className="relative w-full overflow-hidden rounded-[16px]"
      >
        {posterOnly ? (
          <Image
            src={poster || src}
            alt={alt}
            width={width}
            height={height}
            className="w-full h-full object-contain rounded-[16px] border border-line-strong bg-surface"
          />
        ) : (
          <VideoLoop
            src={src}
            poster={poster}
            width={width}
            height={height}
            alt={alt}
          />
        )}

        {/* 72px round Play button */}
        <span
          ref={playBadgeRef}
          aria-hidden="true"
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[72px] h-[72px] rounded-full bg-accent text-accent-ink flex items-center justify-center pointer-events-none select-none transition-transform duration-fast group-hover:scale-105 group-active:scale-95"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
            className="ml-1"
          >
            <polygon points="6,4 20,12 6,20" />
          </svg>
        </span>
      </div>

      {showCaption && (
        <span className="w-full font-text text-ui font-normal text-text line-clamp-2 leading-snug group-hover:text-accent transition-colors duration-fast">
          {title}
        </span>
      )}
    </button>
  );
}
