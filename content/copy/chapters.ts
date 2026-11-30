import { ChapterSlug, World } from "@/content/site";

export interface ChapterCopy {
  slug: ChapterSlug;
  world: World;
  title: string;
  intro: string;
  stackLine?: string;
  instagramLine?: string;
  whatIMakeTitle: string;
  whatIMake: string[];
  ctaHeadline: string;
  ctaButton: string;
}

export const sharedChaptersCopy = {
  galleryHeading: "Projects",
  alsoSeeHeading: "Also see",
  emptyGallery: "No projects here yet.",
};

export const chaptersCopy: Record<ChapterSlug, ChapterCopy> = {
  "ai-ads": {
    slug: "ai-ads",
    world: "ads",
    title: "AI ads and content",
    intro:
      "I make AI-powered commercial ads, UGC-style videos, product showcases, social media creatives, and short-form content. The goal is not just speed. It is visuals that look premium, communicate clearly, and help a business stand out.",
    whatIMakeTitle: "What I make",
    whatIMake: [
      "Commercial ads",
      "UGC-style videos",
      "Product showcases",
      "Social media creatives",
      "Short-form content",
    ],
    ctaHeadline: "Want ads like these?",
    ctaButton: "Start a project",
  },
  websites: {
    slug: "websites",
    world: "web",
    title: "Websites and web apps",
    intro:
      "I build custom websites and web applications for speed, trust, and conversion, from business websites and portfolios to dashboards and SaaS products.",
    stackLine: "React, TypeScript, PHP and MySQL, deployed on Vercel.",
    whatIMakeTitle: "What I make",
    whatIMake: [
      "Business websites",
      "Portfolios",
      "Dashboards",
      "SaaS products",
    ],
    ctaHeadline: "Need a website or web app?",
    ctaButton: "Start a project",
  },
  "digital-cards": {
    slug: "digital-cards",
    world: "cards",
    title: "Digital business cards",
    intro:
      "A digital business card is a hosted, mobile-first page that holds your details, links, and services. It makes networking effortless: one link shares everything.",
    instagramLine:
      "I also help businesses manage their Instagram with content strategy, reels, posts, and creative assets built around business goals.",
    whatIMakeTitle: "What I make",
    whatIMake: [
      "Hosted digital cards",
      "Instagram content strategy",
      "Reels and posts",
    ],
    ctaHeadline: "Want a digital card of your own?",
    ctaButton: "Start a project",
  },
  trading: {
    slug: "trading",
    world: "lab",
    title: "Finance and trading systems",
    intro:
      "I build trading and automation tools. My current project connects TradingView and MCP to run chart analysis and draw trendlines from simple commands.",
    whatIMakeTitle: "What I build",
    whatIMake: [
      "Chart-analysis tools",
      "Algorithmic trading systems",
      "Indicators in Pine Script",
    ],
    ctaHeadline: "Want a tool like this?",
    ctaButton: "Start a project",
  },
};
