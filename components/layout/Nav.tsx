"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { siteConfig } from "@/content/site";
import { layoutCopy } from "@/content/copy/layout";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { MotionToggle } from "@/components/layout/MotionToggle";
import { MenuOverlay } from "@/components/layout/MenuOverlay";

export function Nav() {
  const [isVisible, setIsVisible] = useState(true);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      // Don't hide nav if menu is open
      if (isMenuOpen) return;

      const currentScrollY = window.scrollY;

      // Always show at top of page
      if (currentScrollY < 40) {
        setIsVisible(true);
      } else if (currentScrollY > lastScrollY.current + 5) {
        // Scrolling down
        setIsVisible(false);
      } else if (currentScrollY < lastScrollY.current - 5) {
        // Scrolling up
        setIsVisible(true);
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isMenuOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 bg-bg/90 backdrop-blur-md border-b border-line transition-transform duration-base ${
          isVisible ? "translate-y-0" : "-translate-y-full"
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-12 h-16 sm:h-20 flex items-center justify-between gap-2 sm:gap-4">
          {/* Left: Brand */}
          <Link
            href="/"
            className="text-ui font-medium uppercase tracking-wider text-text hover:text-accent transition-colors duration-fast focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-3 select-none shrink-0"
          >
            {layoutCopy.nav.brand}
          </Link>

          {/* Center: Nav links (Work, About, Contact) */}
          <nav aria-label="Main" className="hidden md:flex items-center gap-8">
            {siteConfig.navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-ui text-muted hover:text-text transition-colors duration-fast focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-3"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Right: ThemeToggle, MotionToggle, Menu button */}
          <div className="flex items-center gap-1 sm:gap-2">
            <ThemeToggle className="hidden sm:inline-flex" />
            <MotionToggle className="hidden lg:inline-flex" />
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setIsMenuOpen(true)}
              aria-label={layoutCopy.nav.menuOpen}
              aria-expanded={isMenuOpen}
              className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] px-3.5 py-2 text-ui font-medium rounded-pill border border-line hover:border-text transition-colors duration-fast focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-3 select-none"
            >
              {layoutCopy.nav.menuOpen}
            </button>
          </div>
        </div>
      </header>

      <MenuOverlay
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
        triggerRef={menuButtonRef}
      />
    </>
  );
}
