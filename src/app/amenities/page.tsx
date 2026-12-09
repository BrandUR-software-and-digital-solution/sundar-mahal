import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import CtaBand from "@/components/CtaBand";
import { facilities, venues } from "@/lib/venues";

export const metadata: Metadata = {
  title: "Amenities",
  description:
    "Air conditioning, parking, guest rooms, dining halls, a modern kitchen, power backup, CCTV, fire safety, security and housekeeping across the five halls at Sri Sundar Mahal.",
  alternates: { canonical: "/amenities" },
};

const groups = [
  {
    title: "Comfort",
    items: ["Air conditioning", "Guest rooms", "Parking"],
  },
  {
    title: "The function",
    items: ["Dining hall", "Modern kitchen", "Stage decoration", "LED display"],
  },
  {
    title: "Safety & service",
    items: [
      "Power backup",
      "CCTV surveillance",
      "Fire safety",
      "Security",
      "Housekeeping",
    ],
  },
];

export default function AmenitiesPage() {
  return (
    <>
      <PageHero
        image="/images/gallery/sundar-4.webp"
        alt="An air-conditioned guest room at Sri Sundar Mahal"
        eyebrow="In the building"
        title="The things that decide whether a function runs"
        intro="A hall is judged on the day by very practical things: whether the air conditioning holds, whether there is somewhere to park, whether the dining room is separate, and whether the lights stay on."
        breadcrumb={[{ href: "/amenities", label: "Amenities" }]}
      />

      <section className="band bg-ivory-50">
        <div className="shell">
          <div className="grid gap-14 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
            <div>
              <p className="eyebrow">Every hall</p>
              <h2 className="d2 mt-4 text-charcoal-900">
                Standard across all five
              </h2>
              <p className="mt-5 text-[15px] leading-relaxed text-charcoal-600">
                These are included with the hall rather than added as extras.
                If something below matters to your function and you want it
                confirmed for a particular hall, ask us when you enquire.
              </p>

              <div className="mt-10">
                <p className="text-[10.5px] uppercase tracking-[0.18em] text-charcoal-400">
                  The five halls
                </p>
                <ul className="mt-3 space-y-1.5">
                  {venues.map((v) => (
                    <li
                      key={v.slug}
                      className="flex justify-between gap-4 border-b border-beige-200 py-1.5 text-[13.5px]"
                    >
                      <span className="text-charcoal-700">{v.name}</span>
                      <span className="shrink-0 tabular-nums text-charcoal-400">
                        {v.capacityMin}–{v.capacityMax.toLocaleString("en-IN")}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div>
              {groups.map((g) => (
                <div key={g.title} className="mb-12 last:mb-0">
                  <h3 className="eyebrow">{g.title}</h3>
                  <ul className="mt-5 grid gap-x-10 sm:grid-cols-2">
                    {g.items.map((name) => {
                      const f = facilities.find((x) => x.name === name);
                      if (!f) return null;
                      return (
                        <li
                          key={name}
                          className="border-b border-beige-200 py-4"
                        >
                          <p className="text-[15px] text-charcoal-900">
                            {f.name}
                          </p>
                          <p className="mt-1 text-[13.5px] leading-relaxed text-charcoal-600">
                            {f.note}
                          </p>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CtaBand
        title="Something not listed that you need?"
        body="Tell us what the function requires — a generator for the stage lighting, rooms for the family, a particular dining arrangement. We will tell you honestly whether we can do it."
      />
    </>
  );
}
