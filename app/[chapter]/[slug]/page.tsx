import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { projects, projectBySlug, projectsByChapter } from "@/content/projects";
import { siteConfig, ChapterSlug, World } from "@/content/site";
import { defaultOgImages } from "@/content/copy/seo";
import { WorldSetter } from "@/components/layout/WorldSetter";
import { Button } from "@/components/ui/Button";
import { TextLink } from "@/components/ui/TextLink";
import { TransitionLink } from "@/components/layout/TransitionLink";
import { ResponsiveImage } from "@/components/media/ResponsiveImage";
import { VideoLoop } from "@/components/media/VideoLoop";
import { CaseStudyVideo } from "@/components/media/CaseStudyVideo";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({
    chapter: p.chapter,
    slug: p.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ chapter: string; slug: string }>;
}): Promise<Metadata> {
  const { chapter, slug } = await params;
  const proj = projectBySlug(slug, chapter as ChapterSlug);
  if (!proj) return {};

  const cleanTitle = proj.title.replace(/^\[TODO\]\s*/i, "");
  const title = `${cleanTitle} | Dax Soni`;
  const description =
    (proj.summary && proj.summary.replace(/^\[TODO\]\s*/i, "")) ||
    `${cleanTitle} case study by Dax Soni.`;
  const canonical = `/${proj.chapter}/${proj.slug}/`;

  return {
    title,
    description,
    alternates: {
      canonical,
    },
    openGraph: {
      title,
      description,
      url: canonical,
      images: defaultOgImages,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/og/default.png"],
    },
  };
}

const CHAPTER_WORLDS: Record<ChapterSlug, World> = {
  "ai-ads": "ads",
  websites: "web",
  "digital-cards": "cards",
  trading: "lab",
};

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ chapter: string; slug: string }>;
}) {
  const { chapter, slug } = await params;
  const proj = projectBySlug(slug, chapter as ChapterSlug);

  if (!proj) {
    notFound();
  }

  const chapterInfo = siteConfig.chapters.find((c) => c.slug === proj.chapter);
  const world = CHAPTER_WORLDS[proj.chapter] || "web";

  const chapterProjects = projectsByChapter(proj.chapter);
  const currentIndex = chapterProjects.findIndex((p) => p.slug === proj.slug);
  const nextProject =
    chapterProjects.length > 1
      ? chapterProjects[(currentIndex + 1) % chapterProjects.length]
      : null;

  return (
    <article
      data-world={world}
      className="min-h-screen py-16 sm:py-24 md:py-32"
    >
      <WorldSetter world={world} />

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-12 flex flex-col gap-12 md:gap-16">
        {/* Back Link */}
        <div>
          <TransitionLink
            href={`/${proj.chapter}/`}
            world={world}
            className="inline-flex items-center gap-2 text-ui text-muted hover:text-text transition-colors duration-fast focus-visible:outline-2 focus-visible:outline-accent"
          >
            <span>Back to {chapterInfo?.title || proj.chapter}</span>
          </TransitionLink>
        </div>

        {/* Header: Title and Summary */}
        <header className="flex flex-col gap-6 max-w-4xl border-b border-line pb-10">
          <h1 className="font-display italic text-h2 md:text-chapter font-normal text-text leading-tight">
            {proj.title}
          </h1>

          {proj.summary && (
            <p className="font-text text-statement text-text font-normal leading-relaxed">
              {proj.summary}
            </p>
          )}

          {/* Details Row: Role, Year, Type, Tools */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-4 text-small">
            {proj.role && (
              <div className="flex flex-col gap-1">
                <span className="text-muted font-text tabular-nums uppercase text-[0.75rem]">Role</span>
                <span className="text-text font-medium">{proj.role}</span>
              </div>
            )}
            {proj.year !== undefined && (
              <div className="flex flex-col gap-1">
                <span className="text-muted font-text tabular-nums uppercase text-[0.75rem]">Year</span>
                <span className="font-text tabular-nums text-text">{proj.year}</span>
              </div>
            )}
            <div className="flex flex-col gap-1">
              <span className="text-muted font-text tabular-nums uppercase text-[0.75rem]">Type</span>
              <span className="text-text">{proj.type}</span>
            </div>
            {proj.tools && proj.tools.length > 0 && (
              <div className="flex flex-col gap-1">
                <span className="text-muted font-text tabular-nums uppercase text-[0.75rem]">Tools</span>
                <span className="text-text">{proj.tools.join(", ")}</span>
              </div>
            )}
          </div>
        </header>

        {/* Cover: Full-bleed image, interactive video player, or digital card front & back */}
        {proj.chapter === "ai-ads" ? (
          <section className="w-full" aria-label="Video player">
            <CaseStudyVideo
              items={chapterProjects.map((p) => {
                const v = p.media.find((m) => m.type === "video") || p.cover;
                return {
                  slug: p.slug,
                  title: p.title,
                  type: p.type,
                  year: p.year,
                  src: v.src,
                  fullSrc: v.fullSrc,
                  poster: v.poster || p.cover.src,
                  width: v.width,
                  height: v.height,
                  alt: v.alt || p.title,
                };
              })}
              initialIndex={Math.max(0, currentIndex)}
            />
          </section>
        ) : proj.chapter === "digital-cards" ? (
          <section className="grid grid-cols-1 sm:grid-cols-2 gap-8 items-start" aria-label="Card front and back">
            {(proj.media.length > 0 ? proj.media : [proj.cover]).map((item, idx) => (
              <div
                key={idx}
                className="w-full rounded-[16px] border border-line-strong bg-surface/30 p-6 flex items-center justify-center"
              >
                <div
                  className="w-full max-h-[460px] flex items-center justify-center"
                  style={{ aspectRatio: `${item.width} / ${item.height}` }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.src}
                    alt={item.alt}
                    width={item.width}
                    height={item.height}
                    className="max-w-full max-h-full w-auto h-auto object-contain rounded-[12px]"
                  />
                </div>
              </div>
            ))}
          </section>
        ) : (
          proj.cover && (
            <section className="w-full rounded-[16px] overflow-hidden border border-line bg-surface" aria-label="Cover media">
              {proj.cover.type === "video" ? (
                <div className="max-w-xl mx-auto py-8">
                  <VideoLoop
                    src={proj.cover.src}
                    poster={proj.cover.poster}
                    aspectRatio="aspect-[9/16]"
                    alt={proj.cover.alt}
                  />
                </div>
              ) : (
                <ResponsiveImage
                  src={proj.cover.src}
                  alt={proj.cover.alt}
                  width={proj.cover.width}
                  height={proj.cover.height}
                  aspectRatio="aspect-video"
                  priority
                />
              )}
            </section>
          )
        )}

        {/* Live link action button (if exists) */}
        {proj.liveUrl && (
          <div className="flex items-center gap-4">
            <Button href={proj.liveUrl} external variant="primary">
              {proj.chapter === "digital-cards" ? "Open live card" : "Open live site"}
            </Button>
          </div>
        )}

        {/* Additional Media items */}
        {proj.chapter !== "digital-cards" && proj.media && proj.media.length > 1 && (
          <section className="flex flex-col gap-6 pt-6" aria-label="Project media gallery">
            <h2 className="font-display italic text-h3 text-text font-normal">
              Gallery
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {proj.media.slice(1).map((item, idx) => (
                <div key={idx} className="rounded-[16px] overflow-hidden border border-line bg-surface">
                  {item.type === "video" ? (
                    <VideoLoop
                      src={item.src}
                      poster={item.poster}
                      aspectRatio="aspect-video"
                      alt={item.alt}
                    />
                  ) : (
                    <ResponsiveImage
                      src={item.src}
                      alt={item.alt}
                      width={item.width}
                      height={item.height}
                      aspectRatio="aspect-video"
                    />
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Footer Navigation: Next Project */}
        {nextProject && (
          <footer className="pt-16 mt-8 border-t border-line flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div className="flex flex-col gap-1">
              <span className="text-small text-muted font-text tabular-nums uppercase tracking-wider">
                Next project
              </span>
              <TransitionLink
                href={`/${nextProject.chapter}/${nextProject.slug}/`}
                world={world}
                className="font-display italic text-h3 text-text hover:text-accent transition-colors duration-fast"
              >
                {nextProject.title}
              </TransitionLink>
            </div>

            <TextLink href="/work/">
              See all work
            </TextLink>
          </footer>
        )}
      </div>
    </article>
  );
}
