import type { Metadata } from "next";
import { contactCopy } from "@/content/copy/contact";
import { seoCopy, defaultOgImages } from "@/content/copy/seo";
import { siteConfig } from "@/content/site";
import { ContactForm } from "@/components/forms/ContactForm";
import { CopyEmailButton } from "@/components/ui/CopyEmailButton";
import { TextLink } from "@/components/ui/TextLink";

export const metadata: Metadata = {
  title: seoCopy.contact.title,
  description: seoCopy.contact.description,
  alternates: {
    canonical: "/contact/",
  },
  openGraph: {
    title: seoCopy.contact.title,
    description: seoCopy.contact.description,
    url: "/contact/",
    images: defaultOgImages,
  },
  twitter: {
    card: "summary_large_image",
    title: seoCopy.contact.title,
    description: seoCopy.contact.description,
    images: ["/og/default.png"],
  },
};

export default function ContactPage() {
  return (
    <article
      data-world="web"
      className="min-h-screen py-16 sm:py-24 md:py-32"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-12 flex flex-col gap-12 md:gap-16">
        {/* Header */}
        <header className="flex flex-col gap-4 max-w-2xl border-b border-line pb-10">
          <h1 className="font-display italic text-h2 md:text-chapter font-normal text-text leading-tight">
            {contactCopy.title}
          </h1>
          <p className="font-text text-statement text-text font-normal leading-relaxed">
            {contactCopy.intro}
          </p>
        </header>

        {/* Main Grid: Form on left, Side Info on right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Form */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>

          {/* Side Column */}
          <aside className="lg:col-span-5 flex flex-col gap-8 p-8 rounded-[16px] border border-line bg-surface">
            <div className="flex flex-col gap-3">
              <span className="text-small text-muted font-text tabular-nums uppercase tracking-wider">
                Direct Contact
              </span>
              <div className="flex flex-col items-start gap-2">
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="font-display text-h3 text-text hover:text-accent transition-colors duration-fast underline underline-offset-4 decoration-line-strong hover:decoration-accent"
                >
                  {siteConfig.email}
                </a>
                <CopyEmailButton />
              </div>
            </div>

            <div className="flex flex-col gap-3 border-t border-line pt-6">
              <span className="text-small text-muted font-text tabular-nums uppercase tracking-wider">
                Channels
              </span>
              <div className="flex flex-col items-start gap-3 text-ui">
                {siteConfig.linkedin && (
                  <TextLink href={siteConfig.linkedin} external>
                    LinkedIn ↗
                  </TextLink>
                )}
                {siteConfig.instagram && (
                  <TextLink
                    href={`https://instagram.com/${siteConfig.instagram}`}
                    external
                  >
                    Instagram ↗
                  </TextLink>
                )}
                {siteConfig.whatsapp && (
                  <TextLink
                    href={`https://wa.me/${siteConfig.whatsapp.replace(/[^0-9]/g, "")}`}
                    external
                  >
                    WhatsApp ↗
                  </TextLink>
                )}
              </div>
            </div>

            <div className="border-t border-line pt-6">
              <p className="text-small text-muted leading-relaxed">
                {contactCopy.sideNote}
              </p>
            </div>
          </aside>
        </div>
      </div>
    </article>
  );
}
