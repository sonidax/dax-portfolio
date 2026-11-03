"use client";

import { useSyncExternalStore, useState } from "react";

const WORLDS = [
  { id: "web", name: "Emerald (Web)", hue: 158 },
  { id: "ads", name: "Indigo (Ads)", hue: 272 },
  { id: "cards", name: "Saffron (Cards)", hue: 78 },
  { id: "lab", name: "Cyan (Lab)", hue: 215 },
] as const;

function subscribeTheme(callback: () => void) {
  if (typeof MutationObserver === "undefined") return () => {};
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });
  return () => observer.disconnect();
}

function getThemeSnapshot(): "dark" | "light" {
  if (typeof document === "undefined") return "dark";
  const val = document.documentElement.getAttribute("data-theme");
  return val === "light" ? "light" : "dark";
}

function getThemeServerSnapshot(): "dark" | "light" {
  return "dark";
}

export default function DevTokensPage() {
  const theme = useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    getThemeServerSnapshot
  );
  const [activeWorldIndex, setActiveWorldIndex] = useState(0);

  const toggleTheme = () => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", nextTheme);
    try {
      localStorage.setItem("theme", nextTheme);
    } catch {}
  };

  const cycleWorld = () => {
    const nextIndex = (activeWorldIndex + 1) % WORLDS.length;
    setActiveWorldIndex(nextIndex);
    const nextWorld = WORLDS[nextIndex].id;
    document.documentElement.setAttribute("data-world", nextWorld);
  };

  return (
    <div className="p-8 max-w-6xl mx-auto space-y-12">
      <header className="space-y-4">
        <h1 className="font-display text-5xl md:text-7xl font-normal tracking-tight">
          DAX SONI
        </h1>
        <p className="font-text text-xl max-w-2xl text-muted">
          Founder of Vertex360. Creative technologist and engineer building AI
          ads, websites, digital business cards, and financial interfaces.
        </p>

        <div className="flex gap-4 pt-4">
          <button
            type="button"
            onClick={toggleTheme}
            className="px-4 py-2 border border-line-strong rounded-pill bg-surface text-text hover:bg-accent hover:text-accent-ink transition-colors cursor-pointer"
          >
            Switch theme ({theme})
          </button>
          <button
            type="button"
            onClick={cycleWorld}
            className="px-4 py-2 border border-line-strong rounded-pill bg-surface text-text hover:bg-accent hover:text-accent-ink transition-colors cursor-pointer"
          >
            Switch world ({WORLDS[activeWorldIndex].name})
          </button>
        </div>
      </header>

      <section className="space-y-6">
        <h2 className="font-display text-2xl font-normal">Color worlds</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {WORLDS.map((world) => (
            <div
              key={world.id}
              data-world={world.id}
              className="p-5 rounded-media border border-line bg-surface space-y-4"
            >
              <div>
                <h3 className="font-display text-lg text-text">{world.name}</h3>
                <span className="text-xs text-muted font-text">
                  Hue {world.hue}° (data-world=&quot;{world.id}&quot;)
                </span>
              </div>

              <div className="space-y-2 text-sm font-text">
                <div className="p-3 rounded-input bg-bg border border-line text-text flex justify-between items-center">
                  <span>Background</span>
                  <span className="text-xs text-muted">--bg</span>
                </div>
                <div className="p-3 rounded-input bg-surface border border-line text-text flex justify-between items-center">
                  <span>Surface</span>
                  <span className="text-xs text-muted">--surface</span>
                </div>
                <div className="p-3 rounded-input border border-line-strong text-text flex justify-between items-center">
                  <span>Line strong</span>
                  <span className="text-xs text-muted">--line-strong</span>
                </div>
                <div className="p-3 rounded-input bg-bg text-text flex justify-between items-center">
                  <span>Main text</span>
                  <span className="text-xs text-muted">--text</span>
                </div>
                <div className="p-3 rounded-input bg-bg text-muted flex justify-between items-center">
                  <span>Muted text</span>
                  <span className="text-xs text-muted">--muted</span>
                </div>
                <div className="p-3 rounded-input bg-accent text-accent-ink font-medium flex justify-between items-center">
                  <span>Accent &amp; ink</span>
                  <span className="text-xs opacity-75">--accent</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
