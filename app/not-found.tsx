import { layoutCopy } from "@/content/copy/layout";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-12 py-32 md:py-48 flex flex-col items-start gap-8">
      <h1 className="font-display text-4xl sm:text-5xl md:text-6xl text-text">
        {layoutCopy.notFound.title}
      </h1>
      <Button href="/" variant="primary">
        {layoutCopy.notFound.homeButton}
      </Button>
    </div>
  );
}
