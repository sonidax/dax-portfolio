import type { Metadata } from "next";
import { seoCopy, defaultOgImages } from "@/content/copy/seo";
import { WorkIndex } from "@/components/work/WorkIndex";

export const metadata: Metadata = {
  title: seoCopy.work.title,
  description: seoCopy.work.description,
  alternates: {
    canonical: "/work/",
  },
  openGraph: {
    title: seoCopy.work.title,
    description: seoCopy.work.description,
    url: "/work/",
    images: defaultOgImages,
  },
};

export default function WorkPage() {
  return (
    <div
      data-world="web"
      className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-12 py-16 sm:py-24 md:py-32"
    >
      <WorkIndex />
    </div>
  );
}
