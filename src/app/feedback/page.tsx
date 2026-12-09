import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import TestimonialCarousel from "@/components/TestimonialCarousel";
import CtaBand from "@/components/CtaBand";
import { KolamPattern, OrnamentDivider } from "@/components/Ornaments";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Customer feedback",
  description:
    "Customer feedback for Sri Sundar Mahal, Sathyamangalam. Preview content pending approved customer reviews.",
  alternates: { canonical: "/feedback" },
  robots: { index: false, follow: true },
};

export default function FeedbackPage() {
  return (
    <>
      <PageHero
        image="/images/gallery/sundar-14.webp"
        alt="Guests seated in the hall at Sri Sundar Mahal during a wedding function"
        eyebrow="Customer feedback"
        title="Top-Rated Marriage Hall – Customer Feedback"
        intro="What families say about holding a function in these halls — reviewed before publication, with names only where permission was given."
        breadcrumb={[{ href: "/feedback", label: "Feedback" }]}
      />

      <section className="relative band bg-ivory-100">
        <KolamPattern className="text-maroon-800" opacity={0.06} />
        <div className="shell relative">
          <div className="mx-auto max-w-2xl text-center">
            <p className="reveal eyebrow">A note before you read</p>
            <h2 className="reveal d3 mt-4 text-charcoal-900">
              These are sample reviews
            </h2>
            <OrnamentDivider className="mt-6" />
            <p className="reveal mt-5 text-[14px] leading-relaxed text-charcoal-600">
              The cards below are <strong className="font-medium">preview
              content</strong>, written so the layout can be reviewed. They are
              not real customers and the ratings are not real ratings. Verified
              reviews — with the customer&rsquo;s approval and, where possible,
              a link to the source — will replace them before this page is
              published.
            </p>
          </div>

          <div className="mt-12">
            <TestimonialCarousel />
          </div>

          <div className="mx-auto mt-16 max-w-2xl border-t border-beige-300 pt-8 text-center">
            <p className="text-[14px] leading-relaxed text-charcoal-600">
              Held a function here and would like to be quoted? Call the office
              and tell us the date and the hall. We only publish reviews where
              the family has agreed to it.
            </p>
            <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
              <a
                href={site.googleReviewsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                View Verified Google Reviews
              </a>
              <Link href="/contact" className="btn btn-outline">
                Contact the office
              </Link>
              <Link href="/halls" className="btn btn-outline">
                See the halls
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
