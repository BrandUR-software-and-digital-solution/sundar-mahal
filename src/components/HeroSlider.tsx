"use client";

import Image from "@/components/SiteImage";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";

export type Slide = {
  image: string;
  alt: string;
  eyebrow: string;
  title: string;
  body: string;
  cta: { href: string; label: string };
  secondary?: { href: string; label: string };
};

const AUTOPLAY_MS = 7000;

export default function HeroSlider({ slides }: { slides: Slide[] }) {
  const [index, setIndex] = useState(0);
  const [reduced, setReduced] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);
  const scrollIndRef = useRef<HTMLDivElement>(null);
  const pointerStartX = useRef<number | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setReduced(mq.matches);
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  // GSAP initial entrance choreography
  useEffect(() => {
    if (reduced) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.from(".hero-bg-layer", { opacity: 0.55, scale: 1.03, duration: 0.7 })
        .from(".hero-eyebrow", { opacity: 0, y: 10, duration: 0.4 }, "-=0.4")
        .from(
          ".hero-word",
          {
            yPercent: 100,
            opacity: 0,
            duration: 0.5,
            stagger: 0.035,
          },
          "-=0.25",
        )
        .from(".hero-body", { opacity: 0, y: 10, duration: 0.45 }, "-=0.3")
        .from(
          ".hero-cta",
          { opacity: 0, y: 10, duration: 0.4, stagger: 0.08 },
          "-=0.25",
        );

      if (scrollIndRef.current) {
        tl.from(
          scrollIndRef.current,
          { opacity: 0, y: 8, duration: 0.4 },
          "-=0.2",
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [reduced]);

  // Auto-advance timer (resets whenever index changes)
  useEffect(() => {
    if (reduced || slides.length < 2) return;
    const t = window.setTimeout(
      () => setIndex((i) => (i + 1) % slides.length),
      AUTOPLAY_MS,
    );
    return () => window.clearTimeout(t);
  }, [index, reduced, slides.length]);

  const go = useCallback(
    (dir: number) => {
      setIndex((i) => (i + dir + slides.length) % slides.length);
    },
    [slides.length],
  );

  const jump = (i: number) => {
    setIndex(i);
  };

  const onPointerDown = (e: React.PointerEvent<HTMLElement>) => {
    pointerStartX.current = e.clientX;
  };

  const onPointerUp = (e: React.PointerEvent<HTMLElement>) => {
    if (pointerStartX.current === null) return;
    const delta = e.clientX - pointerStartX.current;
    if (Math.abs(delta) > 45) {
      go(delta < 0 ? 1 : -1);
    }
    pointerStartX.current = null;
  };

  const active = slides[index];
  const lines = active.title.split("\n");

  return (
    <section
      ref={sectionRef}
      aria-roledescription="carousel"
      aria-label="Sri Sundar Mahal venues"
      className="relative isolate flex min-h-[92svh] items-end overflow-hidden bg-maroon-950 pt-[70px] md:min-h-[96svh] md:pt-[78px]"
      onPointerDown={onPointerDown}
      onPointerUp={onPointerUp}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(1);
        if (e.key === "ArrowLeft") go(-1);
      }}
    >
      {/* Horizontal left/right sliding photographic track */}
      <div className="hero-bg-layer absolute inset-0 overflow-hidden">
        <div
          className="flex h-full w-full"
          style={{
            transform: `translateX(-${index * 100}%)`,
            transition: reduced
              ? "none"
              : "transform 850ms cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        >
          {slides.map((s, i) => (
            <div
              key={s.image}
              aria-hidden={i !== index}
              className="relative h-full w-full shrink-0 grow-0 basis-full"
            >
              <Image
                src={s.image}
                alt={s.alt}
                fill
                priority={i === 0}
                sizes="100vw"
                className="object-cover object-center"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Readability scrims */}
      <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-maroon-950 via-maroon-950/60 to-maroon-950/25" />
      <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-r from-maroon-950/80 via-maroon-950/40 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-44 bg-gradient-to-b from-maroon-950/85 to-transparent" />

      {/* Left & Right side scroll arrows */}
      <button
        type="button"
        onClick={() => go(-1)}
        aria-label="Scroll left to previous slide"
        className="absolute left-3 top-[16%] z-30 flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-maroon-950/50 text-ivory-50/90 backdrop-blur-sm transition-all duration-300 hover:border-gold-300 hover:bg-maroon-900/80 hover:text-gold-200 md:left-5 md:top-1/2 md:h-12 md:w-12 md:-translate-y-1/2"
      >
        <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
          <path
            d="M10 3 5 8l5 5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      <button
        type="button"
        onClick={() => go(1)}
        aria-label="Scroll right to next slide"
        className="absolute right-3 top-[16%] z-30 flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-maroon-950/50 text-ivory-50/90 backdrop-blur-sm transition-all duration-300 hover:border-gold-300 hover:bg-maroon-900/80 hover:text-gold-200 md:right-5 md:top-1/2 md:h-12 md:w-12 md:-translate-y-1/2"
      >
        <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
          <path
            d="m6 3 5 5-5 5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      {/* Copy + Bottom Controls */}
      <div className="shell-wide relative z-30 w-full pb-12 pt-28 md:pb-16 lg:px-20">
        <div className="max-w-3xl">
          <p
            key={`eyebrow-${index}`}
            className="hero-eyebrow flex items-center gap-3 text-[10.5px] font-medium uppercase tracking-[0.3em] text-gold-300"
          >
            <span className="h-px w-8 bg-gold-300/70" aria-hidden="true" />
            {active.eyebrow}
          </p>

          <h1 key={`title-${index}`} className="d1 mt-5 text-ivory-50">
            {lines.map((line, li) => (
              <span key={li} className="block overflow-hidden pb-1">
                {line.split(" ").map((word, wi) => (
                  <span
                    key={`${li}-${wi}`}
                    className="hero-word inline-block pr-[0.26em]"
                  >
                    {word}
                  </span>
                ))}
              </span>
            ))}
          </h1>

          <p
            key={`body-${index}`}
            className="hero-body mt-5 max-w-xl text-[15.5px] leading-relaxed text-ivory-50/85 md:text-[17.5px]"
          >
            {active.body}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href={active.cta.href} className="hero-cta btn btn-gold">
              {active.cta.label}
            </Link>
            {active.secondary && (
              <Link
                href={active.secondary.href}
                className="hero-cta btn btn-ghost-light"
              >
                {active.secondary.label}
              </Link>
            )}
          </div>
        </div>

        {/* Bottom bar: slide indicators + scroll cue + left/right scroll buttons */}
        <div className="mt-12 flex flex-wrap items-center justify-between gap-6 border-t border-white/15 pt-5">
          <div
            className="flex items-center gap-2.5"
            role="tablist"
            aria-label="Choose slide"
          >
            {slides.map((s, i) => (
              <button
                key={s.title}
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-label={`Slide ${i + 1}: ${s.eyebrow}`}
                onClick={() => jump(i)}
                className="group py-2"
              >
                <span
                  className={[
                    "block h-[2px] transition-all duration-500",
                    i === index
                      ? "w-12 bg-gold-300"
                      : "w-6 bg-ivory-50/35 group-hover:bg-ivory-50/70",
                  ].join(" ")}
                />
              </button>
            ))}
            <span className="ml-2 text-[11px] tabular-nums text-ivory-50/55">
              {String(index + 1).padStart(2, "0")} /{" "}
              {String(slides.length).padStart(2, "0")}
            </span>
          </div>

          <div
            ref={scrollIndRef}
            className="hidden items-center gap-2.5 text-[10px] uppercase tracking-[0.24em] text-ivory-50/60 md:flex"
          >
            <span>Scroll to explore</span>
            <span className="relative flex h-6 w-4 items-start justify-center rounded-full border border-gold-300/50 p-1">
              <span className="h-1.5 w-0.5 animate-bounce rounded-full bg-gold-300" />
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
