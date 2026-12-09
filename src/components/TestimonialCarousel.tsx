"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { testimonials } from "@/lib/testimonials";
import { site } from "@/lib/site";

export default function TestimonialCarousel() {
  const [index, setIndex] = useState(0);
  const [perView, setPerView] = useState(1);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const measure = () => {
      const w = window.innerWidth;
      setPerView(w >= 1024 ? 3 : w >= 640 ? 2 : 1);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  const pages = Math.max(1, Math.ceil(testimonials.length / perView));

  const go = useCallback(
    (dir: number) => setIndex((i) => (i + dir + pages) % pages),
    [pages],
  );

  useEffect(() => {
    if (index > pages - 1) setIndex(0);
  }, [pages, index]);

  return (
    <div className="relative">
      <div className="overflow-hidden">
        <div
          ref={trackRef}
          className="flex transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {Array.from({ length: pages }).map((_, page) => (
            <div key={page} className="w-full shrink-0 grow-0 basis-full px-0">
              <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {testimonials
                  .slice(page * perView, page * perView + perView)
                  .map((t) => (
                    <li
                      key={t.quote}
                      className="relative flex flex-col justify-between border border-beige-200 bg-ivory-50 p-6 md:p-7"
                    >
                      <span className="absolute right-5 top-4 text-[34px] leading-none text-gold-300/60">
                        &rdquo;
                      </span>
                      <div>
                        <div
                          className="flex items-center gap-1"
                          aria-label={`${t.rating} out of 5`}
                        >
                          {Array.from({ length: 5 }).map((__, s) => (
                            <svg
                              key={s}
                              width="11"
                              height="11"
                              viewBox="0 0 12 12"
                              aria-hidden="true"
                            >
                              <path
                                d="M6 .8l1.6 3.3 3.6.5-2.6 2.6.6 3.6L6 9.1l-3.2 1.7.6-3.6L.8 4.6l3.6-.5L6 .8Z"
                                fill={
                                  s < t.rating ? "#B08A4A" : "transparent"
                                }
                                stroke="#B08A4A"
                                strokeWidth="0.6"
                              />
                            </svg>
                          ))}
                        </div>
                        <p className="mt-4 font-display text-[19px] leading-[1.5] text-charcoal-800">
                          {t.quote}
                        </p>
                      </div>
                      <div className="mt-6 flex items-end justify-between gap-3 border-t border-beige-200 pt-4">
                        <div>
                          <p className="text-[12.5px] text-charcoal-700">
                            {t.context}
                          </p>
                          <p className="mt-0.5 text-[10.5px] uppercase tracking-[0.16em] text-gold-600">
                            {t.venue}
                          </p>
                        </div>
                        <span className="shrink-0 border border-gold-400/50 px-2 py-0.5 text-[9px] uppercase tracking-[0.14em] text-gold-600">
                          Sample
                        </span>
                      </div>
                    </li>
                  ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-8 flex items-center justify-between gap-6">
        <div className="flex items-center gap-2">
          {Array.from({ length: pages }).map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Go to review page ${i + 1}`}
              aria-current={i === index}
              className={[
                "h-[2px] transition-all duration-500",
                i === index ? "w-10 bg-maroon-800" : "w-5 bg-beige-300",
              ].join(" ")}
            />
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <a
            href={site.googleReviewsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline !min-h-[40px] !px-4 !text-[11px]"
          >
            Read Verified Google Reviews
          </a>
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Previous reviews"
            className="flex h-10 w-10 items-center justify-center border border-beige-300 text-maroon-800 transition-colors hover:border-maroon-800"
          >
            <svg width="13" height="13" viewBox="0 0 16 16" aria-hidden="true">
              <path
                d="M10 3 5 8l5 5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.2"
              />
            </svg>
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Next reviews"
            className="flex h-10 w-10 items-center justify-center border border-beige-300 text-maroon-800 transition-colors hover:border-maroon-800"
          >
            <svg width="13" height="13" viewBox="0 0 16 16" aria-hidden="true">
              <path
                d="m6 3 5 5-5 5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.2"
              />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
