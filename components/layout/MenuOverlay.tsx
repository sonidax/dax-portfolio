"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { siteConfig } from "@/content/site";
import { layoutCopy } from "@/content/copy/layout";
import { CopyEmailButton } from "@/components/ui/CopyEmailButton";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { MotionToggle } from "@/components/layout/MotionToggle";
import { useSmoothScroll } from "@/components/layout/SmoothScrollProvider";
import { TransitionLink } from "@/components/layout/TransitionLink";

export interface MenuOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  triggerRef?: React.RefObject<HTMLButtonElement | null>;
}

export function MenuOverlay({ isOpen, onClose, triggerRef }: MenuOverlayProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const { stop, start } = useSmoothScroll();

  // Focus trap, Escape key, and body scroll lock
  useEffect(() => {
    if (!isOpen) return;

    // Stop Lenis smooth scroll
    stop();

    const triggerEl = triggerRef?.current;

    // Lock background scroll
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    // Focus the first focusable element inside the dialog
    const focusableSelector =
      'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])';

    const getFocusableElements = () => {
      if (!dialogRef.current) return [];
      return Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>(focusableSelector)
      ).filter((el) => el.offsetParent !== null);
    };

    const focusables = getFocusableElements();
    if (focusables.length > 0) {
      focusables[0].focus();
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }

      if (e.key === "Tab") {
        const elements = getFocusableElements();
        if (elements.length === 0) return;

        const first = elements[0];
        const last = elements[elements.length - 1];

        if (e.shiftKey) {
          if (document.activeElement === first) {
            e.preventDefault();
            last.focus();
          }
        } else {
          if (document.activeElement === last) {
            e.preventDefault();
            first.focus();
          }
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      start();
      // Restore focus to trigger button
      if (triggerEl) {
        triggerEl.focus();
      }
    };
  }, [isOpen, onClose, triggerRef, stop, start]);

  if (!isOpen) return null;

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label="Main menu"
      className="fixed inset-0 z-50 flex flex-col justify-between bg-bg text-text p-6 md:p-12 overflow-y-auto"
    >
      {/* Top bar of overlay */}
      <div className="flex items-center justify-between border-b border-line pb-4">
        <Link
          href="/"
          onClick={onClose}
          className="text-ui font-medium tracking-wide uppercase focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-3"
        >
          {siteConfig.name}
        </Link>
        <button
          type="button"
          onClick={onClose}
          aria-label={layoutCopy.menu.closeLabel}
          className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] px-4 py-2 text-ui font-medium rounded-pill border border-line hover:border-text transition-colors duration-fast focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-3"
        >
          {layoutCopy.menu.closeLabel}
        </button>
      </div>

      {/* Main navigation list */}
      <nav aria-label="Overlay navigation" className="my-auto py-8">
        <ol className="flex flex-col gap-6 md:gap-8 max-w-4xl list-none p-0 m-0">
          {/* 01 Work + Chapters */}
          <li className="flex flex-col gap-3">
            <div className="flex items-baseline gap-4">
              <span className="text-ui text-muted font-normal select-none">
                {layoutCopy.menu.workNumber}
              </span>
              <Link
                href="/work"
                onClick={onClose}
                className="font-display text-3xl sm:text-4xl md:text-5xl text-text hover:text-accent transition-colors duration-fast focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-3"
              >
                {layoutCopy.menu.workLabel}
              </Link>
            </div>
            {/* 4 Chapters nested list */}
            <ul className="flex flex-col gap-2 pl-9 sm:pl-10 md:pl-12 list-none p-0 m-0 mt-1">
              {siteConfig.chapters.map((chap) => (
                <li key={chap.slug}>
                  <TransitionLink
                    href={`/${chap.slug}/`}
                    world={chap.world}
                    onClick={onClose}
                    className="inline-flex items-center min-h-[44px] text-body text-muted hover:text-text italic transition-colors duration-fast focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-3"
                  >
                    {chap.title}
                  </TransitionLink>
                </li>
              ))}
            </ul>
          </li>

          {/* 02 About */}
          <li className="flex items-baseline gap-4">
            <span className="text-ui text-muted font-normal select-none">
              {layoutCopy.menu.aboutNumber}
            </span>
            <Link
              href="/about"
              onClick={onClose}
              className="font-display text-3xl sm:text-4xl md:text-5xl text-text hover:text-accent transition-colors duration-fast focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-3"
            >
              {layoutCopy.menu.aboutLabel}
            </Link>
          </li>

          {/* 03 Contact */}
          <li className="flex items-baseline gap-4">
            <span className="text-ui text-muted font-normal select-none">
              {layoutCopy.menu.contactNumber}
            </span>
            <Link
              href="/contact"
              onClick={onClose}
              className="font-display text-3xl sm:text-4xl md:text-5xl text-text hover:text-accent transition-colors duration-fast focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-3"
            >
              {layoutCopy.menu.contactLabel}
            </Link>
          </li>
        </ol>
      </nav>

      {/* Bottom bar of overlay */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-t border-line pt-6">
        <div className="flex flex-wrap items-center gap-4 text-ui">
          <CopyEmailButton variant="plain" showAddress className="min-h-[44px] text-muted hover:text-text underline underline-offset-4" />
          {siteConfig.whatsapp && (
            <a
              href={`https://wa.me/${siteConfig.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center min-h-[44px] text-muted hover:text-text underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-3"
            >
              {layoutCopy.menu.whatsappLabel}
            </a>
          )}
          {siteConfig.instagram && (
            <a
              href={`https://instagram.com/${siteConfig.instagram}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center min-h-[44px] text-muted hover:text-text underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-3"
            >
              {layoutCopy.menu.instagramLabel}
            </a>
          )}
          {siteConfig.linkedin && (
            <a
              href={siteConfig.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center min-h-[44px] text-muted hover:text-text underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-3"
            >
              {layoutCopy.menu.linkedinLabel}
            </a>
          )}
        </div>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <MotionToggle />
        </div>
      </div>
    </div>
  );
}
