"use client";

import Image from "@/components/SiteImage";
import Link from "next/link";
import { useState } from "react";
import { motion } from "motion/react";
import { venues } from "@/lib/venues";

/**
 * Interactive Image Accordion for desktop visitors to preview the five
 * distinct halls at a glance before diving into full specifications.
 */
export default function VenueShowcaseInteractive() {
  const [activeSlug, setActiveSlug] = useState(venues[0].slug);

  return (
    <div className="hidden lg:block">
      <div
        className="flex h-[460px] gap-3 overflow-hidden"
        role="region"
        aria-label="Interactive five-hall preview"
      >
        {venues.map((v, i) => {
          const active = v.slug === activeSlug;
          return (
            <motion.div
              key={v.slug}
              layout
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              onClick={() => setActiveSlug(v.slug)}
              onMouseEnter={() => setActiveSlug(v.slug)}
              className={[
                "relative cursor-pointer overflow-hidden border border-gold-400/30 bg-maroon-950",
                active ? "flex-[3.2]" : "flex-[0.85]",
              ].join(" ")}
            >
              <Image
                src={v.hero.src}
                alt={v.hero.alt}
                fill
                sizes="(max-width: 1400px) 45vw, 640px"
                className={[
                  "object-cover transition-transform duration-700",
                  active ? "scale-105" : "scale-100 opacity-75",
                ].join(" ")}
              />
              <div
                className={[
                  "absolute inset-0 transition-opacity duration-500",
                  active
                    ? "bg-gradient-to-t from-maroon-950 via-maroon-950/45 to-transparent"
                    : "bg-maroon-950/60 hover:bg-maroon-950/45",
                ].join(" ")}
              />

              {/* Collapsed vertical label */}
              {!active && (
                <button
                  type="button"
                  onClick={() => setActiveSlug(v.slug)}
                  aria-label={`Preview ${v.name}`}
                  className="absolute inset-0 flex flex-col items-center justify-between py-6 text-ivory-50"
                >
                  <span className="text-[11px] font-medium tabular-nums tracking-[0.2em] text-gold-300">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span
                    className="font-display text-[20px] tracking-wide whitespace-nowrap"
                    style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
                  >
                    {v.name}
                  </span>
                  <span className="text-[9px] uppercase tracking-[0.16em] text-ivory-50/70">
                    {v.capacityMax.toLocaleString("en-IN")}
                  </span>
                </button>
              )}

              {/* Expanded content */}
              {active && (
                <div className="absolute inset-x-0 bottom-0 p-7 text-ivory-50">
                  <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-gold-300">
                    {String(i + 1).padStart(2, "0")} · {v.kind}
                  </p>
                  <div className="mt-2 flex flex-wrap items-baseline justify-between gap-4">
                    <h3 className="font-display text-[32px] leading-tight text-ivory-50">
                      {v.name}
                    </h3>
                    <span className="border border-gold-300/45 bg-maroon-950/60 px-3 py-1 text-[11px] uppercase tracking-[0.14em] text-gold-200 backdrop-blur-sm">
                      {v.capacity}
                    </span>
                  </div>
                  <p className="mt-2.5 max-w-xl text-[14px] leading-relaxed text-ivory-50/80 line-clamp-2">
                    {v.intro}
                  </p>
                  <div className="mt-5 flex items-center gap-5">
                    <Link
                      href={`/halls/${v.slug}`}
                      className="btn btn-gold !min-h-[40px] !px-5 !text-[11px]"
                    >
                      Explore Venue
                    </Link>
                    <span className="text-[12px] text-ivory-50/75">
                      Dining: {v.dining}
                    </span>
                  </div>
                </div>
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

