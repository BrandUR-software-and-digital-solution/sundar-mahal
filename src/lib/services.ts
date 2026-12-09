export type Service = {
  slug: string;
  title: string;
  ta: string;
  body: string;
  availability: "Included with venue" | "Arranged on request";
  image: string;
  alt: string;
  hallSlugs: string[];
};

/**
 * Genuinely offered or coordinated venue services — preserving strict
 * distinction between infrastructure included with the hall and vendor
 * services arranged on request.
 */
export const services: Service[] = [
  {
    slug: "wedding-decorations",
    title: "Wedding & Stage Decorations",
    ta: "மணமேடை அலங்காரம்",
    body: "Floral mandapam arches, muhurtham backdrops, reception stage styling, and ceremonial entrance decor coordinated through your decorator or our trusted local team.",
    availability: "Arranged on request",
    image: "/images/gallery/sundar-18.webp",
    alt: "A wedding stage decorated with orange and white flowers at Sri Sundar Mahal",
    hallSlugs: ["sri-sundar-mahal", "sri-kumaran-mahal", "sri-maharaja-mahal"],
  },
  {
    slug: "catering-feast-arrangements",
    title: "Catering & Feast Arrangements",
    ta: "உணவு மற்றும் விருந்து ஏற்பாடுகள்",
    body: "Dedicated air-conditioned dining halls with traditional banana-leaf service, buffet halls for large crowds, and modern on-site kitchens supporting vegetarian and non-vegetarian feasts.",
    availability: "Included with venue",
    image: "/images/gallery/maharaja-dining.jpg",
    alt: "Air-conditioned dining hall laid with banana leaves at Sri Maharaja Mahal",
    hallSlugs: ["sri-sundar-mahal", "golden-party-hall", "sri-maharaja-mahal"],
  },
  {
    slug: "photography-videography",
    title: "Photography, Videography & LED Walls",
    ta: "புகைப்படம் மற்றும் எல்.இ.டி திரை",
    body: "Stage lighting, high-brightness LED display screens for live ceremony feeds and family photo reels, plus coordination with experienced wedding photographers and videographers.",
    availability: "Arranged on request",
    image: "/images/halls/golden/hero-1.webp",
    alt: "Large LED display screen beside a floral wedding stage inside the hall",
    hallSlugs: ["sri-sundar-mahal", "sri-kumaran-mahal", "golden-party-hall"],
  },
  {
    slug: "dj-music-entertainment",
    title: "DJ, Music & Traditional Performances",
    ta: "இசை, நாதஸ்வரம் மற்றும் டிஜே",
    body: "From auspicious Nadaswaram, Thavil and classical performances at dawn to reception sound systems and DJ arrangements in the evening.",
    availability: "Arranged on request",
    image: "/images/gallery/sundar-22.webp",
    alt: "A classical dance performance on stage at Sri Sundar Mahal",
    hallSlugs: ["sri-sundar-mahal", "sri-kumaran-mahal", "golden-party-hall"],
  },
  {
    slug: "event-arrangements",
    title: "Complete Event & Guest Arrangements",
    ta: "விழா மற்றும் விருந்தினர் ஏற்பாடுகள்",
    body: "On-site management support, A/C bridal and family guest rooms, valet-assisted parking, generator backup, CCTV security, and housekeeping throughout your celebration.",
    availability: "Included with venue",
    image: "/images/gallery/sundar-4.webp",
    alt: "An air-conditioned guest room at Sri Sundar Mahal",
    hallSlugs: [
      "sri-sundar-mahal",
      "sri-kumaran-mahal",
      "sri-maharaja-mahal",
      "lotus-mini-hall",
    ],
  },
];

export type EventCategory = {
  slug: string;
  title: string;
  ta: string;
  body: string;
  recommendedHalls: string[];
  image: string;
  alt: string;
};

export const eventCategories: EventCategory[] = [
  {
    slug: "weddings",
    title: "Weddings & Muhurtham",
    ta: "திருமணம்",
    body: "Full-day South Indian weddings with grand stage rituals, separate dining halls, and A/C family suites.",
    recommendedHalls: ["sri-sundar-mahal", "sri-kumaran-mahal"],
    image: "/images/gallery/sundar-14.webp",
    alt: "Guests seated during a traditional wedding ceremony at Sri Sundar Mahal",
  },
  {
    slug: "receptions",
    title: "Wedding Receptions",
    ta: "வரவேற்பு நிகழ்ச்சி",
    body: "Evening celebrations beneath high coffered ceilings and warm chandeliers, designed for smooth guest flow and dining.",
    recommendedHalls: ["sri-sundar-mahal", "sri-kumaran-mahal"],
    image: "/images/halls/sundar/hero-2.webp",
    alt: "Main hall arranged with chandeliers and gold chairs for an evening reception",
  },
  {
    slug: "engagements",
    title: "Engagement Ceremonies",
    ta: "நிச்சயதார்த்தம்",
    body: "Intimate, air-conditioned halls tailored for ring exchanges, family blessings, and seated celebratory meals.",
    recommendedHalls: ["sri-maharaja-mahal", "lotus-mini-hall"],
    image: "/images/gallery/maharaja-1.jpg",
    alt: "A couple arriving at the entrance of Sri Maharaja Mahal",
  },
  {
    slug: "family-functions",
    title: "Family & Traditional Functions",
    ta: "வளைகாப்பு · சீமந்தம் · காதணி",
    body: "Seemantham, puberty ceremonies, ear-piercing functions, and naming ceremonies in right-sized spaces.",
    recommendedHalls: ["sri-maharaja-mahal", "lotus-mini-hall"],
    image: "/images/gallery/lotus-2.webp",
    alt: "A couple being garlanded on stage at Lotus Mini Hall",
  },
  {
    slug: "birthdays",
    title: "Birthday & Anniversary Celebrations",
    ta: "பிறந்தநாள் · ஆண்டு விழா",
    body: "Festive dining-focused halls with stage setup and kitchen support for milestone birthdays and anniversaries.",
    recommendedHalls: ["golden-party-hall", "lotus-mini-hall"],
    image: "/images/halls/golden/hero-3.webp",
    alt: "Decorated celebration stage at Golden Party Hall",
  },
  {
    slug: "corporate",
    title: "Corporate & Community Events",
    ta: "நிறுவன மற்றும் சமூக நிகழ்வுகள்",
    body: "Conferences, training seminars, club inductions, and community gatherings with central Sathyamangalam access.",
    recommendedHalls: ["sri-kumaran-mahal", "sri-maharaja-mahal", "lotus-mini-hall"],
    image: "/images/halls/kumaran/hero-4.webp",
    alt: "Community induction gathering inside Sri Kumaran Mahal",
  },
];
