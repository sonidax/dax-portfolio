"use client";

import { useState } from "react";
import { homeCopy } from "@/content/copy/home";
import { useMotionPreference } from "@/hooks/useMotionPreference";

interface Candle {
  open: number;
  close: number;
  high: number;
  low: number;
  isKeyPoint?: boolean;
}

// Fixed, made-up sample candlestick data (FR-20)
const SAMPLE_CANDLES: Candle[] = [
  { open: 42, close: 46, high: 48, low: 40 },
  { open: 46, close: 44, high: 47, low: 43 },
  { open: 44, close: 48, high: 50, low: 43, isKeyPoint: true }, // Swing low point 1
  { open: 48, close: 53, high: 55, low: 47 },
  { open: 53, close: 51, high: 54, low: 50 },
  { open: 51, close: 56, high: 58, low: 50 },
  { open: 56, close: 54, high: 57, low: 52 },
  { open: 54, close: 52, high: 55, low: 51 },
  { open: 52, close: 57, high: 59, low: 51, isKeyPoint: true }, // Swing low point 2
  { open: 57, close: 62, high: 64, low: 56 },
  { open: 62, close: 60, high: 63, low: 58 },
  { open: 60, close: 65, high: 67, low: 59 },
  { open: 65, close: 63, high: 66, low: 61 },
  { open: 63, close: 61, high: 64, low: 60 },
  { open: 61, close: 68, high: 70, low: 60, isKeyPoint: true }, // Swing low point 3
  { open: 68, close: 72, high: 74, low: 67 },
  { open: 72, close: 70, high: 73, low: 69 },
  { open: 70, close: 76, high: 78, low: 69 },
];

export function TrendlineDemo({ className = "" }: { className?: string }) {
  const [step, setStep] = useState<"idle" | "analyzed" | "drawn">("idle");
  const [announcement, setAnnouncement] = useState("");
  const { motion } = useMotionPreference();
  const isReduced = motion === "reduced";

  const chartWidth = 560;
  const chartHeight = 240;
  const padX = 35;
  const padY = 25;

  const minVal = 38;
  const maxVal = 80;

  const scaleY = (val: number) => {
    return (
      chartHeight -
      padY -
      ((val - minVal) / (maxVal - minVal)) * (chartHeight - padY * 2)
    );
  };

  const candleSpacing = (chartWidth - padX * 2) / (SAMPLE_CANDLES.length - 1);

  // Key trendline points
  const p1 = { x: padX + 2 * candleSpacing, y: scaleY(43) };
  const p2 = { x: padX + 8 * candleSpacing, y: scaleY(51) };
  const p3 = { x: padX + 14 * candleSpacing, y: scaleY(60) };

  // Extended trendline path
  const lineStartX = padX;
  const lineStartY = scaleY(40.5);
  const lineEndX = chartWidth - padX / 2;
  const lineEndY = scaleY(64.5);

  const handleAnalyze = () => {
    setStep("analyzed");
    setAnnouncement("Key swing low points analyzed and highlighted");
  };

  const handleDraw = () => {
    setStep("drawn");
    setAnnouncement("Trendline drawn connecting structural support levels");
  };

  const handleReset = () => {
    setStep("idle");
    setAnnouncement("Chart reset");
  };

  return (
    <div
      className={`w-full max-w-2xl rounded-[16px] border border-line-strong bg-surface p-6 sm:p-8 flex flex-col gap-6 select-none ${className}`.trim()}
    >
      {/* Live announcement region for accessibility */}
      <span className="sr-only" role="status" aria-live="polite">
        {announcement}
      </span>

      {/* Action Buttons */}
      <div className="flex flex-wrap items-center gap-2 sm:gap-3">
        <button
          type="button"
          onClick={handleAnalyze}
          className={`min-h-[44px] px-4 py-2 text-ui font-medium rounded-pill border transition-colors duration-fast focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-3 cursor-pointer ${
            step === "analyzed"
              ? "bg-accent text-accent-ink border-accent"
              : "bg-surface text-text border-line hover:border-text"
          }`}
        >
          {homeCopy.tradingLab.demoButtons.analyze}
        </button>

        <button
          type="button"
          onClick={handleDraw}
          className={`min-h-[44px] px-4 py-2 text-ui font-medium rounded-pill border transition-colors duration-fast focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-3 cursor-pointer ${
            step === "drawn"
              ? "bg-accent text-accent-ink border-accent"
              : "bg-surface text-text border-line hover:border-text"
          }`}
        >
          {homeCopy.tradingLab.demoButtons.draw}
        </button>

        <button
          type="button"
          onClick={handleReset}
          className="min-h-[44px] px-4 py-2 text-ui text-muted rounded-pill border border-line hover:border-text hover:text-text transition-colors duration-fast focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-3 cursor-pointer"
        >
          {homeCopy.tradingLab.demoButtons.reset}
        </button>
      </div>

      {/* SVG Candlestick Chart */}
      <div className="w-full aspect-[2.3/1] bg-bg/60 rounded-[12px] border border-line p-2 flex items-center justify-center overflow-hidden">
        <svg
          viewBox={`0 0 ${chartWidth} ${chartHeight}`}
          className="w-full h-full overflow-visible"
        >
          {/* Subtle horizontal grid lines */}
          {[45, 55, 65, 75].map((level) => (
            <line
              key={level}
              x1={padX / 2}
              y1={scaleY(level)}
              x2={chartWidth - padX / 2}
              y2={scaleY(level)}
              stroke="var(--line)"
              strokeDasharray="4 4"
              strokeWidth="1"
            />
          ))}

          {/* Candlesticks */}
          {SAMPLE_CANDLES.map((c, i) => {
            const cx = padX + i * candleSpacing;
            const topY = scaleY(c.high);
            const botY = scaleY(c.low);
            const bodyTop = scaleY(Math.max(c.open, c.close));
            const bodyBot = scaleY(Math.min(c.open, c.close));
            const bodyHeight = Math.max(3, bodyBot - bodyTop);
            const isBullish = c.close >= c.open;

            return (
              <g key={i}>
                {/* Wick */}
                <line
                  x1={cx}
                  y1={topY}
                  x2={cx}
                  y2={botY}
                  stroke={isBullish ? "var(--accent)" : "var(--line-strong)"}
                  strokeWidth="1.5"
                />
                {/* Body */}
                <rect
                  x={cx - 5.5}
                  y={bodyTop}
                  width="11"
                  height={bodyHeight}
                  rx="1.5"
                  fill={isBullish ? "var(--accent)" : "var(--line-strong)"}
                />
              </g>
            );
          })}

          {/* Highlight rings on key points (Analyze chart) */}
          {(step === "analyzed" || step === "drawn") && (
            <g className="transition-opacity duration-base opacity-100">
              {[p1, p2, p3].map((pt, idx) => (
                <circle
                  key={idx}
                  cx={pt.x}
                  cy={pt.y}
                  r="7"
                  fill="none"
                  stroke="var(--accent)"
                  strokeWidth="2"
                  className={isReduced ? "" : "animate-pulse"}
                />
              ))}
            </g>
          )}

          {/* Animated Trendline (Draw trendline) */}
          {step === "drawn" && (
            <line
              x1={lineStartX}
              y1={lineStartY}
              x2={lineEndX}
              y2={lineEndY}
              stroke="var(--accent)"
              strokeWidth="2.5"
              strokeDasharray={isReduced ? "none" : "600"}
              strokeDashoffset={isReduced ? "0" : "0"}
              style={
                isReduced
                  ? undefined
                  : {
                      animation: "dash 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards",
                    }
              }
            />
          )}
        </svg>
      </div>

      {/* Demo Caption */}
      <p className="text-small text-muted italic">
        {homeCopy.tradingLab.demoCaption}
      </p>

      {/* Keyframe animation for trendline draw in CSS */}
      <style jsx>{`
        @keyframes dash {
          from {
            stroke-dashoffset: 600;
          }
          to {
            stroke-dashoffset: 0;
          }
        }
      `}</style>
    </div>
  );
}
