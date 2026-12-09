import type { Metadata } from "next";
import Link from "next/link";
import { site, addressLines } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy",
  description:
    "What Sri Sundar Mahal does with the details you send through an enquiry, and how to have them removed.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <section className="bg-ivory-50 pb-20 pt-[116px] md:pb-28 md:pt-[140px]">
      <div className="shell max-w-3xl">
        <p className="eyebrow">Privacy</p>
        <h1 className="d2 mt-4 text-charcoal-900">
          What happens to the details you send
        </h1>
        <p className="lede mt-5">
          This page explains, in plain language, what this website does with the
          information you give it. It is deliberately short because very little
          is collected.
        </p>

        <div className="mt-12 space-y-10">
          <div>
            <h2 className="font-display text-[23px] text-charcoal-900">
              What we collect
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-charcoal-600">
              Only what you type into the enquiry form: your name, mobile
              number, an email address if you choose to give one, the hall and
              date you are asking about, the type of function, the number of
              guests and any notes you add. Nothing else is collected, and there
              is no sign-in on this site.
            </p>
          </div>

          <div>
            <h2 className="font-display text-[23px] text-charcoal-900">
              Where it goes
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-charcoal-600">
              The enquiry form on this site prepares a message and opens
              WhatsApp so you can send it yourself. Your details therefore reach
              us through WhatsApp, and WhatsApp&rsquo;s own privacy terms apply
              to that message. We do not run our own database of form
              submissions on this website.
            </p>
          </div>

          <div>
            <h2 className="font-display text-[23px] text-charcoal-900">
              What we use it for
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-charcoal-600">
              To answer your enquiry: to tell you whether a date is free, to
              arrange a visit, and to send a quotation. We do not sell your
              details, and we do not add you to a marketing list.
            </p>
          </div>

          <div>
            <h2 className="font-display text-[23px] text-charcoal-900">
              How long we keep it
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-charcoal-600">
              Enquiries are kept for as long as they are useful for answering
              you — typically until the function has taken place or the enquiry
              has clearly lapsed. Ask us and we will delete yours.
            </p>
          </div>

          <div>
            <h2 className="font-display text-[23px] text-charcoal-900">
              Cookies and tracking
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-charcoal-600">
              This site does not set advertising or analytics cookies. The map
              on the contact page is an embedded Google Map, which may set its
              own cookies once it loads.
            </p>
          </div>

          <div>
            <h2 className="font-display text-[23px] text-charcoal-900">
              Asking us to remove your details
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-charcoal-600">
              Call or message the office and tell us the number you enquired
              from. We will remove the enquiry.
            </p>
            <address className="mt-5 space-y-1 text-[14.5px] not-italic leading-relaxed text-charcoal-700">
              {addressLines.map((l) => (
                <span key={l} className="block">
                  {l}
                </span>
              ))}
              <a
                href={`tel:${site.phones[0].tel}`}
                className="mt-2 block tabular-nums text-maroon-800 hover:underline"
              >
                {site.phones[0].number}
              </a>
            </address>
          </div>
        </div>

        <div className="mt-12 border-t border-beige-200 pt-6">
          <Link href="/contact" className="link-quiet">
            Back to contact
          </Link>
        </div>
      </div>
    </section>
  );
}
