"use client";

import { useState, useRef, useSyncExternalStore } from "react";
import Image from "next/image";
import { homeCopy } from "@/content/copy/home";
import { featuredProjects, Project } from "@/content/projects";
import { TextLink } from "@/components/ui/TextLink";
import { TransitionLink } from "@/components/layout/TransitionLink";

function subscribePointer(callback: () => void) {
  if (typeof window === "undefined") return () => {};
  const mq = window.matchMedia("(pointer: fine)");
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

function getPointerSnapshot() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(pointer: fine)").matches;
}

function getServerPointerSnapshot() {
  return false;
}

export function SelectedWork() {
  const { selectedWork } = homeCopy;
  const projects = featuredProjects();

  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const [cursorPos, setCursorPos] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const isPointerFine = useSyncExternalStore(
    subscribePointer,
    getPointerSnapshot,
    getServerPointerSnapshot
  );
  const containerRef = useRef<HTMLElement>(null);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isPointerFine) return;
    setCursorPos({ x: e.clientX, y: e.clientY });
  };

  return (
    <section
      ref={containerRef}
      id="work"
      data-world="web"
      onMouseMove={handleMouseMove}
      className="py-24 md:py-32 max-w-[1440px] mx-auto px-4 sm:px-6 md:px-12 border-b border-line flex flex-col gap-10 md:gap-14 relative"
    >
      {/* Heading */}
      <div className="flex flex-col gap-2">
        <h2 className="font-display italic text-h2 md:text-chapter font-normal text-text leading-tight">
          {selectedWork.title}
        </h2>
      </div>

      {/* Rows */}
      <div className="border-t border-line flex flex-col" role="list">
        {projects.map((proj, idx) => {
          const numStr = String(idx + 1).padStart(2, "0");

          return (
            <TransitionLink
              key={proj.slug}
              href={`/${proj.chapter}/${proj.slug}/`}
              role="listitem"
              onMouseEnter={() => isPointerFine && setActiveProject(proj)}
              onMouseLeave={() => isPointerFine && setActiveProject(null)}
              className="group py-6 md:py-8 border-b border-line flex items-center justify-between gap-4 transition-colors duration-fast hover:bg-surface/50 px-2 sm:px-4 -mx-2 sm:-mx-4 focus-visible:outline-2 focus-visible:outline-accent"
            >
              <div className="flex items-center gap-6 sm:gap-10 min-w-0 flex-1">
                {/* Number */}
                <span className="font-text tabular-nums text-small text-muted w-6 select-none shrink-0">
                  {numStr}
                </span>

                {/* Title (shifts 8px on hover) */}
                <span className="font-display text-h3 font-medium text-text truncate transition-transform duration-fast group-hover:translate-x-2">
                  {proj.title}
                </span>
              </div>

              <div className="flex items-center gap-8 sm:gap-16 shrink-0">
                {/* Type */}
                <span className="text-small text-muted hidden sm:inline-block">
                  {proj.type}
                </span>

                {/* Year */}
                {proj.year !== undefined && (
                  <span className="font-text tabular-nums text-small text-muted">
                    {proj.year}
                  </span>
                )}
              </div>
            </TransitionLink>
          );
        })}
      </div>

      {/* Floating cover preview following cursor on desktop */}
      {isPointerFine && activeProject && (
        <div
          className="fixed pointer-events-none z-50 w-64 h-40 rounded-[12px] overflow-hidden border border-line-strong bg-surface shadow-2xl transition-opacity duration-fast"
          style={{
            left: cursorPos.x + 20,
            top: cursorPos.y - 70,
            transform: "translate3d(0, 0, 0)",
          }}
          aria-hidden="true"
        >
          {activeProject.cover.type === "image" ? (
            <Image
              src={activeProject.cover.src}
              alt={activeProject.cover.alt}
              fill
              sizes="256px"
              className="object-cover"
              onError={(e) => {
                // If local image does not exist yet, fallback styling
                (e.target as HTMLElement).style.display = "none";
              }}
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center p-4 bg-surface text-center">
              <span className="font-display text-ui text-text font-medium">
                {activeProject.title}
              </span>
              <span className="text-[0.75rem] text-muted mt-1">
                {selectedWork.cursorLabel}
              </span>
            </div>
          )}
        </div>
      )}

      {/* Link under list */}
      <div className="flex items-center justify-start md:justify-end pt-2">
        <TextLink href="/work/">
          {selectedWork.link}
        </TextLink>
      </div>
    </section>
  );
}
