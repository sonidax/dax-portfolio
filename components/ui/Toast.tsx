"use client";

import { useEffect, useState } from "react";

const TOAST_EVENT = "dax-toast";

export function showToast(message: string) {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent(TOAST_EVENT, { detail: message }));
  }
}

export function Toast() {
  const [message, setMessage] = useState<string | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let timer: NodeJS.Timeout | null = null;

    const handleToast = (e: Event) => {
      const customEvent = e as CustomEvent<string>;
      if (!customEvent.detail) return;

      if (timer) clearTimeout(timer);
      setMessage(customEvent.detail);
      setVisible(true);

      timer = setTimeout(() => {
        setVisible(false);
      }, 3000);
    };

    window.addEventListener(TOAST_EVENT, handleToast);
    return () => {
      window.removeEventListener(TOAST_EVENT, handleToast);
      if (timer) clearTimeout(timer);
    };
  }, []);

  if (!message && !visible) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className={`fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-5 py-3 rounded-pill bg-surface text-text border border-line text-ui shadow-none transition-all duration-base ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2 pointer-events-none"
      }`}
    >
      {message}
    </div>
  );
}
