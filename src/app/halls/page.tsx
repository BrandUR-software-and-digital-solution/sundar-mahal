import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import VenueCard from "@/components/VenueCard";
import CtaBand from "@/components/CtaBand";
import { venues } from "@/lib/venues";

export const metadata: Metadata = {
  title: "Our five halls",
  description:
    "Sri Sundar Mahal, Sri Kumaran Mahal, Sri Maharaja Mahal, Lotus Mini Hall and Golden Party Hall — five air-conditioned venues in Sathyamangalam, from 25 to 5,000 guests.",
  alternates: { canonical: "/halls" },
};

export default function HallsPage() {
  return (
    <>
      <PageHero
        image="/images/gallery/sundar-42.webp"
        alt="Sri Sundar Mahal lit up at night, seen from the road"
        eyebrow="Five halls · 25 to 5,000 guests"
        title="Each hall has its own character"
        intro="They share an address and a standard of care. They do not share a floor plan — which is the point. Choose by the size of the function, the kind of day you want, and how many people you need to feed."
        breadcrumb={[{ href: "/halls", label: "Our halls" }]}
      />

      <section className="band bg-ivory-50">
        <div className="shell">
          <div className="grid gap-12 md:grid-cols-2 md:gap-x-8 md:gap-y-16 lg:grid-cols-3">
            {venues.map((v, i) => (
              <VenueCard key={v.slug} venue={v} index={i} />
            ))}
          </div>

          <div className="reveal mt-16 border-t border-beige-200 pt-10">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
              <p className="max-w-lg text-[15px] leading-relaxed text-charcoal-600">
                Still deciding? The comparison table puts capacity, dining,
                rooms and parking side by side — or tell us the date and the
                guest count and we will suggest the right hall.
              </p>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Link href="/compare" className="btn btn-outline">
                  Compare halls
                </Link>
                <Link href="/enquire" className="btn btn-primary">
                  Ask us
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
