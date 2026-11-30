import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { siteConfig } from "@/content/site";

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
  const chap = siteConfig.chapters.find((c) => c.slug === chapter);
  if (!chap) return {};

  return {
    title: `${chap.title} | Dax Soni`,
    description: `Projects and case studies in ${chap.title}.`,
  };
}

export default async function ChapterPage({
  params,
}: {
  params: Promise<{ chapter: string }>;
}) {
  const { chapter } = await params;
  const chap = siteConfig.chapters.find((c) => c.slug === chapter);

  if (!chap) {
    notFound();
  }

  return (
    <div
      data-world={chap.world}
      className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-12 py-24 sm:py-32"
    >
      <h1 className="font-display text-4xl sm:text-5xl md:text-6xl text-text italic">
        {chap.title}
      </h1>
    </div>
  );
}
