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
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={currentCard.front}
          alt={`${currentCard.label} digital business card, front`}
          width={currentCard.width}
          height={currentCard.height}
          className="max-w-full max-h-full w-auto h-auto object-contain rounded-[16px]"
        />
      </div>

      <CardSwitcher activeId={activeId} onSelect={setActiveId} />
    </div>
  );
}
