export type Chapter = 'ai-ads' | 'websites' | 'digital-cards' | 'trading';

export type MediaRef = {
  type: 'video' | 'image';
  src: string;            // e.g. /media/ai-ads/royal-collection.mp4
  poster?: string;        // required for video
  width: number;
  height: number;
  alt: string;            // required
  blurDataURL?: string;
};

export type Project = {
  slug: string;           // "royal-collection"
  chapter: Chapter;
  title: string;
  type: string;           // "AI ad", "Website", "Digital card", ...
  year: number;
  summary: string;        // Dax's 2–3 lines
  role?: string;
  tools?: string[];
  cover: MediaRef;
  media: MediaRef[];
  liveUrl?: string;
  kind?: 'real' | 'demo'; // cards only; "demo" shows the Demo design label
  featured?: boolean;     // shows in Home "Selected work"
  order: number;
};

export const projects: Project[] = [
  // AI ads and content
  {
    slug: "royal-collection",
    chapter: "ai-ads",
    title: "[TODO] Royal Collection Jewellery Ad",
    type: "AI ad",
    year: 2026,
    summary: "",
    tools: [],
    cover: {
      type: "video",
      src: "/media/ai-ads/royal-collection.mp4",
      poster: "/media/ai-ads/royal-collection-poster.webp",
      width: 1080,
      height: 1920,
      alt: "Royal Collection jewellery commercial ad",
    },
    media: [
      {
        type: "video",
        src: "/media/ai-ads/royal-collection.mp4",
        poster: "/media/ai-ads/royal-collection-poster.webp",
        width: 1080,
        height: 1920,
        alt: "Royal Collection jewellery commercial ad",
      },
    ],
    featured: true,
    order: 1,
  },
  {
    slug: "on-camera-ai",
    chapter: "ai-ads",
    title: "[TODO] On-Camera AI Presentation",
    type: "AI ad",
    year: 2026,
    summary: "",
    tools: [],
    cover: {
      type: "video",
      src: "/media/ai-ads/on-camera-ai.mp4",
      poster: "/media/ai-ads/on-camera-ai-poster.webp",
      width: 1080,
      height: 1920,
      alt: "On-camera AI video presentation",
    },
    media: [
      {
        type: "video",
        src: "/media/ai-ads/on-camera-ai.mp4",
        poster: "/media/ai-ads/on-camera-ai-poster.webp",
        width: 1080,
        height: 1920,
        alt: "On-camera AI video presentation",
      },
    ],
    featured: false,
    order: 2,
  },

  // Websites and web apps
  {
    slug: "business-platform",
    chapter: "websites",
    title: "[TODO] Client Web Platform",
    type: "Website",
    year: 2026,
    summary: "",
    tools: ["React", "TypeScript", "Vercel"],
    cover: {
      type: "image",
      src: "/media/websites/business-platform.webp",
      width: 1920,
      height: 1080,
      alt: "Client web platform interface",
    },
    media: [
      {
        type: "image",
        src: "/media/websites/business-platform.webp",
        width: 1920,
        height: 1080,
        alt: "Client web platform interface",
      },
    ],
    liveUrl: "https://example.com",
    featured: true,
    order: 3,
  },
  {
    slug: "saas-dashboard",
    chapter: "websites",
    title: "[TODO] Custom SaaS Dashboard",
    type: "Web app",
    year: 2025,
    summary: "",
    tools: ["React", "TypeScript", "MySQL"],
    cover: {
      type: "image",
      src: "/media/websites/saas-dashboard.webp",
      width: 1920,
      height: 1080,
      alt: "Custom SaaS analytics dashboard",
    },
    media: [
      {
        type: "image",
        src: "/media/websites/saas-dashboard.webp",
        width: 1920,
        height: 1080,
        alt: "Custom SaaS analytics dashboard",
      },
    ],
    liveUrl: "https://example.com/dashboard",
    featured: true,
    order: 4,
  },

  // Digital business cards
  {
    slug: "executive-card",
    chapter: "digital-cards",
    title: "[TODO] Executive Digital Card",
    type: "Digital card",
    year: 2025,
    summary: "",
    tools: [],
    cover: {
      type: "image",
      src: "/media/digital-cards/executive-card.webp",
      width: 800,
      height: 1200,
      alt: "Executive digital business card",
    },
    media: [
      {
        type: "image",
        src: "/media/digital-cards/executive-card.webp",
        width: 800,
        height: 1200,
        alt: "Executive digital business card",
      },
    ],
    kind: "real",
    featured: true,
    order: 5,
  },
  {
    slug: "consultant-card",
    chapter: "digital-cards",
    title: "[TODO] Consultant Demo Card",
    type: "Digital card",
    year: 2025,
    summary: "",
    tools: [],
    cover: {
      type: "image",
      src: "/media/digital-cards/consultant-card.webp",
      width: 800,
      height: 1200,
      alt: "Consultant digital business card design",
    },
    media: [
      {
        type: "image",
        src: "/media/digital-cards/consultant-card.webp",
        width: 800,
        height: 1200,
        alt: "Consultant digital business card design",
      },
    ],
    kind: "demo",
    featured: false,
    order: 6,
  },

  // Finance and trading
  {
    slug: "tradingview-mcp",
    chapter: "trading",
    title: "[TODO] TradingView MCP Trading System",
    type: "Trading system",
    year: 2026,
    summary: "",
    tools: ["Pine Script", "MCP", "Python"],
    cover: {
      type: "image",
      src: "/media/trading/tradingview-mcp.webp",
      width: 1920,
      height: 1080,
      alt: "TradingView chart analysis and trendline automation tool",
    },
    media: [
      {
        type: "image",
        src: "/media/trading/tradingview-mcp.webp",
        width: 1920,
        height: 1080,
        alt: "TradingView chart analysis and trendline automation tool",
      },
    ],
    featured: true,
    order: 7,
  },
];

export function projectsByChapter(chapter: Chapter): Project[] {
  return projects
    .filter((p) => p.chapter === chapter)
    .sort((a, b) => a.order - b.order);
}

export function featuredProjects(): Project[] {
  return projects
    .filter((p) => p.featured)
    .sort((a, b) => a.order - b.order);
}

export function projectBySlug(slug: string, chapter?: Chapter): Project | undefined {
  return projects.find(
    (p) => p.slug === slug && (chapter ? p.chapter === chapter : true)
  );
}
