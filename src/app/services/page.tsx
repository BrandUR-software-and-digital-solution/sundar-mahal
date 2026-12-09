import type { Metadata } from "next";
import Image from "@/components/SiteImage";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import CtaBand from "@/components/CtaBand";
import { OrnamentDivider } from "@/components/Ornaments";
import { services } from "@/lib/services";
import { venues } from "@/lib/venues";

export const metadata: Metadata = {
  title: "Our services",
  description:
    "Wedding celebrations, receptions, engagements, puberty and family functions, birthdays, corporate meetings and dining at Sri Sundar Mahal, Sathyamangalam.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  const nameOf = (slug: string) => venues.find((v) => v.slug === slug)?.name;

  return (
    <>
      <PageHero
        image="/images/halls/sundar/hero-2.webp"
        alt="A hall at Sri Sundar Mahal arranged with gold chairs beneath chandeliers"
        eyebrow="Our services"
        title="What these halls are booked for"
        intro="A wedding is one kind of day. The five halls also hold engagements, puberty functions, baby showers, ear-piercing lunches, birthdays, meetings and exhibitions — each with its own shape."
        breadcrumb={[{ href: "/services", label: "Our services" }]}
      />

      <section className="band bg-ivory-50">
        <div className="shell">
          <div className="space-y-16 md:space-y-24">
            {services.map((s, i) => (
              <article
                key={s.slug}
                className={`reveal grid items-center gap-8 md:grid-cols-2 md:gap-14 ${
                  i % 2 === 1 ? "md:[&>*:first-child]:order-2" : ""
                }`}
              >
                <div className="frame frame-zoom aspect-[4/3]">
                  <Image
                    src={s.image}
                    alt={s.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <div>
                  <p className="flex items-center gap-3 text-[10.5px] font-medium uppercase tracking-[0.24em] text-gold-600">
                    <span className="tabular-nums text-charcoal-400">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="h-px w-6 bg-gold-400/60" />
                    {s.ta}
                  </p>
                  <h2 className="d3 mt-4 text-charcoal-900">{s.title}</h2>
                  <p className="mt-4 max-w-md text-[15.5px] leading-relaxed text-charcoal-600">
                    {s.body}
                  </p>
                  <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2">
                    <span className="text-[11px] uppercase tracking-[0.14em] text-charcoal-400">
                      Held in
                    </span>
                    {s.hallSlugs.map((h) => (
                      <Link
                        key={h}
                        href={`/halls/${h}`}
                        className="text-[12.5px] text-maroon-800 hover:underline"
                      >
                        {nameOf(h)}
                      </Link>
                    ))}
                  </div>
                  <Link
                    href={`/enquire?hall=${s.hallSlugs[0]}`}
                    className="link-quiet mt-6"
                  >
                    Enquire about this
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <OrnamentDivider className="mt-20" />

          <div className="mt-12 rounded-none border border-beige-200 bg-white p-6 md:p-8">
            <p className="eyebrow">A note on what we do and do not provide</p>
            <p className="mt-3 max-w-3xl text-[14.5px] leading-relaxed text-charcoal-600">
              The halls, dining rooms, kitchens, guest rooms, parking and
              staff come with the venue. Decoration, photography, music and
              catering arrangements are made with your own vendors or ours, and
              are quoted per function — we do not claim an in-house team for
              services we do not hold. Tell us what you have in mind when you
              enquire and we will tell you exactly what is included.
            </p>
          </div>
        </div>
      </section>

      <CtaBand
        title="Tell us the function"
        body="Send the date, the guest count and the kind of day you are planning. We will tell you which hall fits, what it costs and what is included."
      />
    </>
  );
}
