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
  initialId = cards[0]?.id || "card-a",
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

  const displayLabel =
    currentCard.label !== "TODO"
      ? currentCard.label
      : `Card ${String.fromCharCode(65 + activeIndex)}`;

  return (
    <div
      className={`flex flex-col items-center gap-4 w-full max-w-[420px] mx-auto ${className}`.trim()}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      role="region"
      aria-label="Interactive business card showcase"
    >
      {/* Fallback card frame: ratio 1.586 : 1 */}
      <div className="aspect-[1.586/1] w-full rounded-[16px] border border-line-strong bg-accent/20 flex flex-col items-center justify-center p-6 text-center select-none shadow-sm relative overflow-hidden transition-colors duration-fast">
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-accent/10 p-4">
          <span className="font-display text-2xl md:text-3xl text-text font-bold tracking-wider">
            Placeholder
          </span>
          <span className="text-small text-muted mt-2">
            {displayLabel}
          </span>
        </div>
      </div>

      <CardSwitcher activeId={activeId} onSelect={setActiveId} />
    </div>
  );
}
