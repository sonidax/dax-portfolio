import { homeCopy } from "@/content/copy/home";

export function Statement() {
  return (
    <section
      data-world="web"
      className="py-24 md:py-32 max-w-[1440px] mx-auto px-4 sm:px-6 md:px-12 border-b border-line"
    >
      <div className="max-w-4xl">
        <h2 className="font-text text-statement text-text font-normal leading-relaxed">
          {homeCopy.statement.text}
        </h2>
      </div>
    </section>
  );
}
