import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy | Dax Soni",
  description: "Privacy note for daxsoni.com.",
};

export default function PrivacyPage() {
  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-12 py-24 sm:py-32">
      <h1 className="font-display text-4xl sm:text-5xl md:text-6xl text-text">Privacy</h1>
    </div>
  );
}
