import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import FaqList from "@/components/FaqList";
import CtaBand from "@/components/CtaBand";
import { faqs } from "@/lib/faqs";

export const metadata: Metadata = {
  title: "Frequently asked questions",
  description:
    "Capacity, air conditioning, parking, guest rooms, catering, visiting the halls and how a booking is confirmed at Sri Sundar Mahal, Sathyamangalam.",
  alternates: { canonical: "/faq" },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function FaqPage() {
  return (
    <>
      <PageHero
        image="/images/halls/lotus/hero-6.webp"
        alt="A long dining table laid for a function at Lotus Mini Hall"
        eyebrow="Questions"
        title="What people ask before they book"
        intro="If the answer you need is not here, call the office. There is someone on site every day between eight in the morning and ten at night."
        breadcrumb={[{ href: "/faq", label: "FAQ" }]}
      />

      <section className="band bg-ivory-50">
        <div className="shell grid gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">
          <div>
            <p className="eyebrow">Practical answers</p>
            <p className="mt-4 text-[15px] leading-relaxed text-charcoal-600">
              Capacity, air conditioning, parking, rooms, catering, visiting and
              how a date is held.
            </p>
            <div className="mt-8 flex flex-col gap-3">
              <Link href="/enquire" className="btn btn-primary">
                Send an enquiry
              </Link>
              <Link href="/compare" className="btn btn-outline">
                Compare the halls
              </Link>
            </div>
          </div>
          <div>
            <FaqList />
          </div>
        </div>
      </section>

      <CtaBand />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </>
  );
}
