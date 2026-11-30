"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { World, WORLD_HUES } from "@/lib/world";

interface TransitionEventDetail {
  href: string;
  world: World;
  hue: number;
}

const TRANSITION_EVENT = "dax-chapter-transition";

export function triggerChapterTransition(href: string, world: World) {
  if (typeof window === "undefined") return;

  const isReduced =
    document.documentElement.getAttribute("data-motion") === "reduced";

  if (isReduced) {
    window.location.href = href;
    return;
  }

  const hue = WORLD_HUES[world] ?? 158;
  window.dispatchEvent(
    new CustomEvent<TransitionEventDetail>(TRANSITION_EVENT, {
      detail: { href, world, hue },
    })
  );
}

export interface TransitionLinkProps
  extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  world?: World;
  children: React.ReactNode;
  className?: string;
}

export function TransitionLink({
  href,
  world,
  children,
  className = "",
  onClick,
  ...props
}: TransitionLinkProps) {
  // If world is not explicitly passed, infer from href
  const inferredWorld: World | undefined =
    world ||
    (href.includes("ai-ads")
      ? "ads"
      : href.includes("websites")
      ? "web"
      : href.includes("digital-cards")
      ? "cards"
      : href.includes("trading")
      ? "lab"
      : undefined);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (onClick) {
      onClick(e);
    }

    if (
      e.defaultPrevented ||
      e.button !== 0 ||
      e.metaKey ||
      e.ctrlKey ||
      e.altKey ||
      e.shiftKey
    ) {
      return;
    }

    if (!inferredWorld) {
      return;
    }

    const isReduced =
      document.documentElement.getAttribute("data-motion") === "reduced";

    if (isReduced) {
      return;
    }

    e.preventDefault();
    triggerChapterTransition(href, inferredWorld);
  };

  return (
    <Link href={href} onClick={handleClick} className={className} {...props}>
      {children}
    </Link>
  );
}

export function TransitionOverlay() {
  const router = useRouter();
  const pathname = usePathname();
  const [active, setActive] = useState(false);
  const [color, setColor] = useState<string>("transparent");
  const [prevPathname, setPrevPathname] = useState(pathname);

  // React pattern: adjust state during render when prop/pathname changes
  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    if (active) {
      setActive(false);
    }
  }

  useEffect(() => {
    const handleTransition = (e: Event) => {
      const { href, world, hue } = (e as CustomEvent<TransitionEventDetail>).detail;

      const theme =
        document.documentElement.getAttribute("data-theme") || "dark";
      const bg =
        theme === "dark"
          ? `oklch(0.15 0.030 ${hue})`
          : `oklch(0.975 0.016 ${hue})`;

      setColor(bg);
      setActive(true);

      // Immediately set the hue and world on <html> so the incoming page mounts in the target color
      document.documentElement.style.setProperty("--h", hue.toString());
      document.documentElement.setAttribute("data-world", world);

      setTimeout(() => {
        router.push(href);
      }, 250);
    };

    window.addEventListener(TRANSITION_EVENT, handleTransition);
    return () => window.removeEventListener(TRANSITION_EVENT, handleTransition);
  }, [router]);

  return (
    <div
      aria-hidden="true"
      style={{
        backgroundColor: color,
        opacity: active ? 1 : 0,
        pointerEvents: active ? "auto" : "none",
        transition: "opacity 250ms cubic-bezier(0.65, 0, 0.35, 1)",
      }}
      className="fixed inset-0 z-[100]"
    />
  );
}
