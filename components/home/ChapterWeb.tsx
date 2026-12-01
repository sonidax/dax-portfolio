import { homeCopy } from "@/content/copy/home";
import { projectsByChapter } from "@/content/projects";
import { BrowserFrame } from "@/components/media/BrowserFrame";
import { PlaceholderMedia } from "@/components/media/PlaceholderMedia";
import { TransitionLink } from "@/components/layout/TransitionLink";

export function ChapterWeb() {
  const { chapterWeb } = homeCopy;
  const webProjects = projectsByChapter("websites");

  return (
    <section
      id="web"
      data-world="web"
      className="py-24 md:py-32 max-w-[1440px] mx-auto px-4 sm:px-6 md:px-12 border-b border-line flex flex-col gap-10 md:gap-14"
    >
      {/* Chapter header */}
      <div className="flex flex-col gap-3 max-w-3xl">
        <span className="font-text tabular-nums text-small text-muted tracking-wider" aria-hidden="true">
          {chapterWeb.marker}
        </span>
        <h2 className="font-display italic text-h2 md:text-chapter font-normal text-text leading-tight">
          {chapterWeb.title}
        </h2>
        <p className="text-body md:text-statement text-text font-normal leading-relaxed mt-2">
          {chapterWeb.sentence}
        </p>
        <p className="text-ui text-muted">
          {chapterWeb.stackLine}
        </p>
      </div>

      {/* Browser-frame showcase cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
        {webProjects.map((proj) => {
          const displayUrl = proj.liveUrl ? proj.liveUrl.replace(/^https?:\/\//, "") : "daxsoni.com";
          return (
            <BrowserFrame
              key={proj.slug}
              url={displayUrl}
              imageSrc={proj.cover?.src}
              imageAlt={proj.cover?.alt || proj.title}
              className="w-full"
            />
          );
        })}
        {/* Placeholder if fewer than 3 projects */}
        {webProjects.length < 3 && (
          <BrowserFrame url="platform.example.com" className="w-full">
            <PlaceholderMedia
              aspectRatio="w-full h-full"
              label="Placeholder: Corporate web application"
              cursorLabel={chapterWeb.cursorLabel}
            />
          </BrowserFrame>
        )}
      </div>

      {/* Chapter link */}
      <div className="flex items-center justify-start md:justify-end pt-4">
        <TransitionLink
          href="/websites/"
          world="web"
          className="inline-flex items-center text-text underline underline-offset-4 decoration-line-strong hover:decoration-text hover:decoration-2 transition-all duration-fast focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-3"
        >
          {chapterWeb.link}
        </TransitionLink>
      </div>
    </section>
  );
}
