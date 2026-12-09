import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import EnquiryForm from "@/components/EnquiryForm";
import FaqList from "@/components/FaqList";
import { site, addressLines, mapEmbedSrc, mapLink, waLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact & directions",
  description:
    "Sri Sundar Mahal, 99 Thippusultan Road, Sathyamangalam 638401, Erode district. Call +91 99941 77999, message on WhatsApp, or send an enquiry about a date.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        image="/images/gallery/sundar-42.webp"
        alt="Sri Sundar Mahal lit up at night on Thippusultan Road"
        eyebrow="Open every day, 8am – 10pm"
        title="Come and see the halls"
        intro="The office is on site. Call, message, or send the form below — and if you are passing through Sathyamangalam, walk in and ask to see the halls."
        breadcrumb={[{ href: "/contact", label: "Contact" }]}
      />

      <section className="band bg-ivory-50">
        <div className="shell grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div>
            <p className="eyebrow">The office</p>
            <h2 className="d3 mt-4 text-charcoal-900">
              99 Thippusultan Road
            </h2>
            <address className="mt-4 space-y-1 text-[15px] not-italic leading-relaxed text-charcoal-600">
              {addressLines.map((l) => (
                <span key={l} className="block">
                  {l}
                </span>
              ))}
              <span className="block">
                {site.address.district} district, {site.address.state}
              </span>
            </address>

            <div className="mt-8 space-y-5">
              <div>
                <p className="text-[10.5px] uppercase tracking-[0.18em] text-charcoal-400">
                  Call
                </p>
                <ul className="mt-2 space-y-1.5">
                  {site.phones.map((p) => (
                    <li key={p.tel} className="flex items-baseline gap-3">
                      <a
                        href={`tel:${p.tel}`}
                        className="text-[16px] tabular-nums text-maroon-800 hover:underline"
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

              <div>
                <p className="text-[10.5px] uppercase tracking-[0.18em] text-charcoal-400">
                  WhatsApp
                </p>
                <a
                  href={waLink(
                    "Hello Sri Sundar Mahal, I would like to ask about a booking.",
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex text-[16px] text-maroon-800 hover:underline"
                >
                  Message us on WhatsApp
                </a>
              </div>

              <div>
                <p className="text-[10.5px] uppercase tracking-[0.18em] text-charcoal-400">
                  Hours
                </p>
                <p className="mt-2 text-[15px] text-charcoal-700">
                  {site.hours}
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={mapLink}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline"
              >
                Open in Maps
              </a>
              <a
                href={`tel:${site.phones[0].tel}`}
                className="btn btn-primary"
              >
                Call now
              </a>
            </div>

            <div className="mt-8 border border-beige-200 bg-white p-5">
              <p className="text-[13px] leading-relaxed text-charcoal-600">
                <strong className="font-medium text-charcoal-900">
                  Visiting to see a hall?
                </strong>{" "}
                Call ahead so someone is free to walk you through. Mornings and
                late afternoons are usually quietest.
              </p>
            </div>
          </div>

          <div>
            <div className="relative min-h-[300px] border border-beige-200 md:min-h-[380px]">
              <iframe
                title="Map showing Sri Sundar Mahal, Sathyamangalam"
                src={mapEmbedSrc}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 h-full w-full"
              />
            </div>

            <div id="enquire" className="mt-10 scroll-mt-24">
              <p className="eyebrow">Or send an enquiry</p>
              <h2 className="d3 mt-3 text-charcoal-900">
                Ask about a date
              </h2>
              <p className="mt-3 max-w-lg text-[14.5px] leading-relaxed text-charcoal-600">
                Seven fields, two required. We reply with availability and a
                quotation — usually the same day.
              </p>
              <div className="mt-6">
                <EnquiryForm />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="band bg-white">
        <div className="shell grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <p className="eyebrow">Before you ask</p>
            <h2 className="d2 mt-4 text-charcoal-900">
              Common questions
            </h2>
          </div>
          <div>
            <FaqList limit={5} />
          </div>
        </div>
      </section>
    </>
  );
}
