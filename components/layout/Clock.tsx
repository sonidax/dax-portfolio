"use client";

import { useSyncExternalStore } from "react";
import { layoutCopy } from "@/content/copy/layout";

export interface ClockProps {
  className?: string;
  city?: string;
}

function subscribe(callback: () => void) {
  const interval = setInterval(callback, 60000);
  return () => clearInterval(interval);
}

function getSnapshot() {
  const formatter = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
  return formatter.format(new Date());
}

function getServerSnapshot() {
  return "";
}

export function Clock({ className = "", city = layoutCopy.clock.city }: ClockProps) {
  const timeString = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  if (!timeString) {
    return (
      <span
        className={`inline-flex items-center text-ui text-muted ${className}`.trim()}
        aria-label={`${city} local time`}
      >
        <span>{city}</span>
        <span className="ml-2 font-medium text-text tabular-nums">--:--</span>
      </span>
    );
  }

  return (
    <span
      className={`inline-flex items-center text-ui text-muted ${className}`.trim()}
      aria-label={`${city} local time: ${timeString}`}
    >
      <span>{city}</span>
      <span className="ml-2 font-medium text-text tabular-nums">{timeString}</span>
    </span>
  );
}
