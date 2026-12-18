"use client";

import { useState } from "react";
import { cards } from "@/content/cards";
import { CardSwitcher } from "@/components/three/CardSwitcher";

export interface StaticCardFallbackProps {
  className?: string;
  initialId?: string;
}

export function StaticCardFallback({
  className = "",
  initialId = cards[0]?.id || "insurance",
}: StaticCardFallbackProps) {
  const [activeId, setActiveId] = useState(initialId);
  const activeIndex = cards.findIndex((c) => c.id === activeId);
  const currentCard = cards[activeIndex] || cards[0];

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      const nextIndex = (activeIndex + 1) % cards.length;
      setActiveId(cards[nextIndex].id);
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      const prevIndex = (activeIndex - 1 + cards.length) % cards.length;
      setActiveId(cards[prevIndex].id);
    }
  };

  return (
    <div
      className={`flex flex-col items-center gap-4 w-full max-w-[420px] mx-auto ${className}`.trim()}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      role="region"
      aria-label="Interactive business card showcase"
    >
      {/* Fallback card frame: matches stage proportions with own aspect ratio */}
      <div className="aspect-[1.2/1] w-full rounded-[16px] border border-line-strong bg-transparent flex items-center justify-center p-6 select-none relative overflow-hidden">
        <div
          className="relative max-w-full max-h-full flex items-center justify-center"
          style={{ aspectRatio: `${currentCard.width} / ${currentCard.height}` }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={currentCard.front}
            alt={`${currentCard.label} digital business card, front`}
            width={currentCard.width}
            height={currentCard.height}
            className="max-w-full max-h-full w-auto h-auto object-contain rounded-[16px]"
          />
          {currentCard.liveUrl && (
            <a
              href={currentCard.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open live card"
              className="card-arrow-btn absolute bottom-2 right-2 w-11 h-11 rounded-full bg-accent text-accent-ink flex items-center justify-center focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-3"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <line x1="7" y1="17" x2="17" y2="7" />
                <polyline points="8 7 17 7 17 16" />
              </svg>
            </a>
          )}
        </div>
      </div>

      <CardSwitcher activeId={activeId} onSelect={setActiveId} />
    </div>
  );
}
