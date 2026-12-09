"use client";

import Image from "@/components/SiteImage";
import Link from "next/link";
import { useRef, useState } from "react";
import type { Venue } from "@/lib/venues";

const venueBadgeTone: Record<string, string> = {
  "sri-sundar-mahal": "bg-maroon-800 text-ivory-50",
  "sri-kumaran-mahal": "bg-gold-500 text-maroon-950",
  "sri-maharaja-mahal": "bg-sage-500 text-ivory-50",
  "lotus-mini-hall": "bg-ivory-50 text-maroon-800 border border-gold-400/50",
  "golden-party-hall": "bg-charcoal-900 text-gold-200",
};

export default function VenueCard({
  venue,
  index,
  featured = false,
}: {
  venue: Venue;
  index: number;
  featured?: boolean;
}) {
  const cardRef = useRef<HTMLElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const onMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -py * 4.5, ry: px * 5.5 });
  };

  const resetTilt = () => setTilt({ rx: 0, ry: 0 });

  return (
    <article
      ref={cardRef}
      onPointerMove={onMove}
      onPointerLeave={resetTilt}
      style={{
        transform: `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        transition:
          tilt.rx === 0 && tilt.ry === 0
            ? "transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)"
            : "transform 0.12s linear",
      }}
      className={[
        "reveal group flex flex-col border border-beige-200 bg-ivory-50 shadow-[var(--shadow-soft)] transition-shadow duration-500 hover:border-gold-400/70 hover:shadow-[var(--shadow-lift)]",
        featured ? "lg:col-span-2 lg:grid lg:grid-cols-[1.15fr_0.85fr]" : "",
      ].join(" ")}
    >
      <Link
        href={`/halls/${venue.slug}`}
        className="block focus-visible:outline-offset-4"
        tabIndex={-1}
        aria-hidden="true"
      >
        <div
          className={[
            "frame frame-zoom h-full w-full",
            featured ? "aspect-[16/10] lg:aspect-auto lg:min-h-[360px]" : "aspect-[3/2]",
          ].join(" ")}
        >
          <Image
            src={venue.hero.src}
            alt={venue.hero.alt}
            fill
            sizes={
              featured
                ? "(max-width: 1024px) 100vw, 55vw"
                : "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            }
            className="object-cover"
          />
          <span className="absolute inset-0 bg-gradient-to-t from-maroon-950/45 via-transparent to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-30" />
          <span
            className={[
              "absolute left-3 top-3 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.18em]",
              venueBadgeTone[venue.slug] ?? "bg-ivory-50/95 text-maroon-800",
            ].join(" ")}
          >
            {String(index + 1).padStart(2, "0")} · {venue.kind}
          </span>
        </div>
      </Link>

      <div className="flex flex-1 flex-col justify-between p-6 md:p-7">
        <div>
          <div className="flex items-baseline justify-between gap-4">
            <h3 className="font-display text-[26px] leading-tight text-charcoal-900 md:text-[28px]">
              <Link
                href={`/halls/${venue.slug}`}
                className="transition-colors hover:text-maroon-800"
              >
                {venue.name}
              </Link>
            </h3>
            <span className="shrink-0 border border-sage-500/35 bg-sage-100 px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-[0.14em] text-sage-600">
              {venue.ac ? "A/C Hall" : "Hall"}
            </span>
          </div>

          <p lang="ta" className="mt-1 text-[12px] text-charcoal-400">
            {venue.nameTa}
          </p>

          <p className="mt-3.5 text-[14.5px] leading-relaxed text-charcoal-600">
            {venue.intro}
          </p>

          {/* Verified seating + dining capacities */}
          <dl className="mt-5 grid grid-cols-1 gap-2.5 border-y border-beige-200 py-3.5 sm:grid-cols-2">
            <div>
              <dt className="text-[10px] uppercase tracking-[0.16em] text-gold-600">
                Seating capacity
              </dt>
              <dd className="mt-0.5 text-[13.5px] font-medium text-charcoal-900">
                {venue.seating}
              </dd>
            </div>
            <div>
              <dt className="text-[10px] uppercase tracking-[0.16em] text-gold-600">
                Dining hall
              </dt>
              <dd className="mt-0.5 text-[13.5px] font-medium text-charcoal-900">
                {venue.dining}
              </dd>
            </div>
          </dl>

          <ul className="mt-4 flex flex-wrap gap-1.5">
            {[
              venue.rooms !== "—" ? venue.rooms : null,
              venue.kitchen,
              "Parking",
              ...venue.bestFor.slice(0, 2),
            ]
              .filter(Boolean)
              .map((item) => (
                <li
                  key={item}
                  className="rounded-full border border-beige-200 bg-ivory-100 px-2.5 py-1 text-[11px] text-charcoal-700"
                >
                  {item}
                </li>
              ))}
          </ul>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 pt-2">
          <Link
            href={`/halls/${venue.slug}`}
            className="btn btn-primary !min-h-[42px] !px-5 !text-[11px]"
          >
            Explore Venue
          </Link>
          <Link
            href={`/enquire?hall=${venue.slug}`}
            className="link-quiet !text-[11px]"
          >
            Enquire Now
          </Link>
        </div>
      </div>
    </article>
  );
}
