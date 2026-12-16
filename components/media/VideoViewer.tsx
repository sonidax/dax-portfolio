"use client";

import React, { useEffect, useRef, useState } from "react";
import { useSmoothScroll } from "@/components/layout/SmoothScrollProvider";

export const VIDEO_VIEWER_EVENT = "dax-video-viewer-change";

export interface VideoViewerItem {
  slug: string;
  title: string;
  type?: string;
  year?: number;
  src: string;
  fullSrc?: string;
  poster?: string;
  width: number;
  height: number;
  alt: string;
}

export interface VideoViewerProps {
  items: VideoViewerItem[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
  triggerRef?: React.RefObject<HTMLElement | null>;
}

export function VideoViewer({
  items,
  activeIndex,
  onClose,
  onChangeIndex,
  triggerRef,
}: VideoViewerProps) {
  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < items.length;
  const activeItem = isOpen ? items[activeIndex] : null;

  const dialogRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const { stop, start } = useSmoothScroll();

  const [entered, setEntered] = useState(false);

  if (!isOpen && entered) {
    setEntered(false);
  }

  // Sync global viewer open state so background VideoLoops pause
  useEffect(() => {
    if (typeof window === "undefined") return;
    (window as Window & { __daxVideoViewerOpen?: boolean }).__daxVideoViewerOpen = isOpen;
    window.dispatchEvent(new CustomEvent(VIDEO_VIEWER_EVENT, { detail: isOpen }));
  }, [isOpen]);

  // Open animation state (300ms fade + scale from 0.96, disabled in reduced motion)
  useEffect(() => {
    if (!isOpen) return;
    const isReduced =
      document.documentElement.getAttribute("data-motion") === "reduced";
    const frame = requestAnimationFrame(() => setEntered(true));
    if (isReduced) {
      // In reduced motion, transition is "none" so frame immediately shows scale(1) & opacity 1
      return () => cancelAnimationFrame(frame);
    }
    return () => cancelAnimationFrame(frame);
  }, [isOpen]);

  // Scroll lock, focus management, keyboard navigation (Escape, ArrowLeft/Right, Tab trap)
  useEffect(() => {
    if (!isOpen) return;

    const triggerEl = triggerRef?.current || (document.activeElement as HTMLElement | null);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    stop();

    if (closeBtnRef.current) {
      closeBtnRef.current.focus();
    }

    const getFocusableElements = (): HTMLElement[] => {
      if (!dialogRef.current) return [];
      const selectors =
        'a[href], button:not([disabled]), video[controls], [tabindex]:not([tabindex="-1"])';
      return Array.from(dialogRef.current.querySelectorAll<HTMLElement>(selectors)).filter(
        (el) => el.offsetParent !== null
      );
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }

      if (items.length > 1 && e.key === "ArrowLeft") {
        e.preventDefault();
        onChangeIndex((activeIndex! - 1 + items.length) % items.length);
        return;
      }

      if (items.length > 1 && e.key === "ArrowRight") {
        e.preventDefault();
        onChangeIndex((activeIndex! + 1) % items.length);
        return;
      }

      if (e.key === "Tab") {
        const elements = getFocusableElements();
        if (elements.length === 0) return;
        const first = elements[0];
        const last = elements[elements.length - 1];

        if (e.shiftKey) {
          if (document.activeElement === first) {
            e.preventDefault();
            last.focus();
          }
        } else if (document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      start();
      if (triggerEl && typeof triggerEl.focus === "function") {
        triggerEl.focus();
      }
    };
  }, [isOpen, activeIndex, items.length, onClose, onChangeIndex, triggerRef, stop, start]);

  // Play when opened or switched; pause & reset on close/unmount
  useEffect(() => {
    const video = videoRef.current;
    if (!isOpen || !activeItem || !video) return;

    video.currentTime = 0;
    video.play().catch(() => {
      // Browser may block unmuted playback if not triggered by direct gesture
    });

    return () => {
      video.pause();
      video.currentTime = 0;
    };
  }, [isOpen, activeItem]);

  if (!isOpen || !activeItem) return null;

  const videoSrc = activeItem.fullSrc || activeItem.src;
  const isReduced =
    typeof document !== "undefined" &&
    document.documentElement.getAttribute("data-motion") === "reduced";

  const handleClose = () => {
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
    onClose();
  };

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="video-viewer-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          handleClose();
        }
      }}
      style={{
        backgroundColor: "color-mix(in oklch, var(--bg) 92%, transparent)",
        opacity: entered ? 1 : 0,
        transition: isReduced ? "none" : "opacity var(--duration-base) var(--ease-out)",
      }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center p-4 sm:p-8"
    >
      {/* Top Bar: Close */}
      <div className="w-full max-w-5xl flex items-center justify-end pb-4">
        <button
          ref={closeBtnRef}
          type="button"
          onClick={handleClose}
          className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] px-5 text-ui font-medium rounded-pill bg-surface text-text border border-line-strong hover:border-text transition-colors duration-fast focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-3"
        >
          Close
        </button>
      </div>

      {/* Centered Video Stage */}
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          transform: entered ? "scale(1)" : "scale(0.96)",
          transition: isReduced ? "none" : "transform var(--duration-base) var(--ease-out)",
        }}
        className="flex flex-col items-center gap-4 max-w-[90vw]"
      >
        <div
          style={{ aspectRatio: `${activeItem.width} / ${activeItem.height}` }}
          className="max-w-[90vw] max-h-[80vh] w-auto h-auto rounded-[16px] overflow-hidden border border-line-strong bg-surface flex items-center justify-center"
        >
          <video
            ref={videoRef}
            key={videoSrc}
            src={videoSrc}
            poster={activeItem.poster}
            controls
            playsInline
            aria-label={activeItem.alt}
            className="max-w-[90vw] max-h-[80vh] w-full h-full object-contain"
          />
        </div>

        {/* Metadata & Prev/Next Controls */}
        <div className="w-full flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-1">
          <div className="flex flex-col gap-1 min-w-0">
            <h2
              id="video-viewer-title"
              className="font-text text-body font-medium text-text leading-snug"
            >
              {activeItem.title}
            </h2>
            {(activeItem.type || activeItem.year) && (
              <p className="font-text text-small text-muted tabular-nums">
                {[activeItem.type, activeItem.year].filter(Boolean).join(" · ")}
              </p>
            )}
          </div>

          {items.length > 1 && (
            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() =>
                  onChangeIndex((activeIndex! - 1 + items.length) % items.length)
                }
                className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] px-4 text-ui font-medium rounded-pill bg-surface text-text border border-line-strong hover:border-text transition-colors duration-fast focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-3"
              >
                Previous
              </button>
              <button
                type="button"
                onClick={() => onChangeIndex((activeIndex! + 1) % items.length)}
                className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] px-4 text-ui font-medium rounded-pill bg-surface text-text border border-line-strong hover:border-text transition-colors duration-fast focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-3"
              >
                Next
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
