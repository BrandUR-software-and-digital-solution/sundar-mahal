"use client";

import Image from "@/components/SiteImage";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { motion } from "motion/react";
import {
  galleryCategories,
  galleryItems,
  matchesGalleryCategory,
  type GalleryCategory,
} from "@/lib/gallery";

type Filter = "All" | GalleryCategory;

export default function GalleryGrid({
  initial,
  limit,
  showFilters = true,
}: {
  initial?: Filter;
  limit?: number;
  showFilters?: boolean;
}) {
  const [filter, setFilter] = useState<Filter>(initial ?? "All");
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const touchStartX = useRef<number | null>(null);

  const items = useMemo(() => {
    const base = galleryItems.filter((item) =>
      matchesGalleryCategory(item, filter),
    );
    return limit ? base.slice(0, limit) : base;
  }, [filter, limit]);

  const close = useCallback(() => setOpenIndex(null), []);
  const step = useCallback(
    (dir: number) =>
      setOpenIndex((i) =>
        i === null ? null : (i + dir + items.length) % items.length,
      ),
    [items.length],
  );

  useEffect(() => {
    if (openIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [openIndex, close, step]);

  const active = openIndex === null ? null : items[openIndex];

  return (
    <div>
      {showFilters && (
        <div
          role="group"
          aria-label="Filter gallery by venue or occasion"
          className="no-scrollbar -mx-[var(--gutter)] flex gap-2 overflow-x-auto px-[var(--gutter)] pb-1 md:mx-0 md:flex-wrap md:px-0"
        >
          {(["All", ...galleryCategories] as Filter[]).map((c) => {
            const isActive = filter === c;
            return (
              <button
                key={c}
                type="button"
                aria-pressed={isActive}
                onClick={() => {
                  setFilter(c);
                  setOpenIndex(null);
                }}
                className={[
                  "shrink-0 rounded-full border px-4 py-2 text-[11px] font-medium uppercase tracking-[0.13em] transition-colors",
                  isActive
                    ? "border-maroon-800 bg-maroon-800 text-ivory-50"
                    : "border-beige-300 bg-ivory-50 text-charcoal-600 hover:border-maroon-800 hover:text-maroon-800",
                ].join(" ")}
              >
                {c}
              </button>
            );
          })}
        </div>
      )}

      <p className="mt-5 text-[12px] uppercase tracking-[0.14em] text-charcoal-400">
        {items.length} {items.length === 1 ? "photograph" : "photographs"}
        {filter !== "All" && ` · ${filter}`}
      </p>

      <ul className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 lg:grid-cols-4">
        {items.map((item, i) => (
          <motion.li
            key={item.src}
            layout
            initial={{ opacity: 0.7 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.35 }}
            className={[
              "min-w-0",
              item.wide && filter === "All" ? "col-span-2" : "",
            ].join(" ")}
          >
            <button
              type="button"
              onClick={() => setOpenIndex(i)}
              className={[
                "frame frame-zoom group relative block w-full text-left",
                item.wide && filter === "All" ? "aspect-[16/9]" : "aspect-[4/3]",
              ].join(" ")}
              aria-label={`Open photograph: ${item.alt}`}
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                loading="lazy"
                sizes={
                  item.wide && filter === "All"
                    ? "(max-width: 768px) 100vw, 50vw"
                    : "(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
                }
                className="object-cover"
              />
              <span className="absolute inset-0 bg-gradient-to-t from-maroon-950/70 via-maroon-950/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <span className="absolute inset-x-0 bottom-0 translate-y-2 p-3 text-[10px] uppercase tracking-[0.14em] text-ivory-50 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                {item.venue} · {item.tag}
              </span>
            </button>
          </motion.li>
        ))}
      </ul>

      {active && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Photograph viewer"
          className="fixed inset-0 z-[80] flex flex-col bg-maroon-950/97 backdrop-blur-sm"
          onClick={(e) => {
            if (e.target === e.currentTarget) close();
          }}
          onTouchStart={(e) => {
            touchStartX.current = e.touches[0]?.clientX ?? null;
          }}
          onTouchEnd={(e) => {
            if (touchStartX.current === null) return;
            const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
            const delta = endX - touchStartX.current;
            if (Math.abs(delta) > 48) {
              step(delta < 0 ? 1 : -1);
            }
            touchStartX.current = null;
          }}
        >
          <div className="flex items-center justify-between px-4 py-4 md:px-8">
            <p className="text-[11px] uppercase tracking-[0.16em] text-ivory-50/70">
              {active.venue} · {active.tag}
              <span className="ml-3 tabular-nums text-ivory-50/45">
                {(openIndex ?? 0) + 1}/{items.length}
              </span>
            </p>
            <button
              ref={closeRef}
              type="button"
              onClick={close}
              className="flex h-10 w-10 items-center justify-center text-ivory-50/75 transition-colors hover:text-ivory-50"
              aria-label="Close viewer"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
                <path
                  d="M2 2l12 12M14 2L2 14"
                  stroke="currentColor"
                  strokeWidth="1.2"
                />
              </svg>
            </button>
          </div>

          <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 pb-4 md:px-16">
            <div className="relative h-full w-full">
              <Image
                src={active.src}
                alt={active.alt}
                fill
                sizes="100vw"
                className="object-contain"
                priority
              />
            </div>
          </div>

          <div className="flex items-center justify-between gap-4 px-4 py-5 md:px-8">
            <button
              type="button"
              onClick={() => step(-1)}
              className="btn btn-ghost-light !min-h-[44px] !px-4"
              aria-label="Previous photograph"
            >
              Prev
            </button>
            <p className="hidden max-w-xl text-center text-[12.5px] leading-relaxed text-ivory-50/65 md:block">
              {active.alt}
            </p>
            <button
              type="button"
              onClick={() => step(1)}
              className="btn btn-ghost-light !min-h-[44px] !px-4"
              aria-label="Next photograph"
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
