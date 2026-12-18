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
  year?: number;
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
    slug: "RayBan",
    chapter: "ai-ads",
    title: "RayBan",
    type: "AI ad",
    year: 2026,
    summary: "",
    cover: {
      type: "image",
      src: "/media/ai-ads/RayBan-poster.webp",
      width: 1280,
      height: 720,
      alt: "Video: RayBan",
    },
    media: [
      {
        type: "video",
        src: "/media/ai-ads/RayBan.mp4",
        fullSrc: "/media/ai-ads/RayBan-full.mp4",
        poster: "/media/ai-ads/RayBan-poster.webp",
        width: 1280,
        height: 720,
        alt: "Video: RayBan",
      },
    ],
    featured: false,
    order: 1,
  },
  {
    slug: "Jewallry",
    chapter: "ai-ads",
    title: "Jewallry",
    type: "AI ad",
    year: 2026,
    summary: "",
    cover: {
      type: "image",
      src: "/media/ai-ads/Jewallry-poster.webp",
      width: 1280,
      height: 720,
      alt: "Video: Jewallry",
    },
    media: [
      {
        type: "video",
        src: "/media/ai-ads/Jewallry.mp4",
        fullSrc: "/media/ai-ads/Jewallry-full.mp4",
        poster: "/media/ai-ads/Jewallry-poster.webp",
        width: 1280,
        height: 720,
        alt: "Video: Jewallry",
      },
    ],
    featured: false,
    order: 2,
  },
  {
    slug: "King",
    chapter: "ai-ads",
    title: "King",
    type: "AI ad",
    year: 2026,
    summary: "",
    cover: {
      type: "image",
      src: "/media/ai-ads/King-poster.webp",
      width: 1280,
      height: 720,
      alt: "Video: King",
    },
    media: [
      {
        type: "video",
        src: "/media/ai-ads/King.mp4",
        fullSrc: "/media/ai-ads/King-full.mp4",
        poster: "/media/ai-ads/King-poster.webp",
        width: 1280,
        height: 720,
        alt: "Video: King",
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
    slug: "UGC-Ad",
    chapter: "ai-ads",
    title: "UGC Ad",
    type: "AI ad",
    year: 2026,
    summary: "",
    cover: {
      type: "image",
      src: "/media/ai-ads/UGC-Ad-poster.webp",
      width: 1280,
      height: 720,
      alt: "Video: UGC Ad",
    },
    media: [
      {
        type: "video",
        src: "/media/ai-ads/UGC-Ad.mp4",
        fullSrc: "/media/ai-ads/UGC-Ad-full.mp4",
        poster: "/media/ai-ads/UGC-Ad-poster.webp",
        width: 1280,
        height: 720,
        alt: "Video: UGC-Ad",
      },
    ],
    featured: true,
    order: 5,
  },
  {
    slug: "Omega",
    chapter: "ai-ads",
    title: "Omega",
    type: "AI ad",
    year: 2026,
    summary: "",
    cover: {
      type: "image",
      src: "/media/ai-ads/Omega-poster.webp",
      width: 1280,
      height: 720,
      alt: "Video: Omega",
    },
    media: [
      {
        type: "video",
        src: "/media/ai-ads/Omega.mp4",
        fullSrc: "/media/ai-ads/Omega-full.mp4",
        poster: "/media/ai-ads/Omega-poster.webp",
        width: 1280,
        height: 720,
        alt: "Video: Omega",
      },
    ],
    featured: true,
    order: 6,
  },
  {
    slug: "Seiko",
    chapter: "ai-ads",
    title: "Seiko",
    type: "AI ad",
    year: 2026,
    summary: "",
    cover: {
      type: "image",
      src: "/media/ai-ads/Seiko-poster.webp",
      width: 1280,
      height: 720,
      alt: "Video: Seiko",
    },
    media: [
      {
        type: "video",
        src: "/media/ai-ads/Seiko.mp4",
        fullSrc: "/media/ai-ads/Seiko-full.mp4",
        poster: "/media/ai-ads/Seiko-poster.webp",
        width: 1280,
        height: 720,
        alt: "Video: Seiko",
      },
    ],
    featured: false,
    order: 7,
  },
  {
    slug: "LV",
    chapter: "ai-ads",
    title: "LV",
    type: "AI ad",
    year: 2026,
    summary: "",
    cover: {
      type: "image",
      src: "/media/ai-ads/LV-poster.webp",
      width: 1280,
      height: 720,
      alt: "Video: LV",
    },
    media: [
      {
        type: "video",
        src: "/media/ai-ads/LV.mp4",
        fullSrc: "/media/ai-ads/LV-full.mp4",
        poster: "/media/ai-ads/LV-poster.webp",
        width: 1280,
        height: 720,
        alt: "Video: LV",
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
    slug: "insurance-advisor-card",
    chapter: "digital-cards",
    title: "Insurance advisor card, Gujarat",
    type: "Digital card",
    summary:
      "A flip-card digital business card for a life and health insurance advisor. One tap opens WhatsApp with a ready message, starts a call, or shows the office on Google Maps. It lists her services and why clients choose her.",
    tools: [],
    cover: {
      type: "image",
      src: "/media/digital-cards/insurance-front.webp",
      width: 500,
      height: 291,
      alt: "Digital business card for an insurance advisor in Gujarat, front",
    },
    media: [
      {
        type: "image",
        src: "/media/digital-cards/insurance-front.webp",
        width: 500,
        height: 291,
        alt: "Digital business card for an insurance advisor in Gujarat, front",
      },
      {
        type: "image",
        src: "/media/digital-cards/insurance-back.webp",
        width: 500,
        height: 291,
        alt: "Digital business card for an insurance advisor in Gujarat, back",
      },
    ],
    liveUrl: "https://bussiness-card-nine.vercel.app/",
    kind: "real",
    featured: true,
    order: 5,
  },
  {
    slug: "real-estate-consultant-card",
    chapter: "digital-cards",
    title: "Real estate consultant card, Portugal",
    type: "Digital card",
    summary:
      "A digital business card in Portuguese for a real estate consultant in Portugal. It flips to show her contact details, with WhatsApp, call, email and map buttons, and lists her services: buying and selling, rentals, valuations, and management.",
    tools: [],
    cover: {
      type: "image",
      src: "/media/digital-cards/realestate-front.webp",
      width: 500,
      height: 640,
      alt: "Digital business card for a real estate consultant in Portugal, front",
    },
    media: [
      {
        type: "image",
        src: "/media/digital-cards/realestate-front.webp",
        width: 500,
        height: 640,
        alt: "Digital business card for a real estate consultant in Portugal, front",
      },
      {
        type: "image",
        src: "/media/digital-cards/realestate-back.webp",
        width: 500,
        height: 640,
        alt: "Digital business card for a real estate consultant in Portugal, back",
      },
    ],
    liveUrl: "https://sonidax.netlify.app/",
    kind: "real",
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
