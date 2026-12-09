import type { Metadata } from "next";
import Link from "next/link";
import EnquiryForm from "@/components/EnquiryForm";
import { venues } from "@/lib/venues";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Make an enquiry",
  description:
    "Tell us the date, the hall and the function. We reply with availability and a quotation for Sri Sundar Mahal, Sathyamangalam.",
  alternates: { canonical: "/enquire" },
  robots: { index: true, follow: true },
};

export default async function EnquirePage({
  searchParams,
}: {
  searchParams: Promise<{ hall?: string; date?: string }>;
}) {
  const { hall, date } = await searchParams;
  const preselected = venues.find((v) => v.slug === hall)?.slug;
  const presetDate = date && /^\d{4}-\d{2}-\d{2}$/.test(date) ? date : undefined;

  return (
    <section className="bg-ivory-50 pb-20 pt-[108px] md:pb-28 md:pt-[128px]">
      <div className="shell grid gap-12 lg:grid-cols-[0.72fr_1.28fr] lg:gap-16">
        <div>
          <p className="eyebrow">Enquiry</p>
          <h1 className="d1 mt-4 text-charcoal-900">
            Ask about
            <br />
            a date
          </h1>
          <p className="mt-6 max-w-md text-[15.5px] leading-relaxed text-charcoal-600">
            Tell us when the function is and roughly how many people are coming,
            and we will tell you which halls are free and what it would cost.
            Nothing is held until you decide.
          </p>

          <div className="mt-9 border-t border-beige-200 pt-6">
            <p className="text-[10.5px] uppercase tracking-[0.18em] text-charcoal-400">
              What happens next
            </p>
            <ol className="mt-4 space-y-4">
              {[
                "We check the date against all five halls.",
                "We reply with availability, or the nearest alternatives.",
                "If you would like, you visit and see the room.",
                "You receive a written quotation and the terms.",
                "The date is held once the advance is paid.",
              ].map((s, i) => (
                <li key={s} className="flex gap-3">
                  <span className="section-num mt-0.5 shrink-0">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-[14px] leading-relaxed text-charcoal-700">
                    {s}
                  </span>
                </li>
              ))}
            </ol>
          </div>

          <div className="mt-8 border-t border-beige-200 pt-6">
            <p className="text-[10.5px] uppercase tracking-[0.18em] text-charcoal-400">
              Prefer to speak to someone
            </p>
            <ul className="mt-3 space-y-1.5">
              {site.phones.map((p) => (
                <li key={p.tel}>
                  <a
                    href={`tel:${p.tel}`}
                    className="text-[15px] tabular-nums text-maroon-800 hover:underline"
                  >
                    {p.number}
                  </a>
                  <span className="ml-2 text-[11px] uppercase tracking-[0.14em] text-charcoal-400">
                    {p.label}
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-[13px] text-charcoal-600">{site.hours}</p>
          </div>

          <Link href="/halls" className="link-quiet mt-8">
            Browse the halls first
          </Link>
        </div>

        <div>
          <EnquiryForm defaultHall={preselected} defaultDate={presetDate} />
        </div>
      </div>
    </section>
  );
}
