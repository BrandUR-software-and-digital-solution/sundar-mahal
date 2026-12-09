"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import VideoPlayer from "@/components/VideoShowcase";
import { venueVideos } from "@/lib/videos";
import { venues } from "@/lib/venues";

/**
 * Scroll-driven cinema expansion for Section 05 (Venue Video Showcase).
 * Allows switching between all five halls cleanly while downloading zero video
 * bytes until the visitor presses play.
 */
export default function ScrollVideoHero() {
  const [activeSlug, setActiveSlug] = useState(venueVideos[0].slug);
  const frameWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.innerWidth < 768) return;

    gsap.registerPlugin(ScrollTrigger);
    const el = frameWrapRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { scale: 0.91, borderRadius: "8px" },
        {
          scale: 1,
          borderRadius: "2px",
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
            end: "top 28%",
            scrub: true,
          },
        },
      );
    }, frameWrapRef);

    return () => ctx.revert();
  }, []);

  const currentVideo =
    venueVideos.find((v) => v.slug === activeSlug) ?? venueVideos[0];
  const currentVenue = venues.find((v) => v.slug === currentVideo.slug);

  return (
    <div>
      {/* Hall film selector tabs */}
      <div
        role="tablist"
        aria-label="Select a hall video"
        className="no-scrollbar -mx-[var(--gutter)] flex gap-2 overflow-x-auto px-[var(--gutter)] pb-2 md:mx-0 md:flex-wrap md:px-0"
      >
        {venueVideos.map((v, i) => {
          const isActive = v.slug === currentVideo.slug;
          return (
            <button
              key={v.slug}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveSlug(v.slug)}
              className={[
                "shrink-0 border px-4 py-2.5 text-left transition-all duration-300",
                isActive
                  ? "border-gold-300 bg-gold-500 text-maroon-950"
                  : "border-white/15 bg-white/5 text-ivory-50/80 hover:border-gold-300/60 hover:text-ivory-50",
              ].join(" ")}
            >
              <span className="block text-[9.5px] uppercase tracking-[0.18em] opacity-75">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="mt-0.5 block font-display text-[17px] leading-tight">
                {v.name}
              </span>
            </button>
          );
        })}
      </div>

      {/* Scroll-expanding main cinema stage */}
      <div
        ref={frameWrapRef}
        className="mt-7 overflow-hidden border border-gold-400/35 bg-maroon-900/60 p-2 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.65)] md:p-3"
      >
        <VideoPlayer
          key={currentVideo.slug}
          video={currentVideo}
          sizes="(max-width: 1024px) 100vw, 85vw"
        />
      </div>

      {/* Active hall film metadata */}
      <div className="mt-6 flex flex-col justify-between gap-5 border-b border-white/10 pb-8 md:flex-row md:items-end">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <h3 className="font-display text-[28px] leading-tight text-ivory-50">
              {currentVideo.name}
            </h3>
            {currentVenue && (
              <span className="border border-gold-300/35 px-2.5 py-0.5 text-[10.5px] uppercase tracking-[0.16em] text-gold-300">
                {currentVenue.capacity}
              </span>
            )}
          </div>
          <p className="mt-2 max-w-xl text-[14.5px] leading-relaxed text-ivory-50/75">
            {currentVideo.description}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <Link
            href={`/halls/${currentVideo.slug}`}
            className="btn btn-gold !min-h-[42px] !px-5 !text-[11px]"
          >
            Explore {currentVenue?.shortName ?? "Hall"}
          </Link>
          <Link
            href={`/enquire?hall=${currentVideo.slug}`}
            className="link-quiet !text-gold-300"
          >
            Enquire Now
          </Link>
        </div>
      </div>

      {/* Secondary quick cards for the remaining halls */}
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {venueVideos
          .filter((v) => v.slug !== currentVideo.slug)
          .map((v) => (
            <button
              key={v.slug}
              type="button"
              onClick={() => setActiveSlug(v.slug)}
              className="group border border-white/10 bg-white/[0.03] p-4 text-left transition-colors hover:border-gold-300/50 hover:bg-white/[0.06]"
            >
              <p className="text-[10px] uppercase tracking-[0.18em] text-gold-300">
                {v.available ? "Watch film" : "Coming soon"}
              </p>
              <p className="mt-1 font-display text-[20px] text-ivory-50 transition-colors group-hover:text-gold-200">
                {v.name}
              </p>
              <p className="mt-1.5 line-clamp-2 text-[12.5px] leading-relaxed text-ivory-50/60">
                {v.description}
              </p>
            </button>
          ))}
      </div>
    </div>
  );
}

