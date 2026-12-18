export type CardKind = "real" | "demo";

export interface CardItem {
  id: string;
  label: string;
  front: string;
  back: string;
  width: number;
  height: number;
  kind: CardKind;
  liveUrl?: string;
}

export const cards: CardItem[] = [
  {
    id: "insurance",
    label: "Insurance advisor, Gujarat",
    front: "/media/digital-cards/insurance-front.webp",
    back: "/media/digital-cards/insurance-back.webp",
    width: 500,
    height: 291,
    kind: "real",
    liveUrl: "https://bussiness-card-nine.vercel.app/",
  },
  {
    id: "realestate",
    label: "Real estate consultant, Portugal",
    front: "/media/digital-cards/realestate-front.webp",
    back: "/media/digital-cards/realestate-back.webp",
    width: 500,
    height: 640,
    kind: "real",
    liveUrl: "https://sonidax.netlify.app/",
  },
];
