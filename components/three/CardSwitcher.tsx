"use client";

import { cards, CardItem } from "@/content/cards";
import { TextLink } from "@/components/ui/TextLink";

export interface CardSwitcherProps {
  activeId: string;
  onSelect: (id: string) => void;
  className?: string;
}

export function CardSwitcher({
  activeId,
  onSelect,
  className = "",
}: CardSwitcherProps) {
  const activeCard = cards.find((c) => c.id === activeId) || cards[0];
  const kindLabel =
    activeCard.kind === "demo" ? "Demo design" : "Real client card";

  return (
    <div className={`flex flex-col items-center gap-3 w-full ${className}`.trim()}>
      {/* Switcher Buttons */}
      <div
        role="tablist"
        aria-label="Switch business cards"
        className="flex flex-wrap items-center justify-center gap-2 select-none"
      >
        {cards.map((card: CardItem, idx: number) => {
          const isActive = card.id === activeId;
          const displayLabel =
            card.label !== "TODO"
              ? card.label
              : `Card ${String.fromCharCode(65 + idx)}`;

          return (
            <button
              key={card.id}
              role="tab"
              aria-selected={isActive}
              aria-label={`Select ${displayLabel}`}
              onClick={() => onSelect(card.id)}
              className={`min-h-[44px] min-w-[44px] px-3.5 py-1.5 text-ui rounded-pill border transition-colors duration-fast focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-3 cursor-pointer select-none ${
                isActive
                  ? "bg-accent text-accent-ink border-accent font-medium"
                  : "bg-surface text-muted border-line hover:border-line-strong hover:text-text"
              }`}
            >
              {displayLabel}
            </button>
          );
        })}
      </div>

      {/* Card label and kind (two lines, no middle dot) */}
      <div className="flex flex-col items-center text-small text-muted text-center select-none">
        <span>{activeCard.label}</span>
        {activeCard.label !== kindLabel && <span>{kindLabel}</span>}
      </div>

      {/* Keyboard and screen-reader accessible live link */}
      {activeCard.liveUrl && (
        <TextLink href={activeCard.liveUrl} external className="text-small">
          Open live card
        </TextLink>
      )}
    </div>
  );
}
