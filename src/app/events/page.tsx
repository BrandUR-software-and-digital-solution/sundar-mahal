import type { Metadata } from "next";
import Link from "next/link";
import Image from "@/components/SiteImage";
import PageHero from "@/components/PageHero";
import CtaBand from "@/components/CtaBand";
import { venues } from "@/lib/venues";

export const metadata: Metadata = {
  title: "Events we host",
  description:
    "Weddings, receptions, engagements, puberty functions, baby showers, ear-piercing ceremonies, naming ceremonies, birthdays, anniversaries, corporate meetings and seminars in Sathyamangalam.",
  alternates: { canonical: "/events" },
};

const events = [
  {
    name: "Wedding / Muhurtham",
    ta: "திருமணம்",
    body: "The full day: the muhurtham on stage, the feast in the dining hall, and the evening that follows. A separate dining room means the ceremony is never interrupted by serving.",
    halls: ["sri-sundar-mahal", "sri-kumaran-mahal"],
    image: "/images/gallery/sundar-18.webp",
    alt: "A flower-decorated wedding stage at Sri Sundar Mahal",
  },
  {
    name: "Reception",
    ta: "வரவேற்பு",
    body: "An evening function with a receiving line, a decorated stage and dinner. High ceilings and air conditioning matter most here, because the room is full and stays full.",
    halls: ["sri-sundar-mahal", "sri-kumaran-mahal"],
    image: "/images/halls/sundar/hero-2.webp",
    alt: "A hall set for an evening reception with chandeliers and gold chairs",
  },
  {
    name: "Engagement",
    ta: "நிச்சயதார்த்தம்",
    body: "A smaller gathering with a ring exchange and a meal. Sri Maharaja Mahal suits this best — a properly finished room rather than a corner of a larger hall.",
    halls: ["sri-maharaja-mahal", "lotus-mini-hall"],
    image: "/images/gallery/maharaja-1.jpg",
    alt: "A couple at the entrance of Sri Maharaja Mahal",
  },
  {
    name: "Puberty function",
    ta: "வளைகாப்பு",
    body: "A seated function with a stage, family on both sides, and a meal served afterwards. The mid-size halls are built around exactly this format.",
    halls: ["sri-maharaja-mahal", "lotus-mini-hall"],
    image: "/images/gallery/lotus-2.webp",
    alt: "A couple being garlanded on stage at Lotus Mini Hall",
  },
  {
    name: "Baby shower / Seemantham",
    ta: "சீமந்தம்",
    body: "Close family, a decorated seat, and a short function. Lotus Mini Hall gives it a proper room without the cost of a full mandapam.",
    halls: ["lotus-mini-hall", "sri-maharaja-mahal"],
    image: "/images/gallery/lotus-9.webp",
    alt: "The hall at Lotus Mini Hall arranged for a small function",
  },
  {
    name: "Ear-piercing ceremony",
    ta: "காதணி விழா",
    body: "Traditionally a lunch for a large family and the neighbourhood. Golden Party Hall is built for this — a stage at one end and a kitchen behind.",
    halls: ["golden-party-hall", "sri-maharaja-mahal"],
    image: "/images/halls/golden/hero-4.webp",
    alt: "Rows of red chairs inside Golden Party Hall",
  },
  {
    name: "Birthdays & anniversaries",
    ta: "பிறந்தநாள் · ஆண்டு விழா",
    body: "From a first birthday to a fiftieth anniversary. The party hall takes a big celebration without the formality of a wedding mandapam.",
    halls: ["golden-party-hall", "lotus-mini-hall"],
    image: "/images/halls/golden/hero-3.webp",
    alt: "A decorated stage at Golden Party Hall",
  },
  {
    name: "Corporate & community",
    ta: "நிறுவன கூட்டம்",
    body: "Meetings, training sessions, seminars and exhibitions. Seated rows, a screen, air conditioning and parking — for a day rather than a wedding.",
    halls: ["sri-maharaja-mahal", "lotus-mini-hall"],
    image: "/images/gallery/kumaran-7.webp",
    alt: "Rows of chairs arranged for a meeting in an air-conditioned hall",
  },
];

export default function EventsPage() {
  const nameOf = (slug: string) => venues.find((v) => v.slug === slug)?.name;

  return (
    <>
      <PageHero
        image="/images/gallery/sundar-14.webp"
        alt="Guests seated in the hall at Sri Sundar Mahal during a wedding function"
        eyebrow="What we host"
        title="Not only weddings"
        intro="A wedding hall spends most of the year hosting everything else — engagements, puberty functions, baby showers, ear-piercing lunches, birthdays, meetings and seminars. Each has a different shape, and the five halls cover them."
        breadcrumb={[{ href: "/events", label: "Events" }]}
      />

      <section className="band bg-ivory-50">
        <div className="shell">
          <div className="grid gap-x-8 gap-y-14 md:grid-cols-2">
            {events.map((e) => (
              <article key={e.name} className="reveal group">
                <div className="frame frame-zoom aspect-[16/10]">
                  <Image
                    src={e.image}
                    alt={e.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <div className="mt-5 flex items-baseline justify-between gap-4">
                  <h2 className="font-display text-[25px] leading-tight text-charcoal-900">
                    {e.name}
                  </h2>
                  <span lang="ta" className="shrink-0 text-[12px] text-charcoal-400">
                    {e.ta}
                  </span>
                </div>
                <p className="mt-3 text-[14.5px] leading-relaxed text-charcoal-600">
                  {e.body}
                </p>
                <p className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] uppercase tracking-[0.14em]">
                  <span className="text-charcoal-400">Held in</span>
                  {e.halls.map((h) => (
                    <Link
                      key={h}
                      href={`/halls/${h}`}
                      className="text-maroon-800 hover:underline"
                    >
                      {nameOf(h)}
                    </Link>
                  ))}
                </p>
              </article>
            ))}
          </div>

          <div className="reveal mt-16 border-t border-beige-200 pt-8">
            <p className="max-w-2xl text-[15px] leading-relaxed text-charcoal-600">
              A function that does not appear here is still worth asking about.
              Exhibitions, family get-togethers, temple functions and community
              meetings have all been held in these halls.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Link href="/enquire" className="btn btn-primary">
                Ask about your function
              </Link>
              <Link href="/compare" className="btn btn-outline">
                Compare the halls
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
