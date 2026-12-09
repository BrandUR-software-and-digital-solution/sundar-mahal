import type { Metadata } from "next";
import { Cormorant_Garamond, Inter, Noto_Sans_Tamil } from "next/font/google";
import "./globals.css";
import SiteNav from "@/components/SiteNav";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";
import FloatingActions from "@/components/BackToTop";
import { site } from "@/lib/site";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const body = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const tamil = Noto_Sans_Tamil({
  subsets: ["tamil", "latin"],
  weight: ["400", "500", "600"],
  variable: "--font-tamil",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Sri Sundar Mahal — Wedding Halls in Sathyamangalam, Erode",
    template: "%s · Sri Sundar Mahal",
  },
  description:
    "Five air-conditioned wedding halls, marriage mandapams and party venues in the centre of Sathyamangalam, Erode district — from a 25-guest mini hall to a 5,000-guest mandapam.",
  keywords: [
    "marriage hall Sathyamangalam",
    "wedding hall Erode",
    "kalyana mandapam Sathyamangalam",
    "party hall Sathyamangalam",
    "reception hall Erode district",
    "Sri Sundar Mahal",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_IN",
    url: site.url,
    title: "Sri Sundar Mahal — Wedding Halls in Sathyamangalam",
    description:
      "Five air-conditioned halls for weddings, receptions and celebrations in the centre of Sathyamangalam, Erode district.",
    images: [
      {
        url: "/images/halls/sundar/hero-1.webp",
        width: 1920,
        height: 780,
        alt: "Sri Sundar Mahal, Sathyamangalam",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sri Sundar Mahal — Wedding Halls in Sathyamangalam",
    description:
      "Five air-conditioned halls for weddings, receptions and celebrations in Sathyamangalam, Erode district.",
    images: ["/images/halls/sundar/hero-1.webp"],
  },
  robots: { index: true, follow: true },
};

const localBusiness = {
  "@context": "https://schema.org",
  "@type": "EventVenue",
  "@id": `${site.url}/#venue`,
  name: site.name,
  description:
    "A group of five air-conditioned wedding halls, marriage mandapams and party venues in Sathyamangalam, Erode district, Tamil Nadu.",
  url: site.url,
  image: `${site.url}/images/halls/sundar/hero-1.webp`,
  telephone: site.phones.map((p) => p.number),
  address: {
    "@type": "PostalAddress",
    streetAddress: `${site.address.line1}, ${site.address.line2}`,
    addressLocality: site.address.city,
    addressRegion: site.address.state,
    postalCode: site.address.pin,
    addressCountry: site.address.country,
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: site.geo.lat,
    longitude: site.geo.lng,
  },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
      "Sunday",
    ],
    opens: "08:00",
    closes: "22:00",
  },
  sameAs: [site.social.instagram, site.social.facebook, site.social.youtube],
  areaServed: [
    { "@type": "City", name: "Sathyamangalam" },
    { "@type": "City", name: "Erode" },
    { "@type": "City", name: "Coimbatore" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en-IN"
      suppressHydrationWarning
      className={`${display.variable} ${body.variable} ${tamil.variable}`}
    >
      <body>
        {/* Marks the document as JS-capable before first paint, so the
            scroll-reveal animation never hides content for no-JS visitors. */}
        <script
          dangerouslySetInnerHTML={{
            __html: 'document.documentElement.classList.add("js-reveal")',
          }}
        />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-maroon-800 focus:px-4 focus:py-2 focus:text-ivory-50"
        >
          Skip to content
        </a>
        <SiteNav />
        <main id="main">{children}</main>
        <Footer />
        <FloatingActions />
        <ScrollReveal />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusiness) }}
        />
      </body>
    </html>
  );
}
