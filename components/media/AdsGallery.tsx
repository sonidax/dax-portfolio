"use client";

import { useState, useRef } from "react";
import { SidewaysShowcase } from "@/components/media/SidewaysShowcase";
import { VideoCard } from "@/components/media/VideoCard";
import { VideoViewer, VideoViewerItem } from "@/components/media/VideoViewer";

export interface AdsGalleryProps {
  items: VideoViewerItem[];
}

export function AdsGallery({ items }: AdsGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  return (
    <>
      <div className="w-full -mx-4 sm:-mx-6 md:-mx-12 px-4 sm:px-6 md:px-12">
        <SidewaysShowcase direction="rtl">
          {items.map((item, idx) => {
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
        items={items}
        activeIndex={activeIndex}
        onClose={() => setActiveIndex(null)}
        onChangeIndex={(idx) => setActiveIndex(idx)}
        triggerRef={triggerRef}
      />
    </>
  );
}
