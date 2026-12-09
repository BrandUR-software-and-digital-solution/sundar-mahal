/**
 * Venue data — single source of truth for every page.
 *
 * IMPORTANT: capacities and facilities below are transcribed from the
 * business's own published material. Several figures conflict across the
 * old site (Lotus is listed as 125, 135 and 200 in different places).
 * Each field that still needs management confirmation is marked
 * `needsConfirmation` so it can be corrected in one place, here.
 */

export type Venue = {
  slug: string;
  name: string;
  nameTa: string;
  shortName: string;
  kind: string;
  capacity: string;
  capacityMin: number;
  capacityMax: number;
  seating: string;
  dining: string;
  rooms: string;
  ac: boolean;
  parking: string;
  kitchen: string;
  intro: string;
  introTa: string;
  highlights: string[];
  bestFor: string[];
  hero: { src: string; alt: string };
  gallery: { src: string; alt: string }[];
  needsConfirmation?: string[];
};

export const venues: Venue[] = [
  {
    slug: "sri-sundar-mahal",
    name: "Sri Sundar Mahal",
    nameTa: "ஸ்ரீ சுந்தர் மஹால்",
    shortName: "Sundar",
    kind: "The flagship hall",
    capacity: "500 – 5,000 guests",
    capacityMin: 500,
    capacityMax: 5000,
    seating: "500 – 5,000 guests",
    dining: "400 seated in the dining hall, plus a large buffet hall",
    rooms: "A/C guest rooms",
    ac: true,
    parking: "Two-wheeler and car parking on site",
    kitchen: "Modern kitchen",
    intro:
      "The hall the family built first, and the one most weddings in Sathyamangalam still gather in. Sri Sundar Mahal sits on the main road in the centre of town, with a broad columned façade, a high-ceilinged air-conditioned hall, and enough room to seat a village — or a very large family — under one roof.",
    introTa:
      "சத்தியமங்கலம் நகரின் மையப்பகுதியில், பிரதான சாலையில் அமைந்துள்ள எங்கள் முதன்மை திருமண மண்டபம். 500 முதல் 5,000 பேர் வரை விழாக்களை நடத்தக்கூடிய பரந்த அரங்கம்.",
    highlights: [
      "Seats up to 5,000 guests in a single air-conditioned hall",
      "Separate dining hall for 400, plus a large buffet hall",
      "A/C guest rooms for the family and the wedding party",
      "Main-road location, with the market street and bus stand a short walk away",
    ],
    bestFor: [
      "Weddings",
      "Receptions",
      "Large family gatherings",
      "Community functions",
    ],
    hero: {
      src: "/images/halls/sundar/hero-1.webp",
      alt: "The columned façade of Sri Sundar Mahal at dusk, with its illuminated entrance and landscaped forecourt",
    },
    gallery: [
      {
        src: "/images/halls/sundar/hero-2.webp",
        alt: "The main hall of Sri Sundar Mahal set for a reception, with chandeliers and rows of gold chairs",
      },
      {
        src: "/images/gallery/sundar-5.webp",
        alt: "Sri Sundar Mahal's air-conditioned banquet hall with white ceiling panels and gold seating",
      },
      {
        src: "/images/gallery/sundar-18.webp",
        alt: "A flower-decorated wedding stage inside Sri Sundar Mahal",
      },
      {
        src: "/images/gallery/sundar-11.webp",
        alt: "Long dining tables laid out for a wedding feast at Sri Sundar Mahal",
      },
      {
        src: "/images/gallery/sundar-4.webp",
        alt: "An air-conditioned guest room at Sri Sundar Mahal",
      },
      {
        src: "/images/gallery/sundar-42.webp",
        alt: "Sri Sundar Mahal lit up at night, seen from the road",
      },
    ],
    needsConfirmation: [
      "dining seated count",
      "guest room count",
      "parking capacity",
    ],
  },
  {
    slug: "sri-kumaran-mahal",
    name: "Sri Kumaran Mahal",
    nameTa: "ஸ்ரீ குமரன் மஹால்",
    shortName: "Kumaran",
    kind: "The newer hall",
    capacity: "300 – 1,500 guests",
    capacityMin: 300,
    capacityMax: 1500,
    seating: "300 – 1,500 guests",
    dining: "Dining hall seating 200, with a modern kitchen",
    rooms: "A/C guest rooms",
    ac: true,
    parking: "Two-wheeler and car parking on site",
    kitchen: "Modern kitchen",
    intro:
      "A newer building with a glass front that catches the evening light. Inside, Sri Kumaran Mahal is a tall, quiet hall — pale walls, a coffered ceiling, chandeliers — that suits a wedding where the decor is meant to speak and the room is meant to stay out of its way.",
    introTa:
      "நவீன கண்ணாடி முகப்புடன் கூடிய புதிய மண்டபம். உயரமான உட்புறம், அழகான விளக்குகள் மற்றும் 1,500 பேர் வரை அமரக்கூடிய வசதி.",
    highlights: [
      "Up to 1,500 guests in an air-conditioned hall",
      "A separate dining hall seating 200",
      "Modern kitchen on site",
      "A/C guest rooms for the family",
    ],
    bestFor: ["Weddings", "Receptions", "Engagements", "Corporate events"],
    hero: {
      src: "/images/halls/kumaran/hero-1.webp",
      alt: "The glass and terracotta façade of Sri Kumaran Mahal against a clear blue sky",
    },
    gallery: [
      {
        src: "/images/halls/kumaran/hero-2.webp",
        alt: "The high-ceilinged main hall of Sri Kumaran Mahal with chandeliers and gold chairs",
      },
      {
        src: "/images/gallery/kumaran-7.webp",
        alt: "Sri Kumaran Mahal's hall arranged with rows of gold chairs beneath pendant lighting",
      },
      {
        src: "/images/gallery/kumaran-8.webp",
        alt: "A decorated stage at the far end of Sri Kumaran Mahal's hall",
      },
      {
        src: "/images/gallery/kumaran-9.webp",
        alt: "Round dining tables set for a reception at Sri Kumaran Mahal",
      },
      {
        src: "/images/gallery/kumaran-3.webp",
        alt: "Seating laid out in the air-conditioned hall of Sri Kumaran Mahal",
      },
      {
        src: "/images/halls/kumaran/hero-3.webp",
        alt: "Rows of guest seating inside Sri Kumaran Mahal looking towards the glass foyer",
      },
      {
        src: "/images/halls/kumaran/hero-4.webp",
        alt: "A community induction gathering on stage inside Sri Kumaran Mahal",
      },
    ],
    needsConfirmation: ["dining seated count", "guest room count"],
  },
  {
    slug: "sri-maharaja-mahal",
    name: "Sri Maharaja Mahal",
    nameTa: "ஸ்ரீ மகாராஜா மஹால்",
    shortName: "Maharaja",
    kind: "The mid-size hall",
    capacity: "100 – 1,000 guests",
    capacityMin: 100,
    capacityMax: 1000,
    seating: "100 – 1,000 guests",
    dining: "Air-conditioned dining hall for up to 200",
    rooms: "A/C guest rooms",
    ac: true,
    parking: "Two-wheeler and car parking on site",
    kitchen: "Modern kitchen",
    intro:
      "The middle of the range, and the most flexible. Sri Maharaja Mahal takes a function that is too large for a mini hall and too small for the flagship — engagements, puberty ceremonies, ear-piercing functions, corporate meetings — and gives it a properly finished air-conditioned room rather than a corner of a bigger one.",
    introTa:
      "100 முதல் 1,000 பேர் வரையிலான நிகழ்ச்சிகளுக்கான நடுத்தர அளவிலான ஏசி மண்டபம். நிச்சயதார்த்தம், வளைகாப்பு, காதணி விழா மற்றும் நிறுவன கூட்டங்களுக்கு ஏற்றது.",
    highlights: [
      "100 to 1,000 guests, air-conditioned throughout",
      "A/C dining hall for up to 200",
      "Guest rooms on site",
      "On the main road, in the centre of town",
    ],
    bestFor: [
      "Engagements",
      "Puberty ceremonies",
      "Ear-piercing functions",
      "Corporate meetings",
      "Training seminars",
    ],
    hero: {
      src: "/images/gallery/maharaja-overview.jpg",
      alt: "An elevated view of Sri Maharaja Mahal and its forecourt in Sathyamangalam",
    },
    gallery: [
      {
        src: "/images/gallery/maharaja-1.jpg",
        alt: "A couple arriving at the entrance of Sri Maharaja Mahal for their function",
      },
      {
        src: "/images/gallery/maharaja-dining.jpg",
        alt: "The air-conditioned dining hall at Sri Maharaja Mahal laid with banana leaves",
      },
      {
        src: "/images/halls/maharaja/hero-2.jpg",
        alt: "Lighting the traditional brass kuthuvilakku lamp during a ceremony at Sri Maharaja Mahal",
      },
      {
        src: "/images/halls/maharaja/hero-3.jpg",
        alt: "Traditional banana-leaf entrance arch and ceremonial drummers welcoming guests at Sri Maharaja Mahal",
      },
      {
        src: "/images/halls/maharaja/hero-1.jpg",
        alt: "Inaugural ribbon-cutting welcome at Sri Maharaja Mahal",
      },
    ],
    needsConfirmation: [
      "dining seated count",
      "guest room count",
    ],
  },
  {
    slug: "lotus-mini-hall",
    name: "Lotus Mini Hall",
    nameTa: "லோட்டஸ் மினி ஹால்",
    shortName: "Lotus",
    kind: "The mini hall",
    capacity: "25 – 200 guests",
    capacityMin: 25,
    capacityMax: 200,
    seating: "25 – 200 guests",
    dining: "Dining hall on site",
    rooms: "A/C guest rooms",
    ac: true,
    parking: "Two-wheeler and car parking on site",
    kitchen: "Kitchen on site",
    intro:
      "Not every function needs a thousand seats. Lotus Mini Hall is for the ones that need a proper room, proper chairs and a proper dining table for twenty-five — a naming ceremony, a seemantham, a small reception — hired by the day or by the hour.",
    introTa:
      "25 முதல் 200 பேர் வரையிலான சிறிய விழாக்களுக்கான மினி ஹால். நாள் வாடகை அல்லது மணி நேர வாடகையில் கிடைக்கும்.",
    highlights: [
      "25 to 200 guests — no wasted space, no wasted cost",
      "Available by the day or by the hour",
      "Air-conditioned hall and rooms",
      "In the centre of town",
    ],
    bestFor: [
      "Naming ceremonies",
      "Seemantham",
      "Small receptions",
      "Business meetings",
      "Training sessions",
    ],
    hero: {
      src: "/images/gallery/lotus-5.webp",
      alt: "Round tables and chandeliers inside the air-conditioned Lotus Mini Hall",
    },
    gallery: [
      {
        src: "/images/gallery/lotus-9.webp",
        alt: "The hall at Lotus Mini Hall set with chairs beneath a panelled ceiling",
      },
      {
        src: "/images/halls/lotus/hero-6.webp",
        alt: "A long dining table laid for a function at Lotus Mini Hall",
      },
      {
        src: "/images/gallery/lotus-2.webp",
        alt: "A couple being garlanded on stage at Lotus Mini Hall",
      },
      {
        src: "/images/gallery/lotus-7.webp",
        alt: "Rows of round tables prepared for guests at Lotus Mini Hall",
      },
    ],
    needsConfirmation: [
      "stated capacity (125 / 135 / 200 conflict)",
      "hourly rate structure",
    ],
  },
  {
    slug: "golden-party-hall",
    name: "Golden Party Hall",
    nameTa: "கோல்டன் பார்ட்டி ஹால்",
    shortName: "Golden",
    kind: "The party hall",
    capacity: "200 – 1,500 guests",
    capacityMin: 200,
    capacityMax: 1500,
    seating: "200 – 1,500 guests",
    dining: "Vegetarian and non-vegetarian feasts",
    rooms: "—",
    ac: true,
    parking: "Two-wheeler and car parking on site",
    kitchen: "Modern kitchen",
    intro:
      "Built for the feasts rather than the ceremony. Golden Party Hall is where the birthdays, the ear-piercing lunches and the anniversary dinners happen — a stage at one end, a modern kitchen behind, and a hall that takes a thousand people to a meal without anyone feeling hurried.",
    introTa:
      "பிறந்தநாள், காதணி விழா, ஆண்டு விழா மற்றும் விருந்துகளுக்கான பார்ட்டி ஹால். 200 முதல் 1,500 பேர் வரை.",
    highlights: [
      "200 to 1,500 guests for a feast",
      "Vegetarian and non-vegetarian menus",
      "Stage and modern kitchen on site",
      "In the centre of town, with parking",
    ],
    bestFor: [
      "Birthdays",
      "Ear-piercing lunches",
      "Anniversary dinners",
      "Feasts",
    ],
    hero: {
      src: "/images/halls/golden/hero-1.webp",
      alt: "Golden Party Hall set for a celebration with floral stage, LED display wall and coffered ceiling",
    },
    gallery: [
      {
        src: "/images/halls/golden/hero-4.webp",
        alt: "Rows of red chairs and a red carpet inside Golden Party Hall",
      },
      {
        src: "/images/halls/golden/hero-3.webp",
        alt: "A decorated stage with draped fabric and seating at Golden Party Hall",
      },
      {
        src: "/images/halls/golden/hero-2.webp",
        alt: "Guests gathered for a ceremonial welcome at Golden Party Hall",
      },
    ],
    needsConfirmation: [
      "dining seated count",
      "confirm current booking availability and rate schedule with management",
    ],
  },
];

export function getVenue(slug: string) {
  return venues.find((v) => v.slug === slug);
}

export const eventTypes = [
  { name: "Wedding / Muhurtham", ta: "திருமணம்" },
  { name: "Reception", ta: "வரவேற்பு" },
  { name: "Engagement", ta: "நிச்சயதார்த்தம்" },
  { name: "Puberty function", ta: "வளைகாப்பு" },
  { name: "Baby shower / Seemantham", ta: "சீமந்தம்" },
  { name: "Ear-piercing ceremony", ta: "காதணி விழா" },
  { name: "Naming ceremony", ta: "பெயர் சூட்டும் விழா" },
  { name: "Birthday", ta: "பிறந்தநாள்" },
  { name: "Anniversary", ta: "ஆண்டு விழா" },
  { name: "Corporate meeting", ta: "நிறுவன கூட்டம்" },
  { name: "Seminar / training", ta: "பயிற்சி முகாம்" },
  { name: "Family get-together", ta: "குடும்ப நிகழ்வு" },
];

export const facilities = [
  {
    name: "Air conditioning",
    note: "The halls, dining rooms and guest rooms are air-conditioned.",
  },
  {
    name: "Parking",
    note: "On-site parking for cars and two-wheelers, with attendants during functions.",
  },
  {
    name: "Guest rooms",
    note: "A/C rooms for the family and the wedding party, on site.",
  },
  {
    name: "Dining hall",
    note: "A separate dining room, so the main hall stays clear during meals.",
  },
  {
    name: "Modern kitchen",
    note: "A working kitchen on the premises for the catering team.",
  },
  {
    name: "Power backup",
    note: "Generator backup so the function does not stop.",
  },
  {
    name: "CCTV surveillance",
    note: "Cameras across the premises for the duration of the event.",
  },
  {
    name: "Fire safety",
    note: "Fire extinguishers and marked exits.",
  },
  {
    name: "Security",
    note: "Security staff on duty during functions.",
  },
  {
    name: "Housekeeping",
    note: "Cleaning before, during and after the event.",
  },
  {
    name: "LED display",
    note: "Screen for the stage, for slides and live video.",
  },
  {
    name: "Wi-Fi",
    note: "Available on the premises.",
  },
  {
    name: "Stage decoration",
    note: "Arranged on request with your decorator or ours.",
  },
];
