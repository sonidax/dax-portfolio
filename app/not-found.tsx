import { layoutCopy } from "@/content/copy/layout";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div
      data-world="web"
      className="min-h-[70vh] max-w-[1440px] mx-auto px-4 sm:px-6 md:px-12 py-24 sm:py-36 md:py-48 flex flex-col items-start justify-center gap-8"
    >
      <span className="font-text tabular-nums text-small text-muted tracking-wider" aria-hidden="true">
        404
      </span>

      <h1 className="font-display italic text-h2 md:text-chapter font-normal text-text leading-tight max-w-2xl">
        {layoutCopy.notFound.title}
      </h1>

      <div className="pt-2">
        <Button href="/" variant="primary">
          {layoutCopy.notFound.homeButton}
        </Button>
      </div>
    </div>
  );
}
