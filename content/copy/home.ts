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
  selectedWork: {
    title: string;
    link: string;
    cursorLabel: string;
  };
  process: {
    title: string;
    steps: Array<{
      number: string;
      title: string;
      description: string;
    }>;
  };
  industries: {
    items: string[];
    caption: string;
  };
  aboutTeaser: {
    title: string;
    text: string;
    credential: string;
    link: string;
  };
  contactCta: {
    headline: string;
    primaryButton: string;
    copyEmailButton: string;
    email: string;
    toastSuccess: string;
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
  selectedWork: {
    title: "Selected work",
    link: "See all work",
    cursorLabel: "View",
  },
  process: {
    title: "Process",
    steps: [
      {
        number: "01",
        title: "Discover",
        description: "We talk about your business, your customers, and what the work needs to do.",
      },
      {
        number: "02",
        title: "Design",
        description: "I plan the look and structure before building anything.",
      },
      {
        number: "03",
        title: "Build",
        description: "I build it and test it on real phones and browsers.",
      },
      {
        number: "04",
        title: "Launch",
        description: "I publish it and check that everything works.",
      },
    ],
  },
  industries: {
    items: [
      "Startups",
      "Small businesses",
      "Creators",
      "Healthcare professionals",
      "Real estate consultants",
      "Retailers",
    ],
    caption: "Working across India and internationally.",
  },
  aboutTeaser: {
    title: "About",
    text: "I'm Dax Soni, founder of Vertex360, a digital studio in Ahmedabad. I help businesses, startups, and professionals build an online presence that looks like it was built on purpose, not assembled from templates.",
    credential: "Oracle Cloud Infrastructure 2025 Certified DevOps Professional.",
    link: "Read more",
  },
  contactCta: {
    headline: "Have a project in mind?",
    primaryButton: "Start a project",
    copyEmailButton: "Copy email",
    email: "daxsoni516@gmail.com",
    toastSuccess: "Email address copied to clipboard",
  },
};
