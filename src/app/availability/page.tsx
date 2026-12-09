import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import AvailabilityCalendar from "@/components/AvailabilityCalendar";
import EnquiryForm from "@/components/EnquiryForm";
import { venues } from "@/lib/venues";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Availability",
  description:
    "Check how the diary looks for each hall at Sri Sundar Mahal, Sathyamangalam. Demonstration calendar — every date is confirmed by the office.",
  alternates: { canonical: "/availability" },
};

export default function AvailabilityPage({
  searchParams,
}: {
  searchParams: Promise<{ hall?: string; date?: string }>;
}) {
  return <AvailabilityBody searchParams={searchParams} />;
}

async function AvailabilityBody({
  searchParams,
}: {
  searchParams: Promise<{ hall?: string; date?: string }>;
}) {
  const { hall, date } = await searchParams;
  const preselected = venues.find((v) => v.slug === hall)?.slug;
  const presetDate = date && /^\d{4}-\d{2}-\d{2}$/.test(date) ? date : undefined;

  return (
    <>
      <PageHero
        image="/images/gallery/sundar-42.webp"
        alt="Sri Sundar Mahal lit up at night, seen from the road"
        eyebrow="Availability"
        title="Find a date that works"
        intro="Choose a hall and a month. Dates marked available are worth asking about; dates marked booked are already taken. The office confirms every date in writing before it is held."
        breadcrumb={[{ href: "/availability", label: "Availability" }]}
      />

      <section className="band bg-ivory-50">
        <div className="shell">
          <AvailabilityCalendar initialVenue={preselected} />

          <div className="mt-10 grid gap-6 border-t border-beige-200 pt-8 md:grid-cols-3">
            {[
              {
                t: "An enquiry does not hold a date",
                b: "Sending the form starts a conversation. The date is only blocked once we have agreed it and the advance is paid.",
              },
              {
                t: "Two halls, one date",
                b: "If the hall you wanted is taken, another of the five may be free — we will tell you what is left on that day.",
              },
              {
                t: "Confirmed in writing",
                b: "You receive the quotation and the terms before anything is confirmed, so there is no ambiguity on the day.",
              },
            ].map((i) => (
              <div key={i.t}>
                <h2 className="font-display text-[19px] leading-snug text-charcoal-900">
                  {i.t}
                </h2>
                <p className="mt-2 text-[14px] leading-relaxed text-charcoal-600">
                  {i.b}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="enquire" className="band scroll-mt-20 bg-beige-100">
        <div className="shell grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <p className="eyebrow">Booking enquiry</p>
            <h2 className="d2 mt-4 text-charcoal-900">
              Ask about a date
            </h2>
            <p className="mt-5 max-w-md text-[15px] leading-relaxed text-charcoal-600">
              Tell us the hall, the function and the guest count. We reply with
              availability and a quotation — usually the same day.
            </p>
            <div className="mt-7 space-y-1.5">
              {site.phones.map((p) => (
                <p key={p.tel} className="flex items-baseline gap-3">
                  <a
                    href={`tel:${p.tel}`}
                    className="text-[15px] tabular-nums text-maroon-800 hover:underline"
                  >
                    {p.number}
                  </a>
                  <span className="text-[10.5px] uppercase tracking-[0.14em] text-charcoal-400">
                    {p.label}
                  </span>
                </p>
              ))}
            </div>
            <Link href="/privacy" className="link-quiet mt-7">
              How we handle your details
            </Link>
          </div>
          <EnquiryForm defaultHall={preselected} defaultDate={presetDate} />
        </div>
      </section>
    </>
  );
}
