import { homeCopy } from "@/content/copy/home";
import { TextLink } from "@/components/ui/TextLink";
import { PlaceholderMedia } from "@/components/media/PlaceholderMedia";

export function AboutTeaser() {
  const { aboutTeaser } = homeCopy;

  return (
    <section
      id="about-teaser"
      data-world="web"
      className="py-24 md:py-32 max-w-[1440px] mx-auto px-4 sm:px-6 md:px-12 border-b border-line flex flex-col gap-10 md:gap-14"
    >
      <div className="flex flex-col gap-2">
        <h2 className="font-display italic text-h2 md:text-chapter font-normal text-text leading-tight">
          {aboutTeaser.title}
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16 items-start">
        {/* Left: Text & Credentials */}
        <div className="md:col-span-7 flex flex-col gap-6">
          <p className="font-text text-statement text-text font-normal leading-relaxed">
            {aboutTeaser.text}
          </p>
          <p className="text-body text-muted font-normal">
            {aboutTeaser.credential}
          </p>

          <div className="pt-2">
            <TextLink href="/about/">
              {aboutTeaser.link}
            </TextLink>
          </div>
        </div>

        {/* Right: Headshot placeholder */}
        <div className="md:col-span-5 flex justify-center md:justify-end">
          <div className="w-full max-w-sm">
            <PlaceholderMedia
              type="image"
              aspectRatio="aspect-[4/5]"
              label="Placeholder: Dax Soni headshot"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
