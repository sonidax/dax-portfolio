import type { Metadata } from "next";
import { WorldController } from "@/components/layout/WorldController";

export const metadata: Metadata = {
  title: "Dev Motion Test | Dax Soni",
  description: "Test page for smooth scroll and world controller hue drifting.",
};

const sections = [
  {
    world: "web",
    title: "01 Web (Emerald 158°)",
    text: "Websites and web apps world. Site base emerald theme.",
  },
  {
    world: "ads",
    title: "02 AI Ads & Content (Indigo 272°)",
    text: "AI ads, commercial reels, and short-form content world.",
  },
  {
    world: "web",
    title: "03 Web Return (Emerald 158°)",
    text: "Returning back to emerald base theme smoothly.",
  },
  {
    world: "cards",
    title: "04 Digital Business Cards (Saffron 78°)",
    text: "Premium digital card experience with warm saffron gold tones.",
  },
  {
    world: "lab",
    title: "05 Finance & Trading Lab (Cyan 215°)",
    text: "Financial charts and trading automation systems world.",
  },
];

export default function DevMotionPage() {
  return (
    <>
      <WorldController />
      <div className="w-full flex flex-col">
        {sections.map((sec, idx) => (
          <section
            key={idx}
            data-world={sec.world}
            className="min-h-[100vh] flex flex-col justify-center px-6 md:px-16 lg:px-24 border-b border-line"
          >
            <div className="max-w-3xl flex flex-col gap-6">
              <span className="text-ui text-muted uppercase tracking-wider">
                World: {sec.world}
              </span>
              <h2 className="font-display text-4xl sm:text-5xl md:text-6xl text-text">
                {sec.title}
              </h2>
              <p className="text-statement text-muted max-w-xl">
                {sec.text}
              </p>
            </div>
          </section>
        ))}
      </div>
    </>
  );
}
