"use client";

import { useSyncExternalStore } from "react";
import { layoutCopy } from "@/content/copy/layout";

const THEME_EVENT = "dax-theme-change";

function subscribeTheme(callback: () => void) {
  window.addEventListener(THEME_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(THEME_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

function getThemeSnapshot(): "dark" | "light" {
  const current = document.documentElement.getAttribute("data-theme") as "dark" | "light" | null;
  if (current === "dark" || current === "light") return current;
  const stored = localStorage.getItem("theme") as "dark" | "light" | null;
  return stored === "light" ? "light" : "dark";
}

function getThemeServerSnapshot(): "dark" | "light" {
  return "dark";
}

const emptySubscribe = () => () => {};

export function ThemeToggle({ className = "" }: { className?: string }) {
  const mounted = useSyncExternalStore(emptySubscribe, () => true, () => false);
  const theme = useSyncExternalStore(subscribeTheme, getThemeSnapshot, getThemeServerSnapshot);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    try {
      localStorage.setItem("theme", next);
      document.documentElement.setAttribute("data-theme", next);
      window.dispatchEvent(new CustomEvent(THEME_EVENT));
    } catch {
      // storage unavailable
    }
  };

  const isLight = mounted ? theme === "light" : false;

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isLight}
      aria-label={`Current theme: ${theme}. Click to switch theme.`}
      onClick={toggleTheme}
      className={`inline-flex items-center justify-center gap-1.5 min-h-[44px] min-w-[44px] px-3 py-2 text-ui rounded-pill transition-colors duration-fast focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-3 cursor-pointer select-none ${className}`.trim()}
    >
      <span className={!mounted || theme === "dark" ? "text-text font-medium" : "text-muted"}>
        {layoutCopy.toggles.theme.dark}
      </span>
      <span className="text-line-strong select-none" aria-hidden="true">
        /
      </span>
      <span className={mounted && theme === "light" ? "text-text font-medium" : "text-muted"}>
        {layoutCopy.toggles.theme.light}
      </span>
    </button>
  );
}
