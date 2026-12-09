import type { Metadata } from "next";
import Image from "@/components/SiteImage";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import CtaBand from "@/components/CtaBand";
import { venues } from "@/lib/venues";

export const metadata: Metadata = {
  title: "About the halls",
  description:
    "Five wedding halls on Thippusultan Road in the centre of Sathyamangalam, Erode district — a flagship mandapam, a newer hall, a mid-size hall, a mini hall and a party hall.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        image="/images/gallery/sundar-42.webp"
        alt="Sri Sundar Mahal lit up at night, seen from Thippusultan Road"
        eyebrow="One address, five halls"
        title="A street in Sathyamangalam, and the halls on it"
        intro="There are five of them now. They were not built at once, and they are not the same building repeated — each one was added for a kind of function the others were not right for."
        breadcrumb={[{ href: "/about", label: "About" }]}
      />

      <section className="band bg-ivory-50">
        <div className="shell grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <div>
            <p className="eyebrow">The place</p>
            <p className="reveal mt-5 font-display text-[27px] leading-[1.35] text-charcoal-900 md:text-[33px]">
              In a town like Sathyamangalam, a wedding is not a private event.
              Half the street is invited, the market closes early, and the
              question everyone asks is not whether you are having a reception
              but where.
            </p>
            <div className="reveal mt-7 space-y-5 text-[15.5px] leading-relaxed text-charcoal-700">
              <p>
                Being on Thippusultan Road, in the middle of town, is part of
                what these halls are. Guests do not need to be driven out to a
                bypass and back. Between the muhurtham and the meal there is a
                market street to walk to, and the bus stand is close enough that
                relatives arriving from Erode or Coimbatore do not need to be
                collected.
              </p>
              <p>
                The halls grew around that convenience. Sri Sundar Mahal is the
                one that takes the whole town — up to five thousand guests, with
                a dining hall and a large buffet hall alongside it. Sri Kumaran
                Mahal, with its glass front, was added for weddings that wanted
                a newer, quieter room. Sri Maharaja Mahal covers the middle:
                engagements, puberty functions, ear-piercing ceremonies and
                corporate meetings. Lotus Mini Hall exists because a function
                for twenty-five people should not be held in a hall built for a
                thousand. And Golden Party Hall was built for the feast itself.
              </p>
              <p>
                What has not changed is who answers the phone. The office is on
                site, and the people who run the halls are the people you speak
                to — about the date, the dining room, the rooms upstairs, or
                whether the stage will take the decoration you have in mind.
              </p>
            </div>
            <p
              lang="ta"
              className="reveal mt-8 border-l-2 border-gold-400 pl-5 text-[14.5px] leading-loose text-charcoal-600"
            >
              சத்தியமங்கலம் நகரின் மையப்பகுதியில், திப்புசுல்தான் சாலையில் ஐந்து
              திருமண மண்டபங்கள். ஒவ்வொன்றும் ஒவ்வொரு வகையான விழாவுக்காக
              அமைக்கப்பட்டவை.
            </p>
          </div>

          <div className="reveal space-y-4 lg:pt-2">
            <div className="frame aspect-[4/5]">
              <Image
                src="/images/halls/sundar/hero-1.webp"
                alt="The façade of Sri Sundar Mahal at dusk"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
            <div className="frame aspect-[4/3]">
              <Image
                src="/images/gallery/sundar-38.webp"
                alt="A floral entrance arch installed at Sri Sundar Mahal for a function"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="band bg-white">
        <div className="shell">
          <p className="eyebrow">The five halls</p>
          <h2 className="d2 mt-4 max-w-2xl text-charcoal-900">
            Why there are five and not one
          </h2>

          <ul className="mt-12 divide-y divide-beige-200 border-y border-beige-200">
            {venues.map((v, i) => (
              <li key={v.slug}>
                <Link
                  href={`/halls/${v.slug}`}
                  className="group grid items-center gap-2 py-6 md:grid-cols-[48px_1.1fr_1.4fr_auto] md:gap-6"
                >
                  <span className="section-num">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span>
                    <span className="block font-display text-[23px] leading-tight text-charcoal-900 transition-colors group-hover:text-maroon-800">
                      {v.name}
                    </span>
                    <span className="mt-0.5 block text-[10.5px] uppercase tracking-[0.16em] text-gold-600">
                      {v.kind}
                    </span>
                  </span>
                  <span className="text-[14px] leading-relaxed text-charcoal-600">
                    {v.highlights[0]}
                  </span>
                  <span className="text-[12px] tabular-nums text-charcoal-400 md:text-right">
                    {v.capacity}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
