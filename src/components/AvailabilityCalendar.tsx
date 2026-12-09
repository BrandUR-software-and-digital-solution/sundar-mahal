"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { venues } from "@/lib/venues";
import {
  monthMatrix,
  monthNames,
  stateFor,
  stateLabels,
  type DayState,
} from "@/lib/availability";

const weekdays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

const dot: Record<DayState, string> = {
  available: "bg-gold-500",
  limited: "bg-[#C98A3A]",
  booked: "bg-charcoal-400/60",
  past: "bg-transparent",
};

export default function AvailabilityCalendar({
  initialVenue,
}: {
  initialVenue?: string;
}) {
  const start = new Date();
  const [venue, setVenue] = useState(initialVenue ?? venues[0].slug);
  const [cursor, setCursor] = useState({
    year: start.getFullYear(),
    month: start.getMonth(),
  });
  const [selected, setSelected] = useState<string | null>(null);

  useEffect(() => {
    if (initialVenue) return;
    const hall = new URLSearchParams(window.location.search).get("hall");
    const venue = venues.find((item) => item.slug === hall);
    if (venue) setVenue(venue.slug);
  }, [initialVenue]);

  const cells = useMemo(
    () => monthMatrix(cursor.year, cursor.month),
    [cursor],
  );

  const venueObj = venues.find((v) => v.slug === venue)!;

  const shift = (dir: number) => {
    setCursor((c) => {
      const m = c.month + dir;
      if (m < 0) return { year: c.year - 1, month: 11 };
      if (m > 11) return { year: c.year + 1, month: 0 };
      return { year: c.year, month: m };
    });
    setSelected(null);
  };

  const selectedLabel = selected
    ? new Date(`${selected}T00:00:00`).toLocaleDateString("en-IN", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : null;

  return (
    <div>
      {/* Venue selector */}
      <div
        role="group"
        aria-label="Choose a hall"
        className="no-scrollbar -mx-[var(--gutter)] flex gap-2 overflow-x-auto px-[var(--gutter)] md:mx-0 md:flex-wrap md:px-0"
      >
        {venues.map((v) => {
          const active = v.slug === venue;
          return (
            <button
              key={v.slug}
              type="button"
              aria-pressed={active}
              onClick={() => {
                setVenue(v.slug);
                setSelected(null);
              }}
              className={[
                "shrink-0 rounded-full border px-4 py-2 text-[11.5px] transition-colors",
                active
                  ? "border-maroon-800 bg-maroon-800 text-ivory-50"
                  : "border-beige-300 text-charcoal-600 hover:border-maroon-800 hover:text-maroon-800",
              ].join(" ")}
            >
              {v.name}
            </button>
          );
        })}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1.55fr_1fr] lg:gap-8">
        {/* Calendar */}
        <div className="card p-4 md:p-6">
          <div className="flex items-center justify-between">
            <p className="font-display text-[21px] text-charcoal-900">
              {monthNames[cursor.month]} {cursor.year}
            </p>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => shift(-1)}
                aria-label="Previous month"
                className="flex h-9 w-9 items-center justify-center border border-beige-300 text-maroon-800 transition-colors hover:border-maroon-800"
              >
                <svg width="12" height="12" viewBox="0 0 16 16" aria-hidden="true">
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
                onClick={() => shift(1)}
                aria-label="Next month"
                className="flex h-9 w-9 items-center justify-center border border-beige-300 text-maroon-800 transition-colors hover:border-maroon-800"
              >
                <svg width="12" height="12" viewBox="0 0 16 16" aria-hidden="true">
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

          <div className="mt-5 grid grid-cols-7 gap-1 md:gap-1.5">
            {weekdays.map((d) => (
              <div
                key={d}
                className="pb-1 text-center text-[10px] uppercase tracking-[0.1em] text-charcoal-400"
                aria-hidden="true"
              >
                {d.slice(0, 1)}
                <span className="hidden sm:inline">{d.slice(1)}</span>
              </div>
            ))}

            {cells.map((c, i) => {
              if (!c.iso)
                return <div key={`empty-${i}`} aria-hidden="true" />;
              const state = stateFor(venue, c.iso);
              const isSelected = selected === c.iso;
              const day = c.date!.getDate();

              return (
                <button
                  key={c.iso}
                  type="button"
                  onClick={() => setSelected(isSelected ? null : c.iso)}
                  aria-pressed={isSelected}
                  aria-label={`${day} ${monthNames[cursor.month]} ${cursor.year}, ${stateLabels[state]}`}
                  className={[
                    "relative flex aspect-square flex-col items-center justify-center rounded-[2px] border text-[13px] tabular-nums transition-colors",
                    state === "past"
                      ? "cursor-default border-dashed border-beige-200 text-charcoal-400/60"
                      : state === "booked"
                        ? "border-beige-200 bg-beige-200/60 text-charcoal-400"
                        : state === "limited"
                          ? "border-gold-300 bg-[#FBF3E4] text-charcoal-900 hover:border-gold-500"
                          : "border-beige-300 bg-white text-charcoal-900 hover:border-gold-500",
                    isSelected
                      ? "!border-maroon-800 ring-1 ring-maroon-800"
                      : "",
                  ].join(" ")}
                  disabled={state === "past"}
                >
                  <span>{day}</span>
                  <span
                    className={`mt-1 h-1 w-1 rounded-full ${dot[state]}`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>

          <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 border-t border-beige-200 pt-4">
            {(
              [
                ["available", "Available"],
                ["limited", "Enquiry required"],
                ["booked", "Booked"],
                ["past", "Past date"],
              ] as [DayState, string][]
            ).map(([state, label]) => (
              <li
                key={state}
                className="flex items-center gap-2 text-[11px] text-charcoal-600"
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${dot[state]} ${
                    state === "past" ? "border border-beige-300" : ""
                  }`}
                  aria-hidden="true"
                />
                {label}
              </li>
            ))}
          </ul>
        </div>

        {/* Selection panel */}
        <div className="card flex flex-col justify-between p-5 md:p-6">
          <div>
            <p className="eyebrow">Your selection</p>
            <p className="mt-3 font-display text-[21px] leading-snug text-charcoal-900">
              {selectedLabel ?? "Pick a date on the calendar"}
            </p>
            <div className="mt-4 border-t border-beige-200 pt-4">
              <p className="text-[11px] uppercase tracking-[0.16em] text-charcoal-400">
                {venueObj.name}
              </p>
              <p className="mt-1.5 text-[14.5px] text-charcoal-700">
                {selected
                  ? stateLabels[stateFor(venue, selected)]
                  : "—"}
              </p>
            </div>
            <p className="mt-4 text-[12.5px] leading-relaxed text-charcoal-400">
              {selected
                ? "Availability is confirmed by the office before a date is held. Send the date and we will confirm it in writing."
                : "Choose a date to see how this hall looks on that day. Every enquiry is confirmed by the office."}
            </p>
          </div>

          <div className="mt-6 flex flex-col gap-2.5">
            <Link
              href={
                selected
                  ? `/enquire?hall=${venue}${
                      stateFor(venue, selected) === "booked" ? "" : `&date=${selected}`
                    }`
                  : `/enquire?hall=${venue}`
              }
              className="btn btn-primary w-full"
            >
              {selected && stateFor(venue, selected) === "booked"
                ? "Ask about another date"
                : "Enquire for this date"}
            </Link>
            <p className="text-center text-[10.5px] leading-relaxed text-charcoal-400">
              Demonstration calendar — not connected to live bookings.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
