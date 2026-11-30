export interface HomeCopy {
  preloader: {
    wordmark: string;
  };
  hero: {
    wordmark: string;
    heroLine: string;
    roleLine: string;
    location: string;
    ctaButton: string;
    cardPlaceholder: string;
    cardHint: string;
    scrollCue: string;
  };
  statement: {
    text: string;
  };
  chapterAds: {
    marker: string;
    title: string;
    sentence: string;
    smallLine: string;
    link: string;
    cursorLabel: string;
  };
  chapterWeb: {
    marker: string;
    title: string;
    sentence: string;
    stackLine: string;
    link: string;
    cursorLabel: string;
  };
  chapterCards: {
    marker: string;
    title: string;
    sentence: string;
    smallLine: string;
    instagramLine: string;
    getCardButton: string;
    link: string;
  };
  tradingLab: {
    title: string;
    sentence: string;
    whatIBuild: string;
    featured: string;
    demoButtons: {
      analyze: string;
      draw: string;
      reset: string;
    };
    demoCaption: string;
    link: string;
  };
}

export const homeCopy: HomeCopy = {
  preloader: {
    wordmark: "DAX SONI",
  },
  hero: {
    wordmark: "DAX SONI",
    heroLine: "Websites, AI ads, and digital cards, built on purpose.",
    roleLine: "Founder of Vertex360. Web developer and AI content creator.",
    location: "Ahmedabad, India",
    ctaButton: "Start a project",
    cardPlaceholder: "3D card goes here",
    cardHint: "Drag to turn the card. Pick another card below.",
    scrollCue: "Scroll",
  },
  statement: {
    text: "Most businesses are judged online before anyone speaks to them. I make that first look credible, professional, and ready to grow.",
  },
  chapterAds: {
    marker: "01",
    title: "AI ads and content",
    sentence: "Commercial ads, UGC-style videos, and product showcases that look premium and say one thing clearly.",
    smallLine: "Also: social media creatives and short-form content.",
    link: "See the work",
    cursorLabel: "Play",
  },
  chapterWeb: {
    marker: "02",
    title: "Websites and web apps",
    sentence: "Custom websites, dashboards, and SaaS products built for speed, trust, and conversion.",
    stackLine: "React, TypeScript, PHP and MySQL, deployed on Vercel.",
    link: "See the work",
    cursorLabel: "View",
  },
  chapterCards: {
    marker: "03",
    title: "Digital business cards",
    sentence: "A hosted, mobile-first page that holds your details, links, and services. Share it with one link.",
    smallLine: "These are cards I've built for clients and professionals. Open any of them live.",
    instagramLine: "I also manage Instagram for businesses: content strategy, reels, posts, and creative built around goals, not random posting.",
    getCardButton: "Get your card",
    link: "See the work",
  },
  tradingLab: {
    title: "Finance and trading systems",
    sentence: "Beyond client work, I build trading and automation tools, because I understand both the code and the markets.",
    whatIBuild: "Chart-analysis tools, algorithmic trading systems, and indicators.",
    featured: "TradingView and MCP trading system. Runs chart analysis and draws trendlines from simple commands. Current project.",
    demoButtons: {
      analyze: "Analyze chart",
      draw: "Draw trendline",
      reset: "Reset",
    },
    demoCaption: "Sample chart. Not real market data.",
    link: "See the work",
  },
};
