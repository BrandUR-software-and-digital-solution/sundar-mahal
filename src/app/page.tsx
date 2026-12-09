import Image from "@/components/SiteImage";
import Link from "next/link";
import type { Metadata } from "next";
import HeroSlider, { type Slide } from "@/components/HeroSlider";
import SectionHeading from "@/components/SectionHeading";
import VenueShowcaseInteractive from "@/components/VenueShowcaseInteractive";
import VenueCard from "@/components/VenueCard";
import ScrollVideoHero from "@/components/ScrollVideoHero";
import ComparisonTable from "@/components/ComparisonTable";
import GalleryGrid from "@/components/GalleryGrid";
import TestimonialCarousel from "@/components/TestimonialCarousel";
import EnquiryForm from "@/components/EnquiryForm";
import CtaBand from "@/components/CtaBand";
import {
  OrnamentDivider,
  KolamPattern,
  OrnamentBand,
  CornerFlourish,
  LampMark,
} from "@/components/Ornaments";
import { venues, facilities } from "@/lib/venues";
import { services, eventCategories } from "@/lib/services";
import { site, addressLines, mapEmbedSrc, mapLink, waLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Sri Sundar Mahal — Marriage Halls & Wedding Venues in Sathyamangalam",
  description:
    "Sri Sundar Mahal in Sathyamangalam, Erode District — five air-conditioned marriage halls and event venues from 25 to 5,000 guests: Sri Sundar Mahal, Sri Kumaran Mahal, Sri Maharaja Mahal, Lotus Mini Hall, and Golden Party Hall.",
  alternates: { canonical: "/" },
};

const slides: Slide[] = [
  {
    image: "/images/halls/sundar/hero-1.webp",
    alt: "The columned façade of Sri Sundar Mahal at dusk, entrance lit, palms in the forecourt",
    eyebrow: "Tradition Meets Elegance",
    title: "Celebrate Your\nSpecial Moments",
    body: "Beautiful venues, thoughtful hospitality and memorable celebrations at Sri Sundar Mahal — five air-conditioned halls in the heart of Sathyamangalam.",
    cta: { href: "/halls", label: "Explore Our Halls" },
    secondary: { href: "#contact-enquiry", label: "Enquire Now" },
  },
  {
    image: "/images/gallery/sundar-18.webp",
    alt: "A wedding stage decorated with orange and white flowers at Sri Sundar Mahal",
    eyebrow: "South Indian Heritage",
    title: "Where Traditions\nBecome Memories",
    body: "From the morning muhurtham on a floral mandapam stage to the banana-leaf feast in a dedicated dining hall, every ritual unfolds seamlessly.",
    cta: { href: "/halls/sri-sundar-mahal", label: "View Flagship Hall" },
    secondary: { href: "/services", label: "Our Services" },
  },
  {
    image: "/images/halls/kumaran/hero-2.webp",
    alt: "The high-ceilinged main hall of Sri Kumaran Mahal with chandeliers and gold chairs",
    eyebrow: "Five Halls · 25 to 5,000 Guests",
    title: "The Right Space\nFor Every Celebration",
    body: "An intimate mini hall for twenty-five guests, a grand mandapam for five thousand, and three distinct halls in between — all on Thippusultan Road.",
    cta: { href: "/compare", label: "Compare Our Halls" },
    secondary: { href: "#contact-enquiry", label: "Enquire Now" },
  },
];

const facilityHighlights = [
  {
    eyebrow: "01 · Climate & Ambience",
    title: "Air-Conditioned Halls & Illuminated Stages",
    body: "High-ceilinged celebration halls engineered with full air conditioning, warm chandelier lighting, acoustic clarity, and spacious floral stages for comfortable day-long ceremonies.",
    image: "/images/halls/sundar/hero-2.webp",
    alt: "The main air-conditioned hall of Sri Sundar Mahal with chandeliers and rows of gold chairs",
    bullets: [
      "Centralised air conditioning across halls and dining rooms",
      "Generator power backup for uninterrupted ceremonies",
      "High-brightness LED display screens available on request",
    ],
  },
  {
    eyebrow: "02 · Dining & Culinary",
    title: "Dedicated Dining Halls & Modern Kitchens",
    body: "Every venue pairs its celebration hall with a separate dining area and working kitchen — allowing traditional banana-leaf seating and grand buffet feasts without crowding the main stage.",
    image: "/images/gallery/maharaja-dining.jpg",
    alt: "Air-conditioned dining hall laid with traditional banana leaves at Sri Maharaja Mahal",
    bullets: [
      "400-seat dining plus large buffet hall at Sri Sundar Mahal",
      "200-seat dining rooms at Sri Kumaran & Sri Maharaja Mahal",
      "Modern kitchen facilities supporting veg & non-veg feasts",
    ],
  },
  {
    eyebrow: "03 · Hospitality & Access",
    title: "Guest Suites, Parking & Central Convenience",
    body: "Air-conditioned rooms for the bridal party and family rest right inside the premises, paired with on-site car and two-wheeler parking, CCTV surveillance, and 24-hour function security.",
    image: "/images/gallery/sundar-4.webp",
    alt: "An air-conditioned guest room at Sri Sundar Mahal",
    bullets: [
      "A/C guest rooms for bride, groom, and family",
      "Dedicated on-site car & two-wheeler parking",
      "Main-road Thippusultan Road access near the bus stand",
    ],
  },
];

export default function HomePage() {
  return (
    <>
      {/* SECTION 02 — CINEMATIC HERO */}
      <HeroSlider slides={slides} />

      {/* SECTION 03 — ABOUT SRI SUNDAR MAHAL */}
      <section className="relative band bg-ivory-50">
        <div className="shell">
          <div className="grid gap-12 lg:grid-cols-[0.92fr_1.08fr] lg:items-center lg:gap-20">
            <div className="reveal relative">
              <div className="relative overflow-hidden rounded-t-[999px] border border-gold-400/35 p-2">
                <div className="frame aspect-[4/5] rounded-t-[999px]">
                  <Image
                    src="/images/halls/sundar/hero-1.webp"
                    alt="The façade of Sri Sundar Mahal at dusk, framed by its illuminated entrance"
                    fill
                    sizes="(max-width: 1024px) 100vw, 46vw"
                    className="object-cover"
                  />
                </div>
              </div>
              <CornerFlourish position="br" className="!bottom-4 !right-4" />
              <div className="absolute -left-2 top-6 hidden border border-gold-400/45 bg-ivory-50/95 px-4 py-3 shadow-[var(--shadow-soft)] backdrop-blur md:block">
                <p className="text-[9px] uppercase tracking-[0.2em] text-gold-600">
                  Sathyamangalam Landmark
                </p>
                <p className="mt-0.5 font-display text-[18px] text-charcoal-900">
                  Five Halls · One Address
                </p>
              </div>
            </div>

            <div>
              <p className="reveal flex items-center gap-2.5 text-[10.5px] font-medium uppercase tracking-[0.24em] text-gold-600">
                <LampMark /> About Sri Sundar Mahal
              </p>
              <h2 className="reveal d2 mt-5 text-charcoal-900">
                Heritage Hospitality in the
                <br />
                <em className="not-italic text-maroon-800">
                  Heart of Sathyamangalam.
                </em>
              </h2>
              <p className="reveal lede mt-6">
                Sri Sundar Mahal is Sathyamangalam&rsquo;s trusted destination
                for weddings, receptions, and family milestones. Over the years,
                one beloved mandapam grew into five distinct air-conditioned
                venues — from a 25-guest mini hall to a 5,000-guest flagship
                mandapam.
              </p>
              <p className="reveal mt-4 text-[15px] leading-relaxed text-charcoal-600">
                Situated at 99 Thippusultan Road in the centre of town, every
                hall offers effortless access from the bus stand and market
                street, dedicated dining spaces, on-site parking, and direct
                guidance from the family-run bookings office.
              </p>
              <p
                lang="ta"
                className="reveal mt-6 border-l-2 border-gold-500 pl-5 text-[14.5px] leading-loose text-charcoal-600"
              >
                சத்தியமங்கலம் நகரின் மையப்பகுதியில், திப்புசுல்தான் சாலையில்
                அமைந்துள்ள ஐந்து குளிர்சாதன திருமண மண்டபங்கள் — 25 முதல் 5,000
                பேர் வரையிலான அனைத்து சுப நிகழ்வுகளுக்கும்.
              </p>
              <div className="reveal mt-8 flex flex-wrap items-center gap-x-8 gap-y-3">
                <Link href="/about" className="btn btn-primary">
                  Explore More
                </Link>
                <Link href="/halls" className="link-quiet">
                  View All Five Halls
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <OrnamentBand />

      {/* SECTION 04 — OUR FIVE MARRIAGE HALLS */}
      <section className="band bg-ivory-100">
        <div className="shell">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              number="01"
              eyebrow="Our Five Marriage Halls"
              title="Five distinct venues, tailored to your gathering"
              intro="Hover or select a hall below to preview its character, then inspect seating, dining capacities, and verified facilities."
            />
            <Link href="/compare" className="link-quiet mb-1">
              Compare All Five
            </Link>
          </div>

          {/* Desktop Interactive Image Accordion */}
          <div className="mt-10">
            <VenueShowcaseInteractive />
          </div>

          {/* Detailed Individual Venue Cards */}
          <div className="mt-10 grid gap-8 md:grid-cols-2 lg:mt-14 lg:grid-cols-2">
            {venues.map((v, i) => (
              <VenueCard
                key={v.slug}
                venue={v}
                index={i}
                featured={i === 0}
              />
            ))}
          </div>

          {/* Side-by-side comparison table */}
          <div className="mt-16 border-t border-beige-300 pt-14">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="eyebrow">Quick Comparison</p>
                <h3 className="d3 mt-2 text-charcoal-900">
                  Compare seating, dining &amp; amenities
                </h3>
              </div>
              <Link href="/availability" className="link-quiet">
                Check Date Availability
              </Link>
            </div>
            <div className="mt-8">
              <ComparisonTable />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 05 — VENUE VIDEO SHOWCASE */}
      <section className="relative band bg-maroon-950 text-ivory-50">
        <KolamPattern className="text-gold-300" opacity={0.07} />
        <div className="shell relative">
          <SectionHeading
            number="02"
            eyebrow="Venue Video Showcase"
            tone="light"
            title="Step inside each mahal before you visit"
            intro="Select any hall to watch its dedicated walkthrough film. Videos stay lightweight and load only when you press play."
          />
          <OrnamentDivider tone="light" className="mt-8" />

          <div className="mt-10">
            <ScrollVideoHero />
          </div>
        </div>
      </section>

      {/* SECTION 06 — FACILITIES AND AMENITIES */}
      <section className="band bg-ivory-50">
        <div className="shell">
          <SectionHeading
            number="03"
            eyebrow="Facilities & Amenities"
            title="Thoughtful infrastructure for effortless celebrations"
            intro="Verified essentials across air conditioning, dedicated dining halls, modern kitchens, guest suites, parking, and power backup."
          />

          <div className="mt-14 space-y-16 md:space-y-24">
            {facilityHighlights.map((item, i) => (
              <article
                key={item.title}
                className={`reveal grid items-center gap-8 lg:grid-cols-2 lg:gap-16 ${
                  i % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
                }`}
              >
                <div className="relative">
                  <div className="frame frame-zoom aspect-[4/3] border border-beige-200">
                    <Image
                      src={item.image}
                      alt={item.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                  <CornerFlourish
                    position={i % 2 === 0 ? "tl" : "tr"}
                    className="hidden md:block"
                  />
                </div>

                <div>
                  <p className="eyebrow">{item.eyebrow}</p>
                  <h3 className="d3 mt-3 text-charcoal-900">{item.title}</h3>
                  <p className="mt-4 text-[15.5px] leading-relaxed text-charcoal-600">
                    {item.body}
                  </p>
                  <ul className="mt-6 space-y-2.5 border-t border-beige-200 pt-5">
                    {item.bullets.map((b) => (
                      <li
                        key={b}
                        className="flex items-start gap-3 text-[14px] text-charcoal-700"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-500"
                        />
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>

          {/* Complete verified amenities checklist */}
          <div className="reveal mt-16 border border-beige-200 bg-ivory-100 p-6 md:p-9">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-beige-300 pb-5">
              <div>
                <p className="eyebrow">Verified Building Amenities</p>
                <h3 className="mt-1.5 font-display text-[24px] text-charcoal-900">
                  Every essential under one roof
                </h3>
              </div>
              <Link href="/amenities" className="link-quiet">
                Full Facilities Guide
              </Link>
            </div>
            <ul className="mt-6 grid gap-x-8 gap-y-4 sm:grid-cols-2 lg:grid-cols-4">
              {facilities.map((f) => (
                <li key={f.name} className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sage-500"
                  />
                  <div>
                    <p className="text-[14px] font-medium text-charcoal-900">
                      {f.name}
                    </p>
                    <p className="mt-0.5 text-[12.5px] leading-snug text-charcoal-600">
                      {f.note}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* SECTION 07 — EVENTS WE HOST */}
      <section className="band bg-beige-100">
        <div className="shell">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              number="04"
              eyebrow="Events We Host"
              title="Every milestone, from intimate rituals to grand weddings"
              intro="Each life celebration has its own rhythm. Our five halls adapt effortlessly across family traditions and corporate gatherings."
            />
            <Link href="/events" className="link-quiet mb-1">
              Explore All Events
            </Link>
          </div>

          <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {eventCategories.map((ev) => (
              <li
                key={ev.slug}
                className="reveal card card-hover group flex flex-col overflow-hidden"
              >
                <div className="frame frame-zoom aspect-[16/10]">
                  <Image
                    src={ev.image}
                    alt={ev.alt}
                    fill
                    loading="lazy"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="font-display text-[23px] leading-tight text-charcoal-900">
                      {ev.title}
                    </h3>
                    <span
                      lang="ta"
                      className="shrink-0 text-[11px] text-charcoal-400"
                    >
                      {ev.ta}
                    </span>
                  </div>
                  <p className="mt-3 flex-1 text-[14px] leading-relaxed text-charcoal-600">
                    {ev.body}
                  </p>
                  <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-beige-200 pt-4">
                    <span className="text-[10px] uppercase tracking-[0.14em] text-charcoal-400">
                      Ideal Halls:
                    </span>
                    {ev.recommendedHalls.map((slug) => {
                      const v = venues.find((x) => x.slug === slug);
                      return v ? (
                        <Link
                          key={slug}
                          href={`/halls/${slug}`}
                          className="text-[11.5px] font-medium text-maroon-800 hover:underline"
                        >
                          {v.shortName}
                        </Link>
                      ) : null;
                    })}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* SECTION 08 — OUR SERVICES */}
      <section className="band bg-ivory-50">
        <div className="shell">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              number="05"
              eyebrow="Our Services"
              title="Decorations, dining, sound & event coordination"
              intro="Clear distinction between facilities included with your venue booking and specialist arrangements coordinated on request."
            />
            <Link href="/services" className="link-quiet mb-1">
              Services Details
            </Link>
          </div>

          <ul className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <li
                key={s.slug}
                className="reveal card card-hover group flex flex-col overflow-hidden"
              >
                <div className="frame frame-zoom aspect-[3/2]">
                  <Image
                    src={s.image}
                    alt={s.alt}
                    fill
                    loading="lazy"
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover"
                  />
                  <span
                    className={[
                      "absolute left-3 top-3 px-2.5 py-1 text-[9.5px] font-medium uppercase tracking-[0.14em]",
                      s.availability === "Included with venue"
                        ? "bg-sage-600 text-ivory-50"
                        : "bg-maroon-800 text-ivory-50",
                    ].join(" ")}
                  >
                    {s.availability}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="font-display text-[23px] leading-tight text-charcoal-900">
                      {s.title}
                    </h3>
                  </div>
                  <p lang="ta" className="mt-1 text-[11.5px] text-gold-600">
                    {s.ta}
                  </p>
                  <p className="mt-3 flex-1 text-[14px] leading-relaxed text-charcoal-600">
                    {s.body}
                  </p>
                  <Link href="/services" className="link-quiet mt-5">
                    Service Overview
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* SECTION 09 — WEDDING AND EVENT GALLERY */}
      <section className="band bg-white">
        <div className="shell">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              number="06"
              eyebrow="Wedding & Event Gallery"
              title="Real moments across all five halls"
              intro="Filter photographs by venue, wedding decorations, or real celebrations — click any photograph to expand."
            />
            <Link href="/gallery" className="link-quiet mb-1">
              Full Screen Gallery
            </Link>
          </div>
          <div className="mt-10">
            <GalleryGrid limit={12} showFilters={true} />
          </div>
        </div>
      </section>

      {/* SECTION 10 — CUSTOMER TESTIMONIALS */}
      <section className="relative band bg-ivory-100">
        <KolamPattern className="text-maroon-800" opacity={0.055} />
        <div className="shell relative">
          <div className="mx-auto max-w-3xl text-center">
            <p className="reveal eyebrow">Customer Testimonials</p>
            <h2 className="reveal d2 mt-4 text-charcoal-900">
              Families who celebrated at Sri Sundar Mahal
            </h2>
            <OrnamentDivider className="mt-6" />
            <p className="reveal mt-5 text-[13.5px] leading-relaxed text-charcoal-600">
              Explore verified guest feedback directly on Google Reviews, or
              preview the layout cards below (clearly tagged as sample cards
              pending written client approval).
            </p>
          </div>

          <div className="mt-12">
            <TestimonialCarousel />
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-6">
            <a
              href={site.googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              View Verified Google Reviews
            </a>
            <Link href="/feedback" className="link-quiet">
              Testimonials Page
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 11 — CONTACT AND BOOKING ENQUIRY */}
      <section
        id="contact-enquiry"
        className="band bg-beige-100 scroll-mt-20"
      >
        <div className="shell">
          <div className="grid gap-12 lg:grid-cols-[0.88fr_1.12fr] lg:gap-16">
            <div>
              <SectionHeading
                number="07"
                eyebrow="Contact & Booking Enquiry"
                title="Plan your celebration with our bookings desk"
                intro="Call us directly, message on WhatsApp, visit 99 Thippusultan Road in Sathyamangalam, or submit your event details alongside."
              />

              <div className="mt-8 space-y-6 border-t border-beige-300 pt-6">
                <div>
                  <p className="text-[10.5px] uppercase tracking-[0.18em] text-charcoal-400">
                    Address
                  </p>
                  <address className="mt-2 space-y-1 text-[15px] not-italic leading-relaxed text-charcoal-700">
                    {addressLines.map((l) => (
                      <span key={l} className="block">
                        {l}
                      </span>
                    ))}
                    <span className="block">
                      {site.address.district} District, {site.address.state}
                    </span>
                  </address>
                </div>

                <div>
                  <p className="text-[10.5px] uppercase tracking-[0.18em] text-charcoal-400">
                    Direct Phone Numbers
                  </p>
                  <ul className="mt-2 space-y-1.5">
                    {site.phones.map((p) => (
                      <li key={p.tel} className="flex items-baseline gap-3">
                        <a
                          href={`tel:${p.tel}`}
                          className="text-[15.5px] font-medium tabular-nums text-maroon-800 hover:underline"
                        >
                          {p.number}
                        </a>
                        <span className="text-[10.5px] uppercase tracking-[0.14em] text-charcoal-400">
                          {p.label}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap gap-3">
                  <a
                    href={waLink(
                      "Hello Sri Sundar Mahal, I would like to enquire about booking a marriage hall.",
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary"
                  >
                    WhatsApp Enquiry
                  </a>
                  <a
                    href={mapLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline"
                  >
                    Open Google Maps
                  </a>
                </div>
              </div>

              {/* Embedded Google Map */}
              <div className="relative mt-8 min-h-[260px] overflow-hidden border border-beige-300 bg-white">
                <iframe
                  title="Map showing Sri Sundar Mahal, Sathyamangalam"
                  src={mapEmbedSrc}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="absolute inset-0 h-full w-full"
                />
              </div>
            </div>

            <div>
              <EnquiryForm />
            </div>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
