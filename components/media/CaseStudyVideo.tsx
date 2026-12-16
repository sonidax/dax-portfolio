"use client";

import { useState, useRef } from "react";
import { VideoCard } from "@/components/media/VideoCard";
import { VideoViewer, VideoViewerItem } from "@/components/media/VideoViewer";

export interface CaseStudyVideoProps {
  items: VideoViewerItem[];
  initialIndex: number;
}

export function CaseStudyVideo({ items, initialIndex }: CaseStudyVideoProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const item = items[initialIndex];
  if (!item) return null;

  const isHorizontal = item.width >= item.height;

  return (
    <>
      <div className={`mx-auto py-4 sm:py-8 ${isHorizontal ? "max-w-4xl" : "max-w-md"}`}>
        <VideoCard
          title={item.title}
          src={item.src}
          poster={item.poster}
          width={item.width}
          height={item.height}
          alt={item.alt}
          posterOnly
          showCaption={false}
          onOpen={(btnEl) => {
            triggerRef.current = btnEl;
            setActiveIndex(initialIndex);
          }}
        />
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
