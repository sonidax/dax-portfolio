"use client";

import React from "react";
import { siteConfig } from "@/content/site";
import { layoutCopy } from "@/content/copy/layout";
import { showToast } from "@/components/ui/Toast";

export interface CopyEmailButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "plain";
  showAddress?: boolean;
}

export function CopyEmailButton({
  variant = "secondary",
  showAddress = false,
  className = "",
  children,
  onClick,
  ...props
}: CopyEmailButtonProps) {
  const handleCopy = async (e: React.MouseEvent<HTMLButtonElement>) => {
    if (onClick) onClick(e);
    try {
      if (navigator?.clipboard?.writeText) {
        await navigator.clipboard.writeText(siteConfig.email);
      } else {
        // Fallback for older environments
        const textArea = document.createElement("textarea");
        textArea.value = siteConfig.email;
        textArea.style.position = "fixed";
        textArea.style.opacity = "0";
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        document.execCommand("copy");
        document.body.removeChild(textArea);
      }
      showToast(layoutCopy.toast.emailCopied);
    } catch {
      showToast(siteConfig.email);
    }
  };

  const displayText = children ?? (showAddress ? siteConfig.email : layoutCopy.footer.copyEmail);

  if (variant === "plain") {
    return (
      <button
        type="button"
        onClick={handleCopy}
        className={`inline-flex items-center text-left transition-colors duration-fast focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-3 select-none ${className}`.trim()}
        aria-label={`${layoutCopy.footer.copyEmail} (${siteConfig.email})`}
        {...props}
      >
        {displayText}
      </button>
    );
  }

  const baseClasses =
    "inline-flex items-center justify-center min-h-[48px] px-6 text-ui font-medium rounded-pill transition-colors duration-fast focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-3 select-none cursor-pointer";

  const variantClasses =
    variant === "primary"
      ? "bg-accent text-accent-ink hover:opacity-90 active:opacity-95"
      : "bg-transparent text-text border border-line-strong hover:border-text active:bg-surface";

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={`${baseClasses} ${variantClasses} ${className}`.trim()}
      aria-label={`${layoutCopy.footer.copyEmail}: ${siteConfig.email}`}
      {...props}
    >
      {displayText}
    </button>
  );
}
