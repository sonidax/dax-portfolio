import { homeCopy } from "@/content/copy/home";
import { PhoneFrame } from "@/components/media/PhoneFrame";
import { PlaceholderMedia } from "@/components/media/PlaceholderMedia";
import { Button } from "@/components/ui/Button";
import { TextLink } from "@/components/ui/TextLink";

const CARD_ITEMS = [
  { id: "exec-card", label: "Placeholder: Executive card" },
  { id: "creator-card", label: "Placeholder: Creator card" },
  { id: "consultant-card", label: "Placeholder: Consultant card" },
  { id: "agency-card", label: "Placeholder: Studio card" },
];

export function ChapterCards() {
  const { chapterCards } = homeCopy;

  return (
    <section
      id="cards"
      data-world="cards"
      className="py-24 md:py-32 max-w-[1440px] mx-auto px-4 sm:px-6 md:px-12 border-b border-line flex flex-col gap-10 md:gap-14"
    >
      {/* Chapter header */}
      <div className="flex flex-col gap-3 max-w-3xl">
        <span className="font-mono text-small text-muted tracking-wider" aria-hidden="true">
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
        {CARD_ITEMS.map((card) => (
          <PhoneFrame key={card.id} className="w-full">
            <PlaceholderMedia
              aspectRatio="w-full h-full"
              label={card.label}
            />
          </PhoneFrame>
        ))}
      </div>

      {/* Chapter actions */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-4">
        <Button href="/contact" variant="primary">
          {chapterCards.getCardButton}
        </Button>
        <TextLink href="/digital-cards/">
          {chapterCards.link}
        </TextLink>
      </div>
    </section>
  );
}
