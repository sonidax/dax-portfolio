import type { Metadata } from "next";
import { workCopy } from "@/content/copy/work";
import { WorkIndex } from "@/components/work/WorkIndex";

export const metadata: Metadata = {
  title: `${workCopy.title} | Dax Soni`,
  description: workCopy.intro,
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
