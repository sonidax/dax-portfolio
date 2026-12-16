"use client";

import { useState, useRef } from "react";
import { homeCopy } from "@/content/copy/home";
import { projectsByChapter } from "@/content/projects";
import { SidewaysShowcase } from "@/components/media/SidewaysShowcase";
import { VideoCard } from "@/components/media/VideoCard";
import { VideoViewer, VideoViewerItem } from "@/components/media/VideoViewer";
import { TransitionLink } from "@/components/layout/TransitionLink";

export function ChapterAds() {
  const { chapterAds } = homeCopy;
  const adsProjects = projectsByChapter("ai-ads");

  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const showcaseItems: VideoViewerItem[] = adsProjects.map((p) => {
    const videoMedia = p.media.find((m) => m.type === "video") || p.cover;
    return {
      slug: p.slug,
      title: p.title,
      type: p.type,
      year: p.year,
      src: videoMedia.src,
      fullSrc: videoMedia.fullSrc,
      poster: videoMedia.poster || p.cover.src,
      width: videoMedia.width,
      height: videoMedia.height,
      alt: videoMedia.alt || p.title,
    };
  });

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

      {/* Sideways video showcase (FR-21 + FR-22) */}
      <div className="w-full -mx-4 sm:-mx-6 md:-mx-12 px-4 sm:px-6 md:px-12">
        <SidewaysShowcase direction="rtl">
          {showcaseItems.map((item, idx) => {
            const isHorizontal = item.width >= item.height;
            return (
              <div
                key={item.slug}
                className={
                  isHorizontal
                    ? "w-[300px] sm:w-[420px] lg:w-[460px]"
                    : "w-[240px] sm:w-[280px]"
                }
              >
                <VideoCard
                  title={item.title}
                  src={item.src}
                  poster={item.poster}
                  width={item.width}
                  height={item.height}
                  alt={item.alt}
                  onOpen={(btnEl) => {
                    triggerRef.current = btnEl;
                    setActiveIndex(idx);
                  }}
                />
              </div>
            );
          })}
        </SidewaysShowcase>
      </div>

      <VideoViewer
        items={showcaseItems}
        activeIndex={activeIndex}
        onClose={() => setActiveIndex(null)}
        onChangeIndex={(idx) => setActiveIndex(idx)}
        triggerRef={triggerRef}
      />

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
