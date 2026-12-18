"use client";

import Link from "next/link";
import { homeCopy } from "@/content/copy/home";
import { projectsByChapter } from "@/content/projects";
import { Button } from "@/components/ui/Button";
import { TransitionLink } from "@/components/layout/TransitionLink";

export function ChapterCards() {
  const { chapterCards } = homeCopy;
  const cardProjects = projectsByChapter("digital-cards");

  return (
    <section
      id="cards"
      data-world="cards"
      className="py-24 md:py-32 max-w-[1440px] mx-auto px-4 sm:px-6 md:px-12 border-b border-line flex flex-col gap-10 md:gap-14"
    >
      {/* Chapter header */}
      <div className="flex flex-col gap-3 max-w-3xl">
        <span className="font-text tabular-nums text-small text-muted tracking-wider" aria-hidden="true">
          {chapterCards.marker}
        </span>
        <h2 className="font-display italic text-h2 md:text-chapter font-normal text-text leading-tight">
          {chapterCards.title}
        </h2>
        <p className="text-body md:text-statement text-text font-normal leading-relaxed mt-2">
          {chapterCards.sentence}
        </p>
        <p className="text-ui text-muted">
          {chapterCards.smallLine}
        </p>
        <p className="text-ui text-muted">
          {chapterCards.instagramLine}
        </p>
      </div>

      {/* Digital cards gallery: plain rounded frames at each card's own aspect ratio */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-end">
        {cardProjects.map((card) => (
          <div key={card.slug} className="flex flex-col items-start gap-4 w-full">
            <div className="relative w-full max-w-[420px] rounded-[16px] border border-line-strong bg-surface/30 p-4 flex items-center justify-center">
              <Link
                href={`/digital-cards/${card.slug}/`}
                className="w-full flex items-center justify-center rounded-[12px] focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-3"
              >
                <div
                  className="w-full max-h-[380px] flex items-center justify-center"
                  style={{ aspectRatio: `${card.cover.width} / ${card.cover.height}` }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={card.cover.src}
                    alt={card.cover.alt}
                    width={card.cover.width}
                    height={card.cover.height}
                    className="max-w-full max-h-full w-auto h-auto object-contain rounded-[12px]"
                  />
                </div>
              </Link>

              {card.liveUrl && (
                <button
                  type="button"
                  aria-label="Open live card"
                  onClick={(e) => {
                    e.stopPropagation();
                    window.open(card.liveUrl, "_blank", "noopener,noreferrer");
                  }}
                  className="card-arrow-btn absolute bottom-3 right-3 z-10 w-11 h-11 rounded-full bg-accent text-accent-ink flex items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-3"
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
                </button>
              )}
            </div>

            <div className="flex flex-col items-start gap-2">
              <Link
                href={`/digital-cards/${card.slug}/`}
                className="font-display text-ui font-medium text-text hover:text-accent transition-colors duration-fast"
              >
                {card.title}
              </Link>
              {card.liveUrl && (
                <Button
                  href={card.liveUrl}
                  external
                  variant="secondary"
                  className="text-small min-h-[44px] px-5"
                >
                  Open live card
                </Button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Chapter actions */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-4">
        <Button href="/contact" variant="primary">
          {chapterCards.getCardButton}
        </Button>
        <TransitionLink
          href="/digital-cards/"
          world="cards"
          className="inline-flex items-center text-text underline underline-offset-4 decoration-line-strong hover:decoration-text hover:decoration-2 transition-all duration-fast focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-3"
        >
          {chapterCards.link}
        </TransitionLink>
      </div>
    </section>
  );
}
