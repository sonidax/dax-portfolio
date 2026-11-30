import { ChapterSlug } from "@/content/site";

export interface FilterOption {
  id: "all" | ChapterSlug;
  label: string;
}

export const workCopy = {
  title: "Work",
  intro: "Ads, websites, cards, and tools I've built.",
  emptyFilter: "No projects here yet. Try another filter.",
  filters: [
    { id: "all", label: "All" },
    { id: "ai-ads", label: "AI ads and content" },
    { id: "websites", label: "Websites" },
    { id: "digital-cards", label: "Digital cards" },
    { id: "trading", label: "Finance and trading" },
  ] as FilterOption[],
};
