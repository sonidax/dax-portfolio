export interface NavItem {
  label: string;
  href: string;
}

export type ChapterSlug = "ai-ads" | "websites" | "digital-cards" | "trading";
export type World = "ads" | "web" | "cards" | "lab";

export interface Chapter {
  slug: ChapterSlug;
  title: string;
  world: World;
}

export interface SiteConfig {
  name: string;
  email: string;
  linkedin: string;
  instagram: string | null;
  whatsapp: string | null;
  navItems: NavItem[];
  chapters: Chapter[];
}

export const siteConfig: SiteConfig = {
  name: "Dax Soni",
  email: "daxsoni516@gmail.com",
  linkedin: "https://www.linkedin.com/in/dax-soni-580aa3321/",
  instagram: null,
  whatsapp: null,
  navItems: [
    { label: "Work", href: "/work" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
  chapters: [
    {
      slug: "ai-ads",
      title: "AI ads and content",
      world: "ads",
    },
    {
      slug: "websites",
      title: "Websites and web apps",
      world: "web",
    },
    {
      slug: "digital-cards",
      title: "Digital business cards",
      world: "cards",
    },
    {
      slug: "trading",
      title: "Finance and trading systems",
      world: "lab",
    },
  ],
};
