import { homeCopy } from "@/content/copy/home";
import { projectsByChapter } from "@/content/projects";
import { PhoneFrame } from "@/components/media/PhoneFrame";
import { PlaceholderMedia } from "@/components/media/PlaceholderMedia";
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

      {/* Row of phone-frame showcase cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 justify-items-center">
        {cardProjects.map((card) => (
          <PhoneFrame
            key={card.slug}
            imageSrc={card.cover?.src}
            imageAlt={card.cover?.alt || card.title}
            className="w-full"
          >
            <PlaceholderMedia
              aspectRatio="w-full h-full"
              label={`Placeholder: ${card.title}`}
            />
          </PhoneFrame>
        ))}
        {/* Additional placeholders to reach 4 items if inventory has 2 */}
        {cardProjects.length < 4 &&
          Array.from({ length: 4 - cardProjects.length }).map((_, idx) => (
            <PhoneFrame key={`card-placeholder-${idx}`} className="w-full">
              <PlaceholderMedia
                aspectRatio="w-full h-full"
                label={`Placeholder: Digital card ${cardProjects.length + idx + 1}`}
              />
            </PhoneFrame>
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
