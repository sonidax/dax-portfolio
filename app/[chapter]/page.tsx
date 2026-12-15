import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { siteConfig, ChapterSlug } from "@/content/site";
import { chaptersCopy, sharedChaptersCopy } from "@/content/copy/chapters";
import { seoCopy, defaultOgImages } from "@/content/copy/seo";
import { projectsByChapter } from "@/content/projects";
import { Button } from "@/components/ui/Button";
import { TextLink } from "@/components/ui/TextLink";
import { TransitionLink } from "@/components/layout/TransitionLink";
import { WorldSetter } from "@/components/layout/WorldSetter";
import { SidewaysShowcase } from "@/components/media/SidewaysShowcase";
import { VideoLoop } from "@/components/media/VideoLoop";
import { BrowserFrame } from "@/components/media/BrowserFrame";
import { PhoneFrame } from "@/components/media/PhoneFrame";
import { PlaceholderMedia } from "@/components/media/PlaceholderMedia";
import { TrendlineDemo } from "@/components/trading/TrendlineDemo";

export const dynamicParams = false;

export function generateStaticParams() {
  return siteConfig.chapters.map((chap) => ({
    chapter: chap.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ chapter: string }>;
}): Promise<Metadata> {
  const { chapter } = await params;
  const seo = seoCopy.chapters[chapter as ChapterSlug];
  if (!seo) return {};

  return {
    title: seo.title,
    description: seo.description,
    alternates: {
      canonical: `/${chapter}/`,
    },
    openGraph: {
      title: seo.title,
      description: seo.description,
      url: `/${chapter}/`,
      images: defaultOgImages,
    },
    twitter: {
      card: "summary_large_image",
      title: seo.title,
      description: seo.description,
      images: ["/og/default.png"],
    },
  };
}

export default async function ChapterPage({
  params,
}: {
  params: Promise<{ chapter: string }>;
}) {
  const { chapter } = await params;
  const copy = chaptersCopy[chapter as ChapterSlug];

  if (!copy) {
    notFound();
  }

  const projects = projectsByChapter(copy.slug);
  const otherChapters = siteConfig.chapters.filter((c) => c.slug !== copy.slug);

  return (
    <article
      data-world={copy.world}
      className="min-h-screen py-16 sm:py-24 md:py-32"
    >
      <WorldSetter world={copy.world} />

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-12 flex flex-col gap-16 md:gap-24">
        {/* Chapter Header */}
        <header className="flex flex-col gap-6 max-w-4xl border-b border-line pb-12 md:pb-16">
          <h1 className="font-display italic text-h2 md:text-chapter font-normal text-text leading-tight">
            {copy.title}
          </h1>

          <p className="font-text text-statement text-text font-normal leading-relaxed">
            {copy.intro}
          </p>

          {copy.stackLine && (
            <p className="text-ui text-muted">
              {copy.stackLine}
            </p>
          )}

          {copy.instagramLine && (
            <p className="text-ui text-muted">
              {copy.instagramLine}
            </p>
          )}

          {/* What I make / What I build */}
          <div className="flex flex-col gap-3 pt-4">
            <span className="text-ui text-text font-medium">
              {copy.whatIMakeTitle}:
            </span>
            <ul className="flex flex-wrap gap-2 text-small text-muted" aria-label={copy.whatIMakeTitle}>
              {copy.whatIMake.map((item, idx) => (
                <li key={item} className="flex items-center gap-2">
                  <span>{item}</span>
                  {idx < copy.whatIMake.length - 1 && (
                    <span aria-hidden="true" className="select-none">•</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </header>

        {/* Chapter Gallery (only this chapter) */}
        <section className="flex flex-col gap-8 md:gap-12" aria-labelledby="gallery-heading">
          <h2 id="gallery-heading" className="font-display italic text-h3 text-text font-normal">
            {sharedChaptersCopy.galleryHeading}
          </h2>

          {projects.length === 0 ? (
            <p className="text-muted text-body">{sharedChaptersCopy.emptyGallery}</p>
          ) : (
            <>
              {/* 1. AI Ads Gallery: Sideways Showcase (FR-21) */}
              {copy.slug === "ai-ads" && (
                <div className="w-full -mx-4 sm:-mx-6 md:-mx-12 px-4 sm:px-6 md:px-12">
                  <SidewaysShowcase direction="rtl">
                    {projects.map((proj) => {
                      const videoMedia =
                        proj.media.find((m) => m.type === "video") || proj.cover;
                      const isHorizontal = videoMedia.width >= videoMedia.height;
                      return (
                        <Link
                          key={proj.slug}
                          href={`/ai-ads/${proj.slug}/`}
                          className={`group ${
                            isHorizontal
                              ? "w-[300px] sm:w-[440px]"
                              : "w-[260px] sm:w-[320px]"
                          } shrink-0 snap-start flex flex-col gap-3 focus-visible:outline-2 focus-visible:outline-accent`}
                        >
                          <VideoLoop
                            src={videoMedia.src}
                            poster={videoMedia.poster || proj.cover.src}
                            width={videoMedia.width}
                            height={videoMedia.height}
                            cursorLabel="Play"
                            alt={videoMedia.alt || proj.title}
                          />
                          <span className="font-display text-ui font-medium text-text group-hover:text-accent transition-colors duration-fast">
                            {proj.title}
                          </span>
                        </Link>
                      );
                    })}
                  </SidewaysShowcase>
                </div>
              )}

              {/* 2. Websites Gallery: Browser Frame Grid */}
              {copy.slug === "websites" && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {projects.map((proj) => {
                    const displayUrl = proj.liveUrl
                      ? proj.liveUrl.replace(/^https?:\/\//, "")
                      : "daxsoni.com";

                    return (
                      <div key={proj.slug} className="flex flex-col gap-4">
                        <Link
                          href={`/websites/${proj.slug}/`}
                          className="group focus-visible:outline-2 focus-visible:outline-accent"
                        >
                          <BrowserFrame
                            url={displayUrl}
                            imageSrc={proj.cover?.src}
                            imageAlt={proj.cover?.alt || proj.title}
                          />
                        </Link>
                        <div className="flex items-center justify-between gap-4 pt-1">
                          <Link
                            href={`/websites/${proj.slug}/`}
                            className="font-display text-ui font-medium text-text hover:text-accent transition-colors duration-fast"
                          >
                            {proj.title}
                          </Link>
                          {proj.liveUrl && (
                            <TextLink href={proj.liveUrl} external className="text-small">
                              Open live
                            </TextLink>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* 3. Digital Cards Gallery: Phone Frame Row */}
              {copy.slug === "digital-cards" && (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 justify-items-center">
                  {projects.map((proj) => (
                    <div key={proj.slug} className="flex flex-col items-center gap-4 w-full">
                      <Link
                        href={`/digital-cards/${proj.slug}/`}
                        className="w-full flex justify-center focus-visible:outline-2 focus-visible:outline-accent"
                      >
                        <PhoneFrame
                          imageSrc={proj.cover?.src}
                          imageAlt={proj.cover?.alt || proj.title}
                          className="w-full"
                        >
                          <PlaceholderMedia
                            aspectRatio="w-full h-full"
                            label={proj.title}
                          />
                        </PhoneFrame>
                      </Link>
                      <div className="flex flex-col items-center gap-2 text-center w-full">
                        <span className="font-display text-ui font-medium text-text">
                          {proj.title}
                        </span>
                        {proj.kind === "demo" && (
                          <span className="text-[0.75rem] text-muted">
                            Demo design
                          </span>
                        )}
                        <Button
                          href={proj.liveUrl || `/digital-cards/${proj.slug}/`}
                          external={Boolean(proj.liveUrl)}
                          variant="secondary"
                          className="text-small min-h-[38px] px-4 mt-1"
                        >
                          Open live card
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* 4. Trading Gallery: Trendline Demo + screenshots */}
              {copy.slug === "trading" && (
                <div className="flex flex-col gap-12">
                  <div className="flex justify-center w-full">
                    <TrendlineDemo className="w-full max-w-3xl" />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
                    {projects.map((proj) => (
                      <div key={proj.slug} className="flex flex-col gap-4">
                        <Link
                          href={`/trading/${proj.slug}/`}
                          className="group focus-visible:outline-2 focus-visible:outline-accent"
                        >
                          <BrowserFrame
                            url="tradingview.com"
                            imageSrc={proj.cover?.src}
                            imageAlt={proj.cover?.alt || proj.title}
                          >
                            <PlaceholderMedia
                              aspectRatio="aspect-[16/10]"
                              label={proj.title}
                            />
                          </BrowserFrame>
                        </Link>
                        <Link
                          href={`/trading/${proj.slug}/`}
                          className="font-display text-ui font-medium text-text hover:text-accent transition-colors duration-fast"
                        >
                          {proj.title}
                        </Link>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </section>

        {/* Call to action band */}
        <section className="py-12 md:py-16 border-y border-line flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <h2 className="font-display italic text-h3 md:text-h2 text-text font-normal">
            {copy.ctaHeadline}
          </h2>
          <Button href="/contact" variant="primary">
            {copy.ctaButton}
          </Button>
        </section>

        {/* Also see row (TransitionLink to other 3 chapters) */}
        <section className="flex flex-col gap-6" aria-labelledby="also-see-heading">
          <h2 id="also-see-heading" className="text-small uppercase tracking-wider text-muted font-text tabular-nums">
            {sharedChaptersCopy.alsoSeeHeading}
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {otherChapters.map((other) => (
              <TransitionLink
                key={other.slug}
                href={`/${other.slug}/`}
                world={other.world}
                className="group p-6 rounded-[16px] border border-line bg-surface hover:border-line-strong transition-colors duration-fast flex flex-col justify-between min-h-[140px] focus-visible:outline-2 focus-visible:outline-accent"
              >
                <span className="font-display italic text-h3 text-text group-hover:text-accent transition-colors duration-fast">
                  {other.title}
                </span>
                <span className="text-small text-muted flex items-center gap-1 mt-4">
                  Explore chapter
                </span>
              </TransitionLink>
            ))}
          </div>
        </section>
      </div>
    </article>
  );
}
