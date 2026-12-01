import { homeCopy } from "@/content/copy/home";

export function Process() {
  const { process } = homeCopy;

  return (
    <section
      id="process"
      data-world="web"
      className="py-24 md:py-32 max-w-[1440px] mx-auto px-4 sm:px-6 md:px-12 border-b border-line flex flex-col gap-12 md:gap-16"
    >
      <div className="flex flex-col gap-2">
        <h2 className="font-display italic text-h2 md:text-chapter font-normal text-text leading-tight">
          {process.title}
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
        {process.steps.map((step) => (
          <div
            key={step.number}
            className="flex flex-col gap-4 border-t border-line pt-6"
          >
            <span className="font-text tabular-nums text-small text-muted" aria-hidden="true">
              {step.number}
            </span>
            <h3 className="font-display text-h3 text-text font-medium">
              {step.title}
            </h3>
            <p className="text-body text-muted leading-relaxed">
              {step.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
