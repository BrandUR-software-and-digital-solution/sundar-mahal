export type VenueVideo = {
  slug: string;
  name: string;
  description: string;
  poster: string;
  posterAlt: string;
  src: string | null;
  available: boolean;
  note?: string;
};

/**
 * One film per hall, taken from the business's own published footage and
 * re-encoded for the web (each clip is trimmed to ~40s at 1280x720, well
 * under 5 MB). Golden Party Hall has no published footage — the old site's
 * link 404s — so it is shown as an honest "film coming soon" state rather
 * than substituted with another hall's video.
 */
export const venueVideos: VenueVideo[] = [
  {
    slug: "sri-sundar-mahal",
    name: "Sri Sundar Mahal",
    description:
      "The flagship hall, filmed from the forecourt through to the dining room.",
    poster: "/images/videos/sri-sundar-mahal.jpg",
    posterAlt: "A still from the Sri Sundar Mahal venue film",
    src: "/videos/sri-sundar-mahal.mp4",
    available: true,
  },
  {
    slug: "sri-kumaran-mahal",
    name: "Sri Kumaran Mahal",
    description:
      "The glass-fronted hall and its high-ceilinged interior, on a function day.",
    poster: "/images/videos/sri-kumaran-mahal.jpg",
    posterAlt: "A still from the Sri Kumaran Mahal venue film",
    src: "/videos/sri-kumaran-mahal.mp4",
    available: true,
  },
  {
    slug: "sri-maharaja-mahal",
    name: "Sri Maharaja Mahal",
    description:
      "The mid-size hall, its stage and the air-conditioned dining room.",
    poster: "/images/videos/sri-maharaja-mahal.jpg",
    posterAlt: "A still from the Sri Maharaja Mahal venue film",
    src: "/videos/sri-maharaja-mahal.mp4",
    available: true,
  },
  {
    slug: "lotus-mini-hall",
    name: "Lotus Mini Hall",
    description:
      "The mini hall set for a small function, dining table laid and lights warm.",
    poster: "/images/videos/lotus-mini-hall.jpg",
    posterAlt: "A still from the Lotus Mini Hall venue film",
    src: "/videos/lotus-mini-hall.mp4",
    available: true,
  },
  {
    slug: "golden-party-hall",
    name: "Golden Party Hall",
    description:
      "The party hall and its kitchen — built for the feast rather than the ceremony.",
    poster: "/images/halls/golden/hero-1.webp",
    posterAlt: "Golden Party Hall set for a celebration with floral stage and LED display",
    src: null,
    available: false,
    note: "No published footage exists for this hall yet.",
  },
];

export function getVenueVideo(slug: string) {
  return venueVideos.find((v) => v.slug === slug);
}
