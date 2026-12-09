import Link from "next/link";
import { venues } from "@/lib/venues";
import { services } from "@/lib/services";
import { site, addressLines, mapLink } from "@/lib/site";
import { BrandLogo, LampMark } from "@/components/Ornaments";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-maroon-950 text-ivory-50">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold-400/50 to-transparent"
      />
      <div className="shell-wide py-16 md:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.35fr_1fr_1fr_1.15fr] lg:gap-10">
          <div>
            <div className="flex items-center gap-3">
              <BrandLogo light className="h-10 w-10 shrink-0" />
              <div>
                <p className="font-display text-[28px] leading-none">
                  Sri Sundar Mahal
                </p>
                <p className="mt-1.5 flex items-center gap-2 text-[9px] uppercase tracking-[0.3em] text-gold-300">
                  <LampMark tone="#D4B77E" className="h-3 w-2" />
                  Sathyamangalam · Erode
                </p>
              </div>
            </div>
            <p className="mt-6 max-w-xs text-[14px] leading-relaxed text-ivory-50/70">
              Five air-conditioned halls in the centre of Sathyamangalam, for
              weddings, receptions and every function in between.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-5">
              <a
                href={site.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[11px] uppercase tracking-[0.15em] text-ivory-50/60 transition-colors hover:text-gold-300"
              >
                Instagram
              </a>
              <a
                href={site.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[11px] uppercase tracking-[0.15em] text-ivory-50/60 transition-colors hover:text-gold-300"
              >
                Facebook
              </a>
              <a
                href={site.social.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[11px] uppercase tracking-[0.15em] text-ivory-50/60 transition-colors hover:text-gold-300"
              >
                YouTube
              </a>
            </div>
          </div>

          <nav aria-label="Footer venues">
            <p className="text-[10px] uppercase tracking-[0.24em] text-gold-300">
              Our venues
            </p>
            <ul className="mt-5 space-y-3">
              {venues.map((v) => (
                <li key={v.slug}>
                  <Link
                    href={`/halls/${v.slug}`}
                    className="text-[14px] text-ivory-50/75 transition-colors hover:text-ivory-50"
                  >
                    {v.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Footer services">
            <p className="text-[10px] uppercase tracking-[0.24em] text-gold-300">
              Services
            </p>
            <ul className="mt-5 space-y-3">
              {services.slice(0, 6).map((s) => (
                <li key={s.slug}>
                  <Link
                    href="/services"
                    className="text-[14px] text-ivory-50/75 transition-colors hover:text-ivory-50"
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="text-[10px] uppercase tracking-[0.24em] text-gold-300">
              Visit &amp; call
            </p>
            <address className="mt-5 space-y-1 text-[14px] not-italic leading-relaxed text-ivory-50/75">
              {addressLines.map((l) => (
                <span key={l} className="block">
                  {l}
                </span>
              ))}
              <span className="block">
                {site.address.district} district, {site.address.state}
              </span>
            </address>
            <div className="mt-4 space-y-1.5">
              {site.phones.map((p) => (
                <a
                  key={p.tel}
                  href={`tel:${p.tel}`}
                  className="flex items-baseline gap-3 text-[14px] text-ivory-50/75 transition-colors hover:text-ivory-50"
                >
                  <span className="tabular-nums">{p.number}</span>
                  <span className="text-[10px] uppercase tracking-[0.14em] text-ivory-50/40">
                    {p.label}
                  </span>
                </a>
              ))}
            </div>
            <a
              href={mapLink}
              target="_blank"
              rel="noopener noreferrer"
              className="link-quiet mt-5 text-gold-300"
            >
              Get directions
            </a>
          </div>
        </div>

        <div className="mt-14 border-t border-white/10 pt-6">
          <nav
            aria-label="Footer"
            className="flex flex-wrap gap-x-7 gap-y-2 text-[11px] uppercase tracking-[0.14em] text-ivory-50/50"
          >
            {[
              ["/", "Home"],
              ["/about", "About us"],
              ["/halls", "Our Halls"],
              ["/amenities", "Facilities"],
              ["/services", "Services"],
              ["/events", "Events"],
              ["/gallery", "Gallery"],
              ["/feedback", "Testimonials"],
              ["/compare", "Compare"],
              ["/availability", "Availability"],
              ["/faq", "FAQ"],
              ["/contact", "Contact"],
              ["/enquire", "Enquire"],
              ["/privacy", "Privacy"],
            ].map(([href, label]) => (
              <Link
                key={href}
                href={href}
                className="transition-colors hover:text-ivory-50"
              >
                {label}
              </Link>
            ))}
          </nav>
          <div className="mt-5 flex flex-col justify-between gap-2 text-[11px] text-ivory-50/40 md:flex-row">
            <p>
              © {new Date().getFullYear()} Sri Sundar Mahal. All rights
              reserved.
            </p>
            <p>{site.hours}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
