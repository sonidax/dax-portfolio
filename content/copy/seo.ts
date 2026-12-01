import { ChapterSlug } from "@/content/site";

export interface SeoEntry {
  title: string;
  description: string;
}

export const defaultOgImages = [
  {
    url: "/og/default.png",
    width: 1200,
    height: 630,
    alt: "DAX SONI — Websites, AI ads, and digital cards, built on purpose.",
  },
];

export const seoCopy = {
  home: {
    title: "Dax Soni | Websites, AI ads and digital business cards",
    description:
      "Dax Soni is the founder of Vertex360, a digital studio in Ahmedabad. Websites, AI ad creatives, digital business cards, and trading tools.",
  },
  work: {
    title: "Work | Dax Soni",
    description:
      "AI ads, websites, digital business cards, and trading tools built by Dax Soni, founder of Vertex360.",
  },
  about: {
    title: "About | Dax Soni",
    description:
      "Dax Soni is a web developer and AI content creator in Ahmedabad, India, and founder of Vertex360.",
  },
  contact: {
    title: "Start a project | Dax Soni",
    description:
      "Tell Dax Soni about your website, AI ad, or digital business card project.",
  },
  privacy: {
    title: "Privacy | Dax Soni",
    description: "Privacy policy and data note for Dax Soni portfolio.",
  },
  chapters: {
    "ai-ads": {
      title: "AI ads and content | Dax Soni",
      description:
        "AI-powered commercial ads, UGC-style videos, product showcases, and short-form content by Dax Soni of Vertex360.",
    },
    websites: {
      title: "Websites and web apps | Dax Soni",
      description:
        "Custom websites, dashboards, and SaaS products built with React, TypeScript, and PHP/MySQL by Dax Soni in Ahmedabad.",
    },
    "digital-cards": {
      title: "Digital business cards | Dax Soni",
      description:
        "Hosted, mobile-first digital business cards that make networking effortless, built by Dax Soni of Vertex360.",
    },
    trading: {
      title: "Finance and trading systems | Dax Soni",
      description:
        "Trading and automation tools by Dax Soni, including a TradingView and MCP system for chart analysis.",
    },
  } satisfies Record<ChapterSlug, SeoEntry>,
} as const;
