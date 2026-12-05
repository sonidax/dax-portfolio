import type { Metadata } from "next";
import { siteConfig } from "@/content/site";
import { seoCopy, defaultOgImages } from "@/content/copy/seo";

export const metadata: Metadata = {
  title: seoCopy.privacy.title,
  description: seoCopy.privacy.description,
  alternates: {
    canonical: "/privacy/",
  },
  openGraph: {
    title: seoCopy.privacy.title,
    description: seoCopy.privacy.description,
    url: "/privacy/",
    images: defaultOgImages,
  },
  twitter: {
    card: "summary_large_image",
    title: seoCopy.privacy.title,
    description: seoCopy.privacy.description,
    images: ["/og/default.png"],
  },
};

export default function PrivacyPage() {
  return (
    <article
      data-world="web"
      className="min-h-screen py-16 sm:py-24 md:py-32"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-12 flex flex-col gap-10 md:gap-14">
        <header className="flex flex-col gap-4 max-w-2xl border-b border-line pb-8">
          <h1 className="font-display italic text-h2 md:text-chapter font-normal text-text leading-tight">
            Privacy
          </h1>
        </header>

        <div className="flex flex-col gap-6 max-w-3xl font-text text-statement text-text font-normal leading-relaxed">
          <p>
            This site doesn&apos;t use tracking cookies. It uses privacy-friendly analytics that count visits without identifying you.
          </p>
          <p>
            Your theme choice (dark or light) is saved in your browser so the site remembers it.
          </p>
          <p>
            If you send a message through the contact form, I use your name and email only to reply. The message is delivered through an email service.
          </p>
          <p className="pt-4 text-body text-muted">
            Questions? Email{" "}
            <a
              href={`mailto:${siteConfig.email}`}
              className="text-text underline underline-offset-4 decoration-line-strong hover:decoration-accent transition-colors duration-fast"
            >
              {siteConfig.email}
            </a>
            .
          </p>
        </div>
      </div>
    </article>
  );
}
