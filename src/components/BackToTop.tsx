"use client";

import { useEffect, useState } from "react";
import { waLink } from "@/lib/site";

export default function FloatingActions() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 650);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="pointer-events-none fixed bottom-4 right-4 z-40 flex flex-col items-end gap-2.5 md:bottom-7 md:right-7">
      <button
        type="button"
        aria-label="Back to top of page"
        onClick={() =>
          window.scrollTo({
            top: 0,
            behavior: window.matchMedia("(prefers-reduced-motion: reduce)")
              .matches
              ? "auto"
              : "smooth",
          })
        }
        className={[
          "flex h-10 w-10 items-center justify-center rounded-full border transition-all duration-300 md:h-11 md:w-11",
          "border-gold-400/60 bg-maroon-900/95 text-gold-200 shadow-[0_8px_24px_-8px_rgba(42,10,18,0.55)] backdrop-blur",
          "hover:border-gold-300 hover:bg-maroon-800 hover:text-gold-100",
          showTop
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none translate-y-3 opacity-0",
        ].join(" ")}
      >
        <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true">
          <path
            d="M8 13V3M3.4 7.6 8 3l4.6 4.6"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      <a
        href={waLink(
          "Hello Sri Sundar Mahal, I would like to enquire about booking a marriage hall.",
        )}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp with Sri Sundar Mahal"
        className="pointer-events-auto group flex h-11 items-center gap-2 rounded-full border border-gold-300/60 bg-[#1B5E3F] px-3.5 text-ivory-50 shadow-[0_10px_28px_-8px_rgba(27,94,63,0.65)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#164E34] md:h-12 md:px-4"
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
          className="shrink-0"
        >
          <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2Zm5.76 14.07c-.24.68-1.41 1.3-1.95 1.38-.5.07-1.13.1-1.82-.12-.42-.14-.96-.32-1.65-.62-2.9-1.26-4.79-4.18-4.94-4.38-.14-.19-1.18-1.57-1.18-3 0-1.43.75-2.13 1.01-2.42.26-.29.58-.36.77-.36.19 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.82 2.01.89 2.15.07.15.12.32.02.51-.1.19-.14.31-.29.48-.14.17-.31.38-.44.51-.14.14-.29.3-.13.59.17.29.74 1.22 1.59 1.98 1.09.97 2.01 1.27 2.3 1.42.29.14.46.12.63-.07.17-.19.72-.84.91-1.13.19-.29.39-.24.65-.14.26.1 1.69.8 1.98.94.29.15.48.22.55.34.07.12.07.7-.17 1.38Z" />
        </svg>
        <span className="hidden text-[11px] font-medium uppercase tracking-[0.14em] sm:inline">
          WhatsApp
        </span>
      </a>
    </div>
  );
}
