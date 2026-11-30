"use client";

import { cards, CardItem } from "@/content/cards";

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

  return (
    <div className={`flex flex-col items-center gap-2 w-full ${className}`.trim()}>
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

      {/* Demo design label when active card kind is demo */}
      {activeCard.kind === "demo" && (
        <span className="text-small text-muted italic select-none">
          Demo design
        </span>
      )}
    </div>
  );
}
