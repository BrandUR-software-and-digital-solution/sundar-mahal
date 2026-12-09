"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { venues } from "@/lib/venues";
import { site } from "@/lib/site";
import { BrandLogo } from "@/components/Ornaments";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  // "Our Halls" dropdown inserted here
  { href: "/amenities", label: "Facilities" },
  { href: "/services", label: "Services" },
  { href: "/gallery", label: "Gallery" },
  { href: "/feedback", label: "Testimonials" },
  { href: "/contact", label: "Contact" },
];

export default function SiteNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hallsOpen, setHallsOpen] = useState(false);

  const isHome = pathname === "/";
  const transparent = isHome && !scrolled && !open;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setHallsOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        setHallsOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const linkClass = (href: string) =>
    [
      "relative py-2 text-[11.5px] font-medium uppercase tracking-[0.13em] transition-colors whitespace-nowrap",
      "after:absolute after:bottom-1 after:left-0 after:h-px after:w-full after:origin-left after:bg-current after:transition-transform after:duration-300",
      pathname === href
        ? "after:scale-x-100"
        : "after:scale-x-0 hover:after:scale-x-100",
      transparent
        ? "text-ivory-50/90 hover:text-ivory-50"
        : pathname === href
          ? "text-maroon-800"
          : "text-charcoal-700 hover:text-maroon-800",
    ].join(" ");

  return (
    <>
      <header
        className={[
          "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter,box-shadow] duration-500",
          transparent
            ? "border-b border-white/10 bg-gradient-to-b from-maroon-950/60 to-transparent"
            : "border-b border-beige-200 bg-ivory-50/95 shadow-[0_4px_24px_-12px_rgba(42,10,18,0.14)] backdrop-blur-md",
        ].join(" ")}
      >
        <div className="shell-wide flex h-[70px] items-center justify-between gap-4 md:h-[78px]">
          <Link
            href="/"
            aria-label={`${site.name} — Home`}
            className={[
              "group flex items-center gap-3 leading-none transition-colors",
              transparent ? "text-ivory-50" : "text-maroon-800",
            ].join(" ")}
          >
            <BrandLogo
              light={transparent}
              className="h-9 w-9 shrink-0 transition-transform duration-500 group-hover:scale-105 md:h-10 md:w-10"
            />
            <span className="flex flex-col">
              <span className="font-display text-[20px] font-medium tracking-[0.02em] md:text-[23px]">
                Sri Sundar Mahal
              </span>
              <span
                className={[
                  "mt-1 text-[8.5px] uppercase tracking-[0.3em]",
                  transparent ? "text-gold-200" : "text-gold-600",
                ].join(" ")}
              >
                Sathyamangalam
              </span>
            </span>
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-5 xl:flex">
            {navItems.slice(0, 2).map((l) => (
              <Link key={l.href} href={l.href} className={linkClass(l.href)}>
                {l.label}
              </Link>
            ))}

            <div
              className="relative"
              onMouseEnter={() => setHallsOpen(true)}
              onMouseLeave={() => setHallsOpen(false)}
            >
              <button
                type="button"
                aria-expanded={hallsOpen}
                aria-haspopup="true"
                onClick={() => setHallsOpen((v) => !v)}
                className={[
                  "flex items-center gap-1.5 py-2 text-[11.5px] font-medium uppercase tracking-[0.13em] transition-colors whitespace-nowrap",
                  transparent
                    ? "text-ivory-50/90 hover:text-ivory-50"
                    : pathname.startsWith("/halls")
                      ? "text-maroon-800"
                      : "text-charcoal-700 hover:text-maroon-800",
                ].join(" ")}
              >
                Our Halls
                <svg
                  width="9"
                  height="6"
                  viewBox="0 0 9 6"
                  aria-hidden="true"
                  className={`transition-transform duration-300 ${hallsOpen ? "rotate-180" : ""}`}
                >
                  <path
                    d="M1 1l3.5 3.5L8 1"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.2"
                  />
                </svg>
              </button>
              <div
                className={[
                  "absolute left-1/2 top-full w-[320px] -translate-x-1/2 pt-3 transition-all duration-300",
                  hallsOpen
                    ? "visible opacity-100"
                    : "pointer-events-none invisible -translate-y-1 opacity-0",
                ].join(" ")}
              >
                <ul className="border border-beige-200 bg-ivory-50 p-2 shadow-[var(--shadow-lift)]">
                  {venues.map((v) => (
                    <li key={v.slug}>
                      <Link
                        href={`/halls/${v.slug}`}
                        className="flex items-baseline justify-between gap-3 px-3 py-2.5 text-[14px] text-charcoal-900 transition-colors hover:bg-beige-100 hover:text-maroon-800"
                      >
                        <span className="font-medium">{v.name}</span>
                        <span className="shrink-0 text-[11px] tabular-nums text-charcoal-400">
                          {v.capacityMin}–{v.capacityMax.toLocaleString("en-IN")}
                        </span>
                      </Link>
                    </li>
                  ))}
                  <li className="mt-1 flex items-center justify-between border-t border-beige-200 pt-1">
                    <Link
                      href="/halls"
                      className="block px-3 py-2.5 text-[11px] font-medium uppercase tracking-[0.14em] text-gold-600 hover:text-maroon-800"
                    >
                      All five halls
                    </Link>
                    <Link
                      href="/compare"
                      className="block px-3 py-2.5 text-[11px] uppercase tracking-[0.14em] text-charcoal-600 hover:text-maroon-800"
                    >
                      Compare
                    </Link>
                  </li>
                </ul>
              </div>
            </div>

            {navItems.slice(2).map((l) => (
              <Link key={l.href} href={l.href} className={linkClass(l.href)}>
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={`tel:${site.phones[0].tel}`}
              className={[
                "hidden text-[12px] font-medium tracking-[0.04em] transition-colors 2xl:inline-flex 2xl:items-center 2xl:gap-1.5",
                transparent
                  ? "text-ivory-50/85 hover:text-ivory-50"
                  : "text-charcoal-700 hover:text-maroon-800",
              ].join(" ")}
            >
              <svg width="13" height="13" viewBox="0 0 16 16" aria-hidden="true">
                <path
                  d="M3.2 1.5h2.1l1.1 2.9L5 5.6a10 10 0 0 0 5.4 5.4l1.2-1.4 2.9 1.1v2.1c0 .8-.7 1.5-1.5 1.4C7.4 13.8 2.2 8.6 1.8 3c0-.8.6-1.5 1.4-1.5Z"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.2"
                  strokeLinejoin="round"
                />
              </svg>
              <span className="tabular-nums">{site.phones[0].number}</span>
            </a>

            <Link
              href="/enquire"
              className={[
                "btn hidden !min-h-[42px] !px-5 !text-[11px] sm:inline-flex",
                transparent ? "btn-gold" : "btn-primary",
              ].join(" ")}
            >
              Enquire Now
            </Link>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className={[
                "flex h-10 w-10 items-center justify-center xl:hidden",
                transparent ? "text-ivory-50" : "text-maroon-800",
              ].join(" ")}
            >
              <span className="relative block h-3 w-6">
                <span
                  className={`absolute left-0 block h-px w-6 bg-current transition-all duration-300 ${
                    open ? "top-1.5 rotate-45" : "top-0"
                  }`}
                />
                <span
                  className={`absolute left-0 block h-px w-6 bg-current transition-all duration-300 ${
                    open ? "top-1.5 -rotate-45" : "top-3"
                  }`}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={[
          "fixed inset-0 z-40 bg-ivory-50 transition-all duration-300 xl:hidden",
          open ? "visible opacity-100" : "pointer-events-none invisible opacity-0",
        ].join(" ")}
      >
        <nav
          aria-label="Mobile"
          className="flex h-full flex-col overflow-y-auto px-6 pb-10 pt-[92px]"
        >
          <p className="eyebrow">Our Five Halls</p>
          <ul className="mt-3 divide-y divide-beige-200 border-y border-beige-200">
            {venues.map((v) => (
              <li key={v.slug}>
                <Link
                  href={`/halls/${v.slug}`}
                  className="flex items-baseline justify-between gap-3 py-3"
                >
                  <span className="font-display text-[19px] text-charcoal-900">
                    {v.name}
                  </span>
                  <span className="shrink-0 text-[11px] tabular-nums text-charcoal-400">
                    {v.capacityMin}–{v.capacityMax.toLocaleString("en-IN")}
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          <ul className="mt-5 divide-y divide-beige-200">
            {[
              ...navItems,
              { href: "/halls", label: "All Halls" },
              { href: "/events", label: "Events We Host" },
              { href: "/compare", label: "Compare Halls" },
              { href: "/availability", label: "Availability" },
            ].map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="block py-3">
                  <span className="text-[15px] text-charcoal-700">
                    {l.label}
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-auto flex flex-col gap-3 pt-8">
            <Link href="/enquire" className="btn btn-primary w-full">
              Enquire Now
            </Link>
            <a
              href={`tel:${site.phones[0].tel}`}
              className="btn btn-outline w-full"
            >
              Call {site.phones[0].number}
            </a>
          </div>
        </nav>
      </div>
    </>
  );
}
