import type { Metadata } from "next";
import { aboutCopy } from "@/content/copy/about";
import { seoCopy, defaultOgImages } from "@/content/copy/seo";
import { Button } from "@/components/ui/Button";
import { PlaceholderMedia } from "@/components/media/PlaceholderMedia";

export const metadata: Metadata = {
  title: seoCopy.about.title,
  description: seoCopy.about.description,
  alternates: {
    canonical: "/about/",
  },
  openGraph: {
    title: seoCopy.about.title,
    description: seoCopy.about.description,
    url: "/about/",
    images: defaultOgImages,
  },
  twitter: {
    card: "summary_large_image",
    title: seoCopy.about.title,
    description: seoCopy.about.description,
    images: ["/og/default.png"],
  },
};

export default function AboutPage() {
  return (
    <article
      data-world="web"
      className="min-h-screen py-16 sm:py-24 md:py-32"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-12 flex flex-col gap-16 md:gap-24">
        {/* Header & Bio */}
        <header className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16 items-start border-b border-line pb-16">
          <div className="md:col-span-7 flex flex-col gap-6">
            <h1 className="font-display italic text-h2 md:text-chapter font-normal text-text leading-tight">
              {aboutCopy.title}
            </h1>

            <div className="flex flex-col gap-4 font-text text-statement text-text font-normal leading-relaxed">
              {aboutCopy.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            <div className="pt-4">
              <Button href="/contact" variant="primary">
                {aboutCopy.ctaButton}
              </Button>
            </div>
          </div>

          {/* Headshot placeholder */}
          <div className="md:col-span-5 flex justify-center md:justify-end w-full">
            <div className="w-full max-w-sm">
              <PlaceholderMedia
                type="image"
                aspectRatio="aspect-[4/5]"
                label="Placeholder: Dax Soni headshot"
              />
            </div>
          </div>
        </header>

        {/* Services / What I do */}
        <section className="flex flex-col gap-8 md:gap-12" aria-labelledby="services-heading">
          <h2 id="services-heading" className="font-display italic text-h3 md:text-h2 text-text font-normal">
            {aboutCopy.servicesHeading}
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 md:gap-12">
            {aboutCopy.services.map((svc) => (
              <div key={svc.title} className="flex flex-col gap-3 border-t border-line pt-6">
                <h3 className="font-display text-h3 text-text font-medium">
                  {svc.title}
                </h3>
                <p className="text-body text-muted leading-relaxed">
                  {svc.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Credentials */}
        <section className="flex flex-col gap-8 md:gap-12 border-t border-line pt-16" aria-labelledby="credentials-heading">
          <h2 id="credentials-heading" className="font-display italic text-h3 md:text-h2 text-text font-normal">
            {aboutCopy.credentialsHeading}
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {aboutCopy.credentials.map((cred) => (
              <div key={cred.title} className="p-6 rounded-[16px] border border-line bg-surface flex flex-col gap-2">
                <span className="font-display text-ui font-medium text-text">
                  {cred.title}
                </span>
                <span className="text-small text-muted">
                  {cred.detail}
                </span>
              </div>
            ))}
          </div>

          <div className="flex flex-col gap-2 pt-4 text-small text-muted border-t border-line/50">
            <p>{aboutCopy.education}</p>
            <p>{aboutCopy.personal}</p>
          </div>
        </section>
      </div>
    </article>
  );
}
