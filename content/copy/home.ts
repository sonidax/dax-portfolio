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
};
