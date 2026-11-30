"use client";

import { homeCopy } from "@/content/copy/home";
import { siteConfig } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { TextLink } from "@/components/ui/TextLink";
import { showToast } from "@/components/ui/Toast";

export function ContactCta() {
  const { contactCta } = homeCopy;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contactCta.email);
      showToast(contactCta.toastSuccess);
    } catch {
      showToast(contactCta.email);
    }
  };

  return (
    <section
      id="contact-cta"
      data-world="web"
      className="py-28 md:py-40 max-w-[1440px] mx-auto px-4 sm:px-6 md:px-12 text-center flex flex-col items-center justify-center gap-8 border-b border-line"
    >
      <h2 className="font-display italic text-[clamp(2.5rem,6vw,6rem)] font-normal text-text leading-tight max-w-3xl">
        {contactCta.headline}
      </h2>

      <div className="flex flex-col items-center gap-3">
        <a
          href={`mailto:${contactCta.email}`}
          className="font-display text-[clamp(1.25rem,2.5vw,2.25rem)] text-text hover:text-accent transition-colors duration-fast underline underline-offset-8 decoration-line-strong hover:decoration-accent"
        >
          {contactCta.email}
        </a>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
        <Button href="/contact" variant="primary">
          {contactCta.primaryButton}
        </Button>
        <Button
          type="button"
          onClick={handleCopyEmail}
          variant="secondary"
        >
          {contactCta.copyEmailButton}
        </Button>
      </div>

      {/* Social links */}
      <div className="flex items-center justify-center gap-6 pt-4 text-small text-muted">
        {siteConfig.linkedin && (
          <TextLink href={siteConfig.linkedin} external>
            LinkedIn
          </TextLink>
        )}
        {siteConfig.instagram && (
          <TextLink href={`https://instagram.com/${siteConfig.instagram}`} external>
            Instagram
          </TextLink>
        )}
        {siteConfig.whatsapp && (
          <TextLink href={`https://wa.me/${siteConfig.whatsapp.replace(/[^0-9]/g, "")}`} external>
            WhatsApp
          </TextLink>
        )}
      </div>
    </section>
  );
}
