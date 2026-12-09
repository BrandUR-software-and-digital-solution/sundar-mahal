import type { Metadata } from "next";
import Image from "@/components/SiteImage";
import Link from "next/link";
import { notFound } from "next/navigation";
import EnquiryForm from "@/components/EnquiryForm";
import CtaBand from "@/components/CtaBand";
import VideoPlayer from "@/components/VideoShowcase";
import { getVenueVideo } from "@/lib/videos";
import { getVenue, venues, facilities } from "@/lib/venues";
import { testimonials } from "@/lib/testimonials";
import { site, mapEmbedSrc, mapLink, addressLines } from "@/lib/site";

export function generateStaticParams() {
  return venues.map((v) => ({ slug: v.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const v = getVenue(slug);
  if (!v) return { title: "Hall not found" };
  return {
    title: `${v.name} — ${v.capacity}`,
    description: `${v.name} in Sathyamangalam: ${v.capacity}, ${v.dining}, ${v.ac ? "air-conditioned" : ""} ${
      v.rooms !== "—" ? "with guest rooms" : ""
    }. ${v.bestFor.slice(0, 3).join(", ")}.`.replace(/\s+/g, " "),
    alternates: { canonical: `/halls/${v.slug}` },
    openGraph: {
      title: `${v.name} — Sri Sundar Mahal, Sathyamangalam`,
      description: v.intro.slice(0, 180),
      images: [{ url: v.hero.src, alt: v.hero.alt }],
    },
  };
}

const relatedMap: Record<string, string[]> = {
  "sri-sundar-mahal": ["sri-kumaran-mahal", "lotus-mini-hall"],
  "sri-kumaran-mahal": ["sri-sundar-mahal", "sri-maharaja-mahal"],
  "sri-maharaja-mahal": ["lotus-mini-hall", "sri-kumaran-mahal"],
  "lotus-mini-hall": ["sri-maharaja-mahal", "golden-party-hall"],
  "golden-party-hall": ["sri-sundar-mahal", "sri-kumaran-mahal"],
};

export default async function VenuePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const venue = getVenue(slug);
  if (!venue) notFound();
  const video = getVenueVideo(venue.slug);

  const related = (relatedMap[venue.slug] ?? [])
    .map((s) => getVenue(s))
    .filter(Boolean) as typeof venues;

  const venueTestimonials = testimonials.filter((t) => t.venue === venue.name);

  const specs: [string, string][] = [
    ["Seated capacity", venue.seating],
    ["Dining", venue.dining],
    ["Air conditioning", venue.ac ? "Yes — hall, dining and rooms" : "—"],
    ["Guest rooms", venue.rooms],
    ["Parking", venue.parking],
    ["Kitchen", venue.kitchen],
  ];

  const venueSchema = {
    "@context": "https://schema.org",
    "@type": "EventVenue",
    name: venue.name,
    description: venue.intro,
    image: `${site.url}${venue.hero.src}`,
    url: `${site.url}/halls/${venue.slug}`,
    telephone: site.phones[0].number,
    maximumAttendeeCapacity: venue.capacityMax,
    address: {
      "@type": "PostalAddress",
      streetAddress: `${site.address.line1}, ${site.address.line2}`,
      addressLocality: site.address.city,
      addressRegion: site.address.state,
      postalCode: site.address.pin,
      addressCountry: site.address.country,
    },
  };

  return (
    <>
      {/* Hero */}
      <section className="relative flex min-h-[78svh] items-end overflow-hidden bg-maroon-950 pt-[68px] md:pt-[76px]">
        <Image
          src={venue.hero.src}
          alt={venue.hero.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-maroon-950 via-maroon-950/60 to-maroon-950/30" />
        <div className="absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-maroon-950/90 to-transparent" />
        <div className="shell relative w-full pb-12 pt-28 md:pb-16">
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-ivory-50/50"
          >
            <Link href="/" className="hover:text-ivory-50">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link href="/halls" className="hover:text-ivory-50">
              Our halls
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-ivory-50/80">{venue.name}</span>
          </nav>

          <p className="text-[10.5px] font-medium uppercase tracking-[0.26em] text-gold-300">
            {venue.kind} · {venue.capacity}
          </p>
          <h1 className="d1 mt-4 max-w-3xl text-ivory-50">{venue.name}</h1>
          <p lang="ta" className="mt-3 text-[15px] text-ivory-50/60">
            {venue.nameTa}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#enquire" className="btn btn-gold">
              Enquire about this hall
            </a>
            <a href={`tel:${site.phones[0].tel}`} className="btn btn-ghost-light">
              {site.phones[0].number}
            </a>
          </div>
        </div>
      </section>

      {/* Intro + specs */}
      <section className="band bg-ivory-50">
        <div className="shell grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">
          <div>
            <p className="eyebrow">The hall</p>
            <p className="reveal mt-5 font-display text-[26px] leading-[1.35] text-charcoal-900 md:text-[31px]">
              {venue.intro}
            </p>
            <p
              lang="ta"
              className="reveal mt-6 border-l-2 border-gold-400 pl-5 text-[14.5px] leading-loose text-charcoal-600"
            >
              {venue.introTa}
            </p>

            <div className="reveal mt-10">
              <h2 className="eyebrow">What it holds</h2>
              <ul className="mt-5 space-y-3">
                {venue.highlights.map((h) => (
                  <li
                    key={h}
                    className="flex items-baseline gap-3 text-[15px] leading-relaxed text-charcoal-700"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1 w-1 shrink-0 rounded-full bg-gold-500"
                    />
                    {h}
                  </li>
                ))}
              </ul>
            </div>

            <div className="reveal mt-10">
              <h2 className="eyebrow">Best suited to</h2>
              <ul className="mt-4 flex flex-wrap gap-2.5">
                {venue.bestFor.map((b) => (
                  <li
                    key={b}
                    className="rounded-full border border-beige-300 px-4 py-1.5 text-[13px] text-charcoal-700"
                  >
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <aside className="reveal">
            <div className="card sticky top-24 p-6 md:p-7">
              <h2 className="font-display text-[23px] text-charcoal-900">
                At a glance
              </h2>
              <dl className="mt-4">
                {specs.map(([k, v]) => (
                  <div key={k} className="spec-row">
                    <dt>{k}</dt>
                    <dd className="max-w-[60%]">{v}</dd>
                  </div>
                ))}
              </dl>

              <h3 className="mt-7 font-display text-[19px] text-charcoal-900">
                In the building
              </h3>
              <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2">
                {facilities.slice(0, 8).map((f) => (
                  <li
                    key={f.name}
                    className="text-[12.5px] leading-snug text-charcoal-600"
                  >
                    {f.name}
                  </li>
                ))}
              </ul>

              <div className="mt-7 flex flex-col gap-2.5">
                <a href="#enquire" className="btn btn-primary w-full">
                  Enquire about {venue.shortName}
                </a>
                <a
                  href={mapLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline w-full"
                >
                  Directions
                </a>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* Venue film */}
      {video && (
        <section className="band bg-maroon-950 text-ivory-50">
          <div className="shell grid items-center gap-10 lg:grid-cols-[1.25fr_0.75fr] lg:gap-16">
            <div className="reveal">
              <VideoPlayer video={video} sizes="(max-width: 1024px) 100vw, 60vw" />
            </div>
            <div>
              <p className="eyebrow !text-gold-300">The film</p>
              <h2 className="d3 mt-4 text-ivory-50">
                Walk through {venue.shortName}
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-ivory-50/70">
                {video.available
                  ? "Filmed on a function day, so what you see is the room as guests meet it — the entrance, the hall, the stage and the dining room."
                  : "There is no published film for this hall yet. Come and see it, or ask us to send photographs of the room set for your function."}
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-5">
                <a href="#enquire" className="link-quiet !text-gold-300">
                  Enquire about this hall
                </a>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Gallery */}
      <section className="band bg-white">
        <div className="shell">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="eyebrow">Photographs</p>
              <h2 className="d2 mt-4 text-charcoal-900">
                Inside {venue.name}
              </h2>
            </div>
            <Link href="/gallery" className="link-quiet mb-1">
              Full gallery
            </Link>
          </div>

          <ul className="mt-10 grid gap-3 sm:grid-cols-2 md:gap-4 lg:grid-cols-3">
            {venue.gallery.map((g, i) => (
              <li
                key={g.src + i}
                className={i === 0 ? "sm:col-span-2 lg:col-span-2" : ""}
              >
                <div
                  className={`frame frame-zoom ${
                    i === 0 ? "aspect-[16/9]" : "aspect-[4/3]"
                  }`}
                >
                  <Image
                    src={g.src}
                    alt={g.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover"
                  />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Customer feedback + Google Maps location + enquiry */}
      <section className="band bg-ivory-100">
        <div className="shell">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
            <div>
              <p className="eyebrow">Guest Feedback</p>
              <h2 className="d3 mt-3 text-charcoal-900">
                Feedback for {venue.name}
              </h2>
              <p className="mt-3 max-w-lg text-[14.5px] leading-relaxed text-charcoal-600">
                Read verified family and guest reviews for Sri Sundar Mahal on
                Google Maps. Below is a preview layout card pending client
                review sign-off.
              </p>
              {venueTestimonials.slice(0, 1).map((t) => (
                <blockquote
                  key={t.quote}
                  className="mt-6 border border-beige-200 bg-ivory-50 p-6"
                >
                  <p className="font-display text-[20px] leading-relaxed text-charcoal-900">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <footer className="mt-4 flex items-center justify-between gap-3 border-t border-beige-200 pt-3">
                    <span className="text-[12.5px] text-charcoal-600">
                      {t.context}
                    </span>
                    <span className="border border-gold-400/50 px-2 py-0.5 text-[9px] uppercase tracking-[0.14em] text-gold-600">
                      Sample
                    </span>
                  </footer>
                </blockquote>
              ))}
              <div className="mt-6 flex flex-wrap gap-4">
                <a
                  href={site.googleReviewsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline"
                >
                  View Verified Google Reviews
                </a>
              </div>
            </div>

            <div>
              <p className="eyebrow">Location Map</p>
              <h3 className="mt-2 font-display text-[24px] text-charcoal-900">
                99 Thippusultan Road, Sathyamangalam
              </h3>
              <div className="relative mt-4 min-h-[300px] border border-beige-300 bg-white">
                <iframe
                  title={`Map showing ${venue.name}, Sathyamangalam`}
                  src={mapEmbedSrc}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="absolute inset-0 h-full w-full"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Location + enquiry */}
      <section id="enquire" className="band bg-beige-100 scroll-mt-20">
        <div className="shell grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div>
            <p className="eyebrow">Enquire</p>
            <h2 className="d2 mt-4 text-charcoal-900">
              Ask about a date at {venue.name}
            </h2>
            <p className="mt-5 max-w-md text-[15px] leading-relaxed text-charcoal-600">
              Tell us the date, the function and roughly how many guests, and we
              will confirm availability and send a quotation. Nothing is held
              until you decide.
            </p>

            <div className="mt-8 space-y-4 border-t border-beige-300 pt-6">
              <div>
                <p className="text-[10.5px] uppercase tracking-[0.18em] text-charcoal-400">
                  Address
                </p>
                <address className="mt-1.5 text-[14.5px] not-italic leading-relaxed text-charcoal-700">
                  {addressLines.map((l) => (
                    <span key={l} className="block">
                      {l}
                    </span>
                  ))}
                </address>
              </div>
              <div>
                <p className="text-[10.5px] uppercase tracking-[0.18em] text-charcoal-400">
                  Open
                </p>
                <p className="mt-1.5 text-[14.5px] text-charcoal-700">
                  {site.hours}
                </p>
              </div>
              <div>
                <p className="text-[10.5px] uppercase tracking-[0.18em] text-charcoal-400">
                  Call
                </p>
                <p className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1">
                  {site.phones.map((p) => (
                    <a
                      key={p.tel}
                      href={`tel:${p.tel}`}
                      className="text-[14.5px] tabular-nums text-maroon-800 hover:underline"
                    >
                      {p.number}
                    </a>
                  ))}
                </p>
              </div>
            </div>
          </div>

          <EnquiryForm defaultHall={venue.slug} />
        </div>
      </section>

      {/* Related */}
      {related.length > 0 && (
        <section className="band-tight bg-ivory-50">
          <div className="shell">
            <p className="eyebrow">Other halls to consider</p>
            <div className="mt-8 grid gap-8 sm:grid-cols-2">
              {related.map((r) => (
                <Link
                  key={r.slug}
                  href={`/halls/${r.slug}`}
                  className="card card-hover group flex gap-5 overflow-hidden p-0"
                >
                  <span className="frame relative block w-[38%] shrink-0">
                    <Image
                      src={r.hero.src}
                      alt={r.hero.alt}
                      fill
                      sizes="200px"
                      className="object-cover"
                    />
                  </span>
                  <span className="flex flex-col justify-center py-5 pr-5">
                    <span className="font-display text-[21px] leading-tight text-charcoal-900 transition-colors group-hover:text-maroon-800">
                      {r.name}
                    </span>
                    <span className="mt-1 text-[11px] uppercase tracking-[0.14em] text-gold-600">
                      {r.capacity}
                    </span>
                    <span className="mt-2 text-[13.5px] leading-relaxed text-charcoal-600">
                      {r.kind}
                    </span>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaBand />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(venueSchema) }}
      />
    </>
  );
}
