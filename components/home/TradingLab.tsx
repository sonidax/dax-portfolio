import { homeCopy } from "@/content/copy/home";
import { TrendlineDemo } from "@/components/trading/TrendlineDemo";
import { TransitionLink } from "@/components/layout/TransitionLink";

export function TradingLab() {
  const { tradingLab } = homeCopy;

  return (
    <section
      id="lab"
      data-world="lab"
      className="py-24 md:py-32 max-w-[1440px] mx-auto px-4 sm:px-6 md:px-12 border-b border-line flex flex-col gap-10 md:gap-14"
    >
      {/* Section header */}
      <div className="flex flex-col gap-3 max-w-3xl">
        <h2 className="font-display italic text-h2 md:text-chapter font-normal text-text leading-tight">
          {tradingLab.title}
        </h2>
        <p className="text-body md:text-statement text-text font-normal leading-relaxed mt-2">
          {tradingLab.sentence}
        </p>
        <p className="text-ui text-muted">
          {tradingLab.whatIBuild}
        </p>
      </div>

      {/* Featured tool callout and interactive demo */}
      <div className="flex flex-col gap-6">
        <div className="max-w-2xl">
          <p className="text-body text-text">
            {tradingLab.featured}
          </p>
        </div>

        <div className="w-full flex justify-center">
          <TrendlineDemo className="w-full max-w-3xl" />
        </div>
      </div>

      {/* Chapter link */}
      <div className="flex items-center justify-start md:justify-end pt-4">
        <TransitionLink
          href="/trading/"
          world="lab"
          className="inline-flex items-center text-text underline underline-offset-4 decoration-line-strong hover:decoration-text hover:decoration-2 transition-all duration-fast focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-3"
        >
          {tradingLab.link}
        </TransitionLink>
      </div>
    </section>
  );
}
