import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import ComparisonTable from "@/components/ComparisonTable";
import CtaBand from "@/components/CtaBand";

export const metadata: Metadata = {
  title: "Compare the five halls",
  description:
    "Capacity, dining, air conditioning, guest rooms, parking and suitability compared across Sri Sundar Mahal, Sri Kumaran Mahal, Sri Maharaja Mahal, Lotus Mini Hall and Golden Party Hall.",
  alternates: { canonical: "/compare" },
};

const guidance = [
  {
    range: "Under 200 guests",
    answer: "Lotus Mini Hall",
    body: "A proper room rather than a corner of a bigger one, available by the day or by the hour.",
    href: "/halls/lotus-mini-hall",
  },
  {
    range: "200 – 1,000",
    answer: "Sri Maharaja Mahal or Golden Party Hall",
    body: "Maharaja for a ceremony or a meeting; Golden for a feast, a birthday or an ear-piercing lunch.",
    href: "/halls/sri-maharaja-mahal",
  },
  {
    range: "300 – 1,500",
    answer: "Sri Kumaran Mahal",
    body: "The newer hall — tall, quiet, glass-fronted, with a dining room for two hundred.",
    href: "/halls/sri-kumaran-mahal",
  },
  {
    range: "Over 1,500",
    answer: "Sri Sundar Mahal",
    body: "The flagship. Seats up to five thousand, with a separate dining hall and a large buffet hall.",
    href: "/halls/sri-sundar-mahal",
  },
];

export default function ComparePage() {
  return (
    <>
      <PageHero
        image="/images/halls/kumaran/hero-1.webp"
        alt="The glass and terracotta façade of Sri Kumaran Mahal"
        eyebrow="Side by side"
        title="Which hall fits your function?"
        intro="Five halls, one address. The honest differences are size, dining capacity and what each room is best at — everything else is standard across all five."
        breadcrumb={[{ href: "/compare", label: "Compare" }]}
      />

      <section className="band bg-ivory-50">
        <div className="shell">
          <ComparisonTable />
        </div>
      </section>

      <section className="band bg-white">
        <div className="shell">
          <p className="eyebrow">A shorter way</p>
          <h2 className="d2 mt-4 max-w-2xl text-charcoal-900">
            Start with the number of guests
          </h2>

          <div className="mt-12 grid gap-px overflow-hidden border border-beige-200 bg-beige-200 sm:grid-cols-2 lg:grid-cols-4">
            {guidance.map((g) => (
              <Link
                key={g.range}
                href={g.href}
                className="group flex flex-col bg-ivory-50 p-7 transition-colors hover:bg-ivory-100"
              >
                <p className="text-[11px] uppercase tracking-[0.18em] text-gold-600">
                  {g.range}
                </p>
                <h3 className="mt-3 font-display text-[22px] leading-tight text-charcoal-900 transition-colors group-hover:text-maroon-800">
                  {g.answer}
                </h3>
                <p className="mt-3 text-[14px] leading-relaxed text-charcoal-600">
                  {g.body}
                </p>
                <span className="link-quiet mt-5 !text-[10.5px]">
                  View hall
                </span>
              </Link>
            ))}
          </div>

          <p className="mt-10 max-w-2xl text-[14px] leading-relaxed text-charcoal-600">
            Guest counts overlap on purpose. Two halls can both work for six
            hundred people — it comes down to the date, the dining arrangement
            and how the stage is set. Tell us the function and we will tell you
            which one we would book.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/enquire" className="btn btn-primary">
              Ask which hall suits
            </Link>
            <Link href="/gallery" className="btn btn-outline">
              See the halls
            </Link>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
