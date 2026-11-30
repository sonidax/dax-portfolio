import { homeCopy } from "@/content/copy/home";
import { BrowserFrame } from "@/components/media/BrowserFrame";
import { PlaceholderMedia } from "@/components/media/PlaceholderMedia";
import { TextLink } from "@/components/ui/TextLink";

const WEB_PROJECTS = [
  { id: "saas-dashboard", url: "dashboard.example.com", label: "Placeholder: SaaS dashboard" },
  { id: "client-ecommerce", url: "store.example.com", label: "Placeholder: Custom web store" },
  { id: "company-platform", url: "platform.example.com", label: "Placeholder: Corporate web application" },
];

export function ChapterWeb() {
  const { chapterWeb } = homeCopy;

  return (
    <section
      id="web"
      data-world="web"
      className="py-24 md:py-32 max-w-[1440px] mx-auto px-4 sm:px-6 md:px-12 border-b border-line flex flex-col gap-10 md:gap-14"
    >
      {/* Chapter header */}
      <div className="flex flex-col gap-3 max-w-3xl">
        <span className="font-mono text-small text-muted tracking-wider" aria-hidden="true">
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

      {/* 3 Browser-frame showcase cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
        {WEB_PROJECTS.map((proj) => (
          <BrowserFrame key={proj.id} url={proj.url} className="w-full">
            <PlaceholderMedia
              aspectRatio="w-full h-full"
              label={proj.label}
              cursorLabel={chapterWeb.cursorLabel}
            />
          </BrowserFrame>
        ))}
      </div>

      {/* Chapter link */}
      <div className="flex items-center justify-start md:justify-end pt-4">
        <TextLink href="/websites/">
          {chapterWeb.link}
        </TextLink>
      </div>
    </section>
  );
}
