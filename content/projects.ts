export type Chapter = 'ai-ads' | 'websites' | 'digital-cards' | 'trading';

export type MediaRef = {
  type: 'video' | 'image';
  src: string;            // e.g. /media/ai-ads/royal-collection.mp4
  fullSrc?: string;       // optional sound version for viewer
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
    slug: "1003",
    chapter: "ai-ads",
    title: "1003",
    type: "AI ad",
    year: 2026,
    summary: "",
    cover: {
      type: "image",
      src: "/media/ai-ads/1003-poster.webp",
      width: 1280,
      height: 720,
      alt: "Video: 1003",
    },
    media: [
      {
        type: "video",
        src: "/media/ai-ads/1003.mp4",
        fullSrc: "/media/ai-ads/1003-full.mp4",
        poster: "/media/ai-ads/1003-poster.webp",
        width: 1280,
        height: 720,
        alt: "Video: 1003",
      },
    ],
    featured: false,
    order: 1,
  },
  {
    slug: "1018",
    chapter: "ai-ads",
    title: "1018",
    type: "AI ad",
    year: 2026,
    summary: "",
    cover: {
      type: "image",
      src: "/media/ai-ads/1018-poster.webp",
      width: 1280,
      height: 720,
      alt: "Video: 1018",
    },
    media: [
      {
        type: "video",
        src: "/media/ai-ads/1018.mp4",
        fullSrc: "/media/ai-ads/1018-full.mp4",
        poster: "/media/ai-ads/1018-poster.webp",
        width: 1280,
        height: 720,
        alt: "Video: 1018",
      },
    ],
    featured: false,
    order: 2,
  },
  {
    slug: "1031",
    chapter: "ai-ads",
    title: "1031",
    type: "AI ad",
    year: 2026,
    summary: "",
    cover: {
      type: "image",
      src: "/media/ai-ads/1031-poster.webp",
      width: 1280,
      height: 720,
      alt: "Video: 1031",
    },
    media: [
      {
        type: "video",
        src: "/media/ai-ads/1031.mp4",
        fullSrc: "/media/ai-ads/1031-full.mp4",
        poster: "/media/ai-ads/1031-poster.webp",
        width: 1280,
        height: 720,
        alt: "Video: 1031",
      },
    ],
    featured: false,
    order: 3,
  },
  {
    slug: "beacon",
    chapter: "ai-ads",
    title: "Beacon",
    type: "AI ad",
    year: 2026,
    summary: "",
    cover: {
      type: "image",
      src: "/media/ai-ads/beacon-poster.webp",
      width: 1280,
      height: 720,
      alt: "Video: Beacon",
    },
    media: [
      {
        type: "video",
        src: "/media/ai-ads/beacon.mp4",
        fullSrc: "/media/ai-ads/beacon-full.mp4",
        poster: "/media/ai-ads/beacon-poster.webp",
        width: 1280,
        height: 720,
        alt: "Video: Beacon",
      },
    ],
    featured: false,
    order: 4,
  },
  {
    slug: "creating-luxury-jewelry-commercial-202608232352-gwr-video-mvp",
    chapter: "ai-ads",
    title: "Creating Luxury Jewelry Commercial 202608232352 Gwr Video Mvp",
    type: "AI ad",
    year: 2026,
    summary: "",
    cover: {
      type: "image",
      src: "/media/ai-ads/creating-luxury-jewelry-commercial-202608232352-gwr-video-mvp-poster.webp",
      width: 1280,
      height: 720,
      alt: "Video: Creating Luxury Jewelry Commercial 202608232352 Gwr Video Mvp",
    },
    media: [
      {
        type: "video",
        src: "/media/ai-ads/creating-luxury-jewelry-commercial-202608232352-gwr-video-mvp.mp4",
        fullSrc: "/media/ai-ads/creating-luxury-jewelry-commercial-202608232352-gwr-video-mvp-full.mp4",
        poster: "/media/ai-ads/creating-luxury-jewelry-commercial-202608232352-gwr-video-mvp-poster.webp",
        width: 1280,
        height: 720,
        alt: "Video: Creating Luxury Jewelry Commercial 202608232352 Gwr Video Mvp",
      },
    ],
    featured: true,
    order: 5,
  },
  {
    slug: "omega-speedmaster-watch-commerci-20260913183303-gwr-video-mvp-1",
    chapter: "ai-ads",
    title: "Omega Speedmaster Watch Commerci 20260913183303 Gwr Video Mvp 1",
    type: "AI ad",
    year: 2026,
    summary: "",
    cover: {
      type: "image",
      src: "/media/ai-ads/omega-speedmaster-watch-commerci-20260913183303-gwr-video-mvp-1-poster.webp",
      width: 1280,
      height: 720,
      alt: "Video: Omega Speedmaster Watch Commerci 20260913183303 Gwr Video Mvp 1",
    },
    media: [
      {
        type: "video",
        src: "/media/ai-ads/omega-speedmaster-watch-commerci-20260913183303-gwr-video-mvp-1.mp4",
        fullSrc: "/media/ai-ads/omega-speedmaster-watch-commerci-20260913183303-gwr-video-mvp-1-full.mp4",
        poster: "/media/ai-ads/omega-speedmaster-watch-commerci-20260913183303-gwr-video-mvp-1-poster.webp",
        width: 1280,
        height: 720,
        alt: "Video: Omega Speedmaster Watch Commerci 20260913183303 Gwr Video Mvp 1",
      },
    ],
    featured: true,
    order: 6,
  },
  {
    slug: "watermark-removed-light-rotating-around-luxury-watch-20260918002836",
    chapter: "ai-ads",
    title: "Watermark Removed Light Rotating Around Luxury Watch 20260918002836",
    type: "AI ad",
    year: 2026,
    summary: "",
    cover: {
      type: "image",
      src: "/media/ai-ads/watermark-removed-light-rotating-around-luxury-watch-20260918002836-poster.webp",
      width: 1280,
      height: 720,
      alt: "Video: Watermark Removed Light Rotating Around Luxury Watch 20260918002836",
    },
    media: [
      {
        type: "video",
        src: "/media/ai-ads/watermark-removed-light-rotating-around-luxury-watch-20260918002836.mp4",
        fullSrc: "/media/ai-ads/watermark-removed-light-rotating-around-luxury-watch-20260918002836-full.mp4",
        poster: "/media/ai-ads/watermark-removed-light-rotating-around-luxury-watch-20260918002836-poster.webp",
        width: 1280,
        height: 720,
        alt: "Video: Watermark Removed Light Rotating Around Luxury Watch 20260918002836",
      },
    ],
    featured: false,
    order: 7,
  },
  {
    slug: "watermark-removed-sneakers-showcased-in-commercial-20260913234015",
    chapter: "ai-ads",
    title: "Watermark Removed Sneakers Showcased In Commercial 20260913234015",
    type: "AI ad",
    year: 2026,
    summary: "",
    cover: {
      type: "image",
      src: "/media/ai-ads/watermark-removed-sneakers-showcased-in-commercial-20260913234015-poster.webp",
      width: 1280,
      height: 720,
      alt: "Video: Watermark Removed Sneakers Showcased In Commercial 20260913234015",
    },
    media: [
      {
        type: "video",
        src: "/media/ai-ads/watermark-removed-sneakers-showcased-in-commercial-20260913234015.mp4",
        fullSrc: "/media/ai-ads/watermark-removed-sneakers-showcased-in-commercial-20260913234015-full.mp4",
        poster: "/media/ai-ads/watermark-removed-sneakers-showcased-in-commercial-20260913234015-poster.webp",
        width: 1280,
        height: 720,
        alt: "Video: Watermark Removed Sneakers Showcased In Commercial 20260913234015",
      },
    ],
    featured: false,
    order: 8,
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
