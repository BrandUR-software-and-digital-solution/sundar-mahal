export type Testimonial = {
  /** Explicitly demonstration content — never a real customer. */
  demo: true;
  quote: string;
  context: string;
  venue: string;
  rating: number;
};

/**
 * DEMONSTRATION CONTENT.
 *
 * These are written placeholders so the layout can be reviewed. They are not
 * real customers, real names or real ratings, and every one is rendered with a
 * visible "Sample" tag. Replace this array with approved, consented customer
 * reviews (and remove the demo tags) before the site goes live.
 */
export const testimonials: Testimonial[] = [
  {
    demo: true,
    quote:
      "Sample review. Capacity for the size of our function, the extra guest rooms upstairs, and a dining hall that stayed separate from the stage.",
    context: "Wedding · 900 guests",
    venue: "Sri Sundar Mahal",
    rating: 5,
  },
  {
    demo: true,
    quote:
      "Sample review. The newer hall was bright and quiet, and the glass front made the evening photographs easy.",
    context: "Reception · 600 guests",
    venue: "Sri Kumaran Mahal",
    rating: 5,
  },
  {
    demo: true,
    quote:
      "Sample review. Right size for an engagement — a proper room rather than a corner of a bigger hall, and a separate dining space.",
    context: "Engagement · 250 guests",
    venue: "Sri Maharaja Mahal",
    rating: 5,
  },
  {
    demo: true,
    quote:
      "Sample review. We needed a hall for the day, not a whole mandapam. Lotus was the right cost for the right room.",
    context: "Seemantham · 90 guests",
    venue: "Lotus Mini Hall",
    rating: 4,
  },
  {
    demo: true,
    quote:
      "Sample review. The kitchen and the serving went smoothly for a lunch of a thousand, which is the part people actually remember.",
    context: "Ear-piercing lunch · 1,000 guests",
    venue: "Golden Party Hall",
    rating: 5,
  },
  {
    demo: true,
    quote:
      "Sample review. Parking on the main road was easier than we expected, and older guests did not have to walk far.",
    context: "Anniversary · 400 guests",
    venue: "Sri Sundar Mahal",
    rating: 5,
  },
];
