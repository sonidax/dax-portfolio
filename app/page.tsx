import { Hero } from "@/components/home/Hero";
import { Statement } from "@/components/home/Statement";
import { ChapterAds } from "@/components/home/ChapterAds";
import { ChapterWeb } from "@/components/home/ChapterWeb";
import { ChapterCards } from "@/components/home/ChapterCards";
import { TradingLab } from "@/components/home/TradingLab";
import { Preloader } from "@/components/layout/Preloader";
import { WorldController } from "@/components/layout/WorldController";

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
    </>
  );
}
