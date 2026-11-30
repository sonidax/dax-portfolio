export type CardKind = "real" | "demo";

export interface CardItem {
  id: string;
  label: string;
  front: string;
  back: string;
  kind: CardKind;
  liveUrl?: string;
}

export const cards: CardItem[] = [
  {
    id: "card-a",
    label: "TODO",
    front: "/media/digital-cards/card-a-front.webp",
    back: "/media/digital-cards/card-a-back.webp",
    kind: "real",
  },
  {
    id: "card-b",
    label: "TODO",
    front: "/media/digital-cards/card-b-front.webp",
    back: "/media/digital-cards/card-b-back.webp",
    kind: "real",
  },
  {
    id: "card-c",
    label: "TODO",
    front: "/media/digital-cards/card-c-front.webp",
    back: "/media/digital-cards/card-c-back.webp",
    kind: "demo",
  },
  {
    id: "card-d",
    label: "TODO",
    front: "/media/digital-cards/card-d-front.webp",
    back: "/media/digital-cards/card-d-back.webp",
    kind: "demo",
  },
];
