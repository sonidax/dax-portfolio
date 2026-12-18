"use client";

import { useState } from "react";
import { workCopy, FilterOption } from "@/content/copy/work";
import { projects } from "@/content/projects";
import { TransitionLink } from "@/components/layout/TransitionLink";

export function WorkIndex() {
  const [selectedFilter, setSelectedFilter] = useState<string>("all");

  const filteredProjects =
    selectedFilter === "all"
      ? projects
      : projects.filter((p) => p.chapter === selectedFilter);

  return (
    <div className="flex flex-col gap-12 md:gap-16">
      {/* Header */}
      <header className="flex flex-col gap-4 max-w-2xl">
        <h1 className="font-display italic text-h2 md:text-chapter font-normal text-text leading-tight">
          {workCopy.title}
        </h1>
        <p className="font-text text-statement text-muted font-normal leading-relaxed">
          {workCopy.intro}
        </p>
      </header>

      {/* Filter Buttons */}
      <div
        role="group"
        aria-label="Filter projects by category"
        className="flex flex-wrap items-center gap-2 sm:gap-3"
      >
        {workCopy.filters.map((f: FilterOption) => {
          const isActive = selectedFilter === f.id;
          return (
            <button
              key={f.id}
              type="button"
              aria-pressed={isActive}
              onClick={() => setSelectedFilter(f.id)}
              className={`px-4 sm:px-5 py-2 rounded-pill text-small font-medium transition-colors duration-fast focus-visible:outline-2 focus-visible:outline-accent ${
                isActive
                  ? "bg-accent text-accent-ink"
                  : "bg-surface text-muted hover:text-text border border-line hover:border-line-strong"
              }`}
            >
              {f.label}
            </button>
          );
        })}
      </div>

      {/* Projects List */}
      <div className="border-t border-line flex flex-col" role="list">
        {filteredProjects.length === 0 ? (
          <div className="py-16 text-center text-muted text-body">
            {workCopy.emptyFilter}
          </div>
        ) : (
          filteredProjects.map((proj, idx) => {
            const numStr = String(idx + 1).padStart(2, "0");

            return (
              <TransitionLink
                key={proj.slug}
                href={`/${proj.chapter}/${proj.slug}/`}
                role="listitem"
                className="group py-6 md:py-8 border-b border-line flex items-center justify-between gap-4 transition-colors duration-fast hover:bg-surface/50 px-2 sm:px-4 -mx-2 sm:-mx-4 focus-visible:outline-2 focus-visible:outline-accent"
              >
                <div className="flex items-center gap-6 sm:gap-10 min-w-0 flex-1">
                  <span className="font-text tabular-nums text-small text-muted w-6 select-none shrink-0">
                    {numStr}
                  </span>
                  <span className="font-display text-h3 font-medium text-text truncate transition-transform duration-fast group-hover:translate-x-2">
                    {proj.title}
                  </span>
                </div>

                <div className="flex items-center gap-8 sm:gap-16 shrink-0">
                  <span className="text-small text-muted hidden sm:inline-block">
                    {proj.type}
                  </span>
                  {proj.year !== undefined && (
                    <span className="font-text tabular-nums text-small text-muted">
                      {proj.year}
                    </span>
                  )}
                </div>
              </TransitionLink>
            );
          })
        )}
      </div>
    </div>
  );
}
