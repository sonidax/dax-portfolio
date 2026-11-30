import Link from "next/link";
import { siteConfig } from "@/content/site";
import { layoutCopy } from "@/content/copy/layout";
import { Clock } from "@/components/layout/Clock";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { MotionToggle } from "@/components/layout/MotionToggle";
import { CopyEmailButton } from "@/components/ui/CopyEmailButton";

export function Footer() {
  return (
    <footer className="w-full border-t border-line bg-bg text-text mt-auto">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-12 py-12 md:py-16 flex flex-col gap-10">
        {/* Top: Statement and Action */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-line">
          <div>
            <p className="font-display text-2xl md:text-3xl text-text">
              {layoutCopy.footer.line1}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <CopyEmailButton variant="primary" showAddress />
          </div>
        </div>

        {/* Middle: Links, Clock, Toggles */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 pb-8 border-b border-line">
          {/* Social links */}
          <div className="flex flex-wrap items-center gap-6 text-ui">
            {siteConfig.linkedin && (
              <a
                href={siteConfig.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted hover:text-text underline underline-offset-4 decoration-line-strong hover:decoration-text transition-colors duration-fast focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-3"
              >
                {layoutCopy.menu.linkedinLabel}
              </a>
            )}
            {siteConfig.whatsapp && (
              <a
                href={`https://wa.me/${siteConfig.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted hover:text-text underline underline-offset-4 decoration-line-strong hover:decoration-text transition-colors duration-fast focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-3"
              >
                {layoutCopy.menu.whatsappLabel}
              </a>
            )}
            {siteConfig.instagram && (
              <a
                href={`https://instagram.com/${siteConfig.instagram}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted hover:text-text underline underline-offset-4 decoration-line-strong hover:decoration-text transition-colors duration-fast focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-3"
              >
                {layoutCopy.menu.instagramLabel}
              </a>
            )}
          </div>

          {/* Clock & Toggles */}
          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            <Clock city={layoutCopy.footer.location} />
            <div className="flex items-center gap-2">
              <ThemeToggle />
              <MotionToggle />
            </div>
          </div>
        </div>

        {/* Bottom: Legal & Privacy */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-small text-muted">
          <p>{layoutCopy.footer.legal}</p>
          <Link
            href="/privacy"
            className="underline underline-offset-4 decoration-line-strong hover:text-text hover:decoration-text transition-colors duration-fast focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-3"
          >
            {layoutCopy.footer.privacyLabel}
          </Link>
        </div>
      </div>
    </footer>
  );
}
