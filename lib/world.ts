export type World = "web" | "ads" | "cards" | "lab";

export interface WorldInfo {
  name: string;
  hue: number;
}

export const WORLDS: Record<World, WorldInfo> = {
  web: { name: "Emerald", hue: 158 },
  ads: { name: "Indigo", hue: 272 },
  cards: { name: "Saffron", hue: 78 },
  lab: { name: "Cyan", hue: 215 },
};

export const WORLD_HUES: Record<World, number> = {
  web: 158,
  ads: 272,
  cards: 78,
  lab: 215,
};

/**
 * Calculates the shortest signed angle delta (in degrees -180..+180)
 * from fromHue to toHue around a 360° circle.
 */
export function getShortestHueDelta(fromHue: number, toHue: number): number {
  return ((toHue - fromHue + 540) % 360) - 180;
}

/**
 * Normalizes a hue degree value to [0, 360).
 */
export function normalizeHue(hue: number): number {
  return ((hue % 360) + 360) % 360;
}
