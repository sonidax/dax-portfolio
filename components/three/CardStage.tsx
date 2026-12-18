"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Canvas } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import { cards } from "@/content/cards";
import { CardModel } from "@/components/three/CardModel";
import { CardSwitcher } from "@/components/three/CardSwitcher";
import { StaticCardFallback } from "@/components/three/StaticCardFallback";
import { useMotionPreference } from "@/hooks/useMotionPreference";

function checkWebGLSupport(): boolean {
  if (typeof window === "undefined") return false;
  if (
    typeof navigator !== "undefined" &&
    navigator.hardwareConcurrency &&
    navigator.hardwareConcurrency <= 2
  ) {
    return false;
  }
  try {
    const canvas = document.createElement("canvas");
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext("webgl") || canvas.getContext("experimental-webgl"))
    );
  } catch {
    return false;
  }
}

const emptySubscribe = () => () => {};

export function CardStage({ className = "" }: { className?: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeId, setActiveId] = useState<string>(cards[0]?.id || "insurance");
  const [isIntersecting, setIsIntersecting] = useState<boolean>(true);

  // Use useSyncExternalStore for client-side capability check (no cascading render)
  const isSupported = useSyncExternalStore(
    emptySubscribe,
    checkWebGLSupport,
    () => false
  );

  const { motion } = useMotionPreference();
  const isReducedMotion = motion === "reduced";

  useEffect(() => {
    // Pause frame loop when off-screen
    const el = containerRef.current;
    if (el && typeof IntersectionObserver !== "undefined") {
      const observer = new IntersectionObserver(
        ([entry]) => {
          setIsIntersecting(entry.isIntersecting);
        },
        { threshold: 0.05 }
      );
      observer.observe(el);

      return () => {
        observer.disconnect();
      };
    }
  }, []);

  const activeIndex = cards.findIndex((c) => c.id === activeId);
  const activeCard = cards[activeIndex] || cards[0];

  // Arrow key navigation when stage has focus
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      const nextIndex = (activeIndex + 1) % cards.length;
      setActiveId(cards[nextIndex].id);
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      const prevIndex = (activeIndex - 1 + cards.length) % cards.length;
      setActiveId(cards[prevIndex].id);
    }
  };

  // If WebGL is not supported, or low concurrency (<= 2), use static fallback
  if (!isSupported) {
    return <StaticCardFallback initialId={activeId} className={className} />;
  }

  return (
    <div
      ref={containerRef}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      role="region"
      aria-label="3D business card interactive stage"
      className={`flex flex-col items-center gap-4 w-full max-w-[420px] mx-auto focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-4 rounded-[16px] ${className}`.trim()}
    >
      {/* 3D Canvas Box (framed for both landscape and portrait cards) */}
      <div className="aspect-[1.2/1] w-full rounded-[16px] border border-line-strong bg-transparent relative overflow-hidden select-none cursor-grab active:cursor-grabbing">
        <Canvas
          frameloop={isIntersecting ? "always" : "never"}
          gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
          dpr={[1, 2]}
          camera={{ position: [0, 0, 4.5], fov: 45 }}
          className="w-full h-full"
        >
          {/* Ambient & soft key directional light */}
          <ambientLight intensity={0.5} />
          <directionalLight position={[3, 4, 5]} intensity={1.6} />

          {/* Procedural Environment from Lightformer (zero remote network requests) */}
          <Environment resolution={256}>
            <Lightformer
              form="rect"
              intensity={2}
              position={[0, 6, -2]}
              scale={[12, 6, 1]}
            />
            <Lightformer
              form="rect"
              intensity={1.5}
              position={[-6, 0, -1]}
              scale={[10, 3, 1]}
            />
            <Lightformer
              form="rect"
              intensity={1.2}
              position={[6, 1, 0]}
              scale={[10, 3, 1]}
            />
          </Environment>

          <CardModel card={activeCard} isReducedMotion={isReducedMotion} />
        </Canvas>
      </div>

      {/* Switcher below the stage */}
      <CardSwitcher activeId={activeId} onSelect={setActiveId} />
    </div>
  );
}

export default CardStage;
