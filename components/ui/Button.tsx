import React from "react";
import Link from "next/link";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary";
  href?: string;
  external?: boolean;
}

export function Button({
  variant = "primary",
  href,
  external,
  className = "",
  children,
  ...props
}: ButtonProps) {
  const baseClasses =
    "inline-flex items-center justify-center min-h-[48px] px-6 text-ui font-medium rounded-pill transition-colors duration-fast focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-3 disabled:opacity-50 disabled:pointer-events-none select-none";

  const variantClasses =
    variant === "primary"
      ? "bg-accent text-accent-ink hover:opacity-90 active:opacity-95"
      : "bg-transparent text-text border border-line-strong hover:border-text active:bg-surface";

  const combinedClasses = `${baseClasses} ${variantClasses} ${className}`.trim();

  if (href) {
    if (external) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={combinedClasses}
        >
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={combinedClasses}>
        {children}
      </Link>
    );
  }

  return (
    <button className={combinedClasses} {...props}>
      {children}
    </button>
  );
}
