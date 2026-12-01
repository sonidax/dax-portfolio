"use client";

import { homeCopy } from "@/content/copy/home";
import { projectsByChapter } from "@/content/projects";
import { SidewaysShowcase } from "@/components/media/SidewaysShowcase";
import { VideoLoop } from "@/components/media/VideoLoop";
import { TransitionLink } from "@/components/layout/TransitionLink";

export function ChapterAds() {
  const { chapterAds } = homeCopy;
  const adsProjects = projectsByChapter("ai-ads");

  interface ShowcaseItem {
    id: string;
    src?: string;
    poster?: string;
    label: string;
  }

  // Use projects from content model, or supplement with placeholders to fill 5 showcase cards
  const showcaseItems: ShowcaseItem[] = [
    ...adsProjects.map((p) => ({
      id: p.slug,
      src: p.cover?.src,
      poster: p.cover?.poster,
      label: p.title,
    })),
    { id: "product-showcase", label: "Placeholder: Premium product showcase" },
    { id: "ugc-commercial", label: "Placeholder: UGC commercial ad" },
    { id: "social-creative", label: "Placeholder: Short-form social creative" },
  ].slice(0, 5);

  return (
    <section
      id="ads"
      data-world="ads"
      className="py-24 md:py-32 max-w-[1440px] mx-auto px-4 sm:px-6 md:px-12 border-b border-line flex flex-col gap-10 md:gap-14 overflow-hidden"
    >
      {/* Chapter header */}
      <div className="flex flex-col gap-3 max-w-3xl">
        <span className="font-text tabular-nums text-small text-muted tracking-wider" aria-hidden="true">
          {chapterAds.marker}
        </span>
        <h2 className="font-display italic text-h2 md:text-chapter font-normal text-text leading-tight">
          {chapterAds.title}
        </h2>
        <p className="text-body md:text-statement text-text font-normal leading-relaxed mt-2">
          {chapterAds.sentence}
        </p>
        <p className="text-ui text-muted">
          {chapterAds.smallLine}
        </p>
      </div>

      {/* Sideways video showcase (FR-21) */}
      <div className="w-full -mx-4 sm:-mx-6 md:-mx-12 px-4 sm:px-6 md:px-12">
        <SidewaysShowcase direction="rtl">
          {showcaseItems.map((item) => (
            <div
              key={item.id}
              className="w-[260px] sm:w-[300px] shrink-0 snap-start"
            >
              <VideoLoop
                src={item.src}
                poster={item.poster}
                aspectRatio="aspect-[9/16]"
                cursorLabel={chapterAds.cursorLabel}
                alt={item.label}
              />
            </div>
          ))}
        </SidewaysShowcase>
      </div>

      {/* Chapter link */}
      <div className="flex items-center justify-start md:justify-end pt-4">
        <TransitionLink
          href="/ai-ads/"
          world="ads"
          className="inline-flex items-center text-text underline underline-offset-4 decoration-line-strong hover:decoration-text hover:decoration-2 transition-all duration-fast focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-3"
        >
          {chapterAds.link}
        </TransitionLink>
      </div>
    </section>
  );
}
