import { homeCopy } from "@/content/copy/home";

export function Industries() {
  const { industries } = homeCopy;
  const repeatedItems = [...industries.items, ...industries.items];

  return (
    <section
      data-world="web"
      className="py-16 md:py-20 border-b border-line overflow-hidden flex flex-col gap-6"
    >
      <div className="w-full overflow-hidden">
        <div className="animate-marquee flex items-center gap-8 md:gap-14 select-none">
          {repeatedItems.map((item, idx) => (
            <div key={`${item}-${idx}`} className="flex items-center gap-8 md:gap-14 shrink-0">
              <span className="font-display italic text-[clamp(1.5rem,3vw,2.5rem)] text-text whitespace-nowrap">
                {item}
              </span>
              <span className="text-muted text-small select-none" aria-hidden="true">
                •
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-12 w-full text-center">
        <p className="text-small text-muted font-normal">
          {industries.caption}
        </p>
      </div>
    </section>
  );
}
