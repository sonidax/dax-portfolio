import type { Metadata } from "next";
import { seoCopy } from "@/content/copy/seo";
import { Hero } from "@/components/home/Hero";
import { Statement } from "@/components/home/Statement";
import { ChapterAds } from "@/components/home/ChapterAds";
import { ChapterWeb } from "@/components/home/ChapterWeb";
import { ChapterCards } from "@/components/home/ChapterCards";
import { TradingLab } from "@/components/home/TradingLab";
import { SelectedWork } from "@/components/home/SelectedWork";
import { Process } from "@/components/home/Process";
import { Industries } from "@/components/home/Industries";
import { AboutTeaser } from "@/components/home/AboutTeaser";
import { ContactCta } from "@/components/home/ContactCta";
import { Preloader } from "@/components/layout/Preloader";
import { WorldController } from "@/components/layout/WorldController";

export const metadata: Metadata = {
  title: seoCopy.home.title,
  description: seoCopy.home.description,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: seoCopy.home.title,
    description: seoCopy.home.description,
    url: "/",
    images: [{ url: "/og/default.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: seoCopy.home.title,
    description: seoCopy.home.description,
    images: ["/og/default.png"],
  },
};

export default function Home() {
  return (
    <>
      <Preloader />
      <WorldController />
      <Hero />
      <Statement />
      <ChapterAds />
      <ChapterWeb />
      <ChapterCards />
      <TradingLab />
      <SelectedWork />
      <Process />
      <Industries />
      <AboutTeaser />
      <ContactCta />
    </>
  );
}
