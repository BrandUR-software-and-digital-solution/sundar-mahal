export type GalleryCategory =
  | "Sri Sundar Mahal"
  | "Sri Kumaran Mahal"
  | "Sri Maharaja Mahal"
  | "Lotus Mini Hall"
  | "Golden Party Hall"
  | "Wedding Decorations"
  | "Real Wedding Celebrations";

export const galleryCategories: GalleryCategory[] = [
  "Sri Sundar Mahal",
  "Sri Kumaran Mahal",
  "Sri Maharaja Mahal",
  "Lotus Mini Hall",
  "Golden Party Hall",
  "Wedding Decorations",
  "Real Wedding Celebrations",
];

export type GalleryItem = {
  src: string;
  alt: string;
  venue:
    | "Sri Sundar Mahal"
    | "Sri Kumaran Mahal"
    | "Sri Maharaja Mahal"
    | "Lotus Mini Hall"
    | "Golden Party Hall";
  tag: "Architecture & Interiors" | "Wedding Decorations" | "Real Wedding Celebrations" | "Dining";
  wide?: boolean;
};

export const galleryItems: GalleryItem[] = [
  {
    src: "/images/halls/sundar/hero-1.webp",
    alt: "The columned façade of Sri Sundar Mahal at dusk, with the car porch lit and palms in front",
    venue: "Sri Sundar Mahal",
    tag: "Architecture & Interiors",
    wide: true,
  },
  {
    src: "/images/gallery/sundar-18.webp",
    alt: "A wedding stage decorated with orange and white flowers at Sri Sundar Mahal",
    venue: "Sri Sundar Mahal",
    tag: "Wedding Decorations",
  },
  {
    src: "/images/halls/sundar/hero-2.webp",
    alt: "The main hall of Sri Sundar Mahal set for a reception, chandeliers lit above rows of gold chairs",
    venue: "Sri Sundar Mahal",
    tag: "Architecture & Interiors",
  },
  {
    src: "/images/gallery/sundar-14.webp",
    alt: "Guests seated in the hall at Sri Sundar Mahal during a wedding function",
    venue: "Sri Sundar Mahal",
    tag: "Real Wedding Celebrations",
  },
  {
    src: "/images/halls/kumaran/hero-1.webp",
    alt: "The glass and terracotta façade of Sri Kumaran Mahal under a clear sky",
    venue: "Sri Kumaran Mahal",
    tag: "Architecture & Interiors",
  },
  {
    src: "/images/halls/kumaran/hero-2.webp",
    alt: "The high-ceilinged hall at Sri Kumaran Mahal with chandeliers and gold chairs",
    venue: "Sri Kumaran Mahal",
    tag: "Architecture & Interiors",
  },
  {
    src: "/images/gallery/kumaran-8.webp",
    alt: "A decorated floral stage at the end of the hall at Sri Kumaran Mahal",
    venue: "Sri Kumaran Mahal",
    tag: "Wedding Decorations",
  },
  {
    src: "/images/gallery/kumaran-9.webp",
    alt: "Round tables set for a reception dinner at Sri Kumaran Mahal",
    venue: "Sri Kumaran Mahal",
    tag: "Real Wedding Celebrations",
  },
  {
    src: "/images/gallery/maharaja-overview.jpg",
    alt: "An elevated view of Sri Maharaja Mahal and its forecourt in Sathyamangalam",
    venue: "Sri Maharaja Mahal",
    tag: "Architecture & Interiors",
    wide: true,
  },
  {
    src: "/images/gallery/maharaja-1.jpg",
    alt: "A couple arriving at the entrance of Sri Maharaja Mahal for their celebration",
    venue: "Sri Maharaja Mahal",
    tag: "Real Wedding Celebrations",
  },
  {
    src: "/images/halls/maharaja/hero-2.jpg",
    alt: "Lighting the ceremonial brass kuthuvilakku lamp inside Sri Maharaja Mahal",
    venue: "Sri Maharaja Mahal",
    tag: "Real Wedding Celebrations",
  },
  {
    src: "/images/halls/maharaja/hero-3.jpg",
    alt: "Traditional banana-leaf entrance arch and ceremonial drummers welcoming guests at Sri Maharaja Mahal",
    venue: "Sri Maharaja Mahal",
    tag: "Wedding Decorations",
  },
  {
    src: "/images/gallery/maharaja-dining.jpg",
    alt: "The air-conditioned dining hall at Sri Maharaja Mahal laid with banana leaves",
    venue: "Sri Maharaja Mahal",
    tag: "Dining",
  },
  {
    src: "/images/gallery/lotus-5.webp",
    alt: "Round tables and chandeliers inside Lotus Mini Hall",
    venue: "Lotus Mini Hall",
    tag: "Architecture & Interiors",
  },
  {
    src: "/images/gallery/lotus-2.webp",
    alt: "A couple being garlanded on stage at Lotus Mini Hall",
    venue: "Lotus Mini Hall",
    tag: "Real Wedding Celebrations",
  },
  {
    src: "/images/gallery/lotus-9.webp",
    alt: "Chairs arranged beneath a panelled ceiling at Lotus Mini Hall",
    venue: "Lotus Mini Hall",
    tag: "Architecture & Interiors",
  },
  {
    src: "/images/halls/lotus/hero-6.webp",
    alt: "A long dining table laid for a function at Lotus Mini Hall",
    venue: "Lotus Mini Hall",
    tag: "Dining",
  },
  {
    src: "/images/halls/golden/hero-1.webp",
    alt: "Golden Party Hall during a celebration with floral stage, LED display wall and coffered ceiling",
    venue: "Golden Party Hall",
    tag: "Real Wedding Celebrations",
    wide: true,
  },
  {
    src: "/images/halls/golden/hero-3.webp",
    alt: "A decorated stage with draped fabric and seating at Golden Party Hall",
    venue: "Golden Party Hall",
    tag: "Wedding Decorations",
  },
  {
    src: "/images/halls/golden/hero-4.webp",
    alt: "Rows of red chairs and a red carpet inside Golden Party Hall",
    venue: "Golden Party Hall",
    tag: "Architecture & Interiors",
  },
  {
    src: "/images/gallery/sundar-38.webp",
    alt: "A floral entrance arch installed for a function at Sri Sundar Mahal",
    venue: "Sri Sundar Mahal",
    tag: "Wedding Decorations",
  },
  {
    src: "/images/gallery/sundar-11.webp",
    alt: "Long dining tables laid for a wedding feast at Sri Sundar Mahal",
    venue: "Sri Sundar Mahal",
    tag: "Dining",
  },
  {
    src: "/images/gallery/sundar-22.webp",
    alt: "A classical dance performance on stage at Sri Sundar Mahal",
    venue: "Sri Sundar Mahal",
    tag: "Real Wedding Celebrations",
  },
  {
    src: "/images/gallery/sundar-4.webp",
    alt: "An air-conditioned guest room at Sri Sundar Mahal with a double bed",
    venue: "Sri Sundar Mahal",
    tag: "Architecture & Interiors",
  },
  {
    src: "/images/gallery/sundar-42.webp",
    alt: "Sri Sundar Mahal lit up at night, seen from Thippusultan Road",
    venue: "Sri Sundar Mahal",
    tag: "Architecture & Interiors",
  },
  {
    src: "/images/gallery/kumaran-7.webp",
    alt: "Rows of gold chairs arranged beneath pendant lights at Sri Kumaran Mahal",
    venue: "Sri Kumaran Mahal",
    tag: "Architecture & Interiors",
  },
  {
    src: "/images/gallery/sundar-54.webp",
    alt: "Banquet tables dressed in white for a reception dinner",
    venue: "Sri Sundar Mahal",
    tag: "Dining",
  },
  {
    src: "/images/gallery/sundar-9.webp",
    alt: "Family members gathered on stage in traditional sarees at Sri Sundar Mahal",
    venue: "Sri Sundar Mahal",
    tag: "Real Wedding Celebrations",
  },
];

export function matchesGalleryCategory(
  item: GalleryItem,
  category: "All" | GalleryCategory,
): boolean {
  if (category === "All") return true;
  if (
    category === "Wedding Decorations" ||
    category === "Real Wedding Celebrations"
  ) {
    return item.tag === category;
  }
  return item.venue === category;
}
