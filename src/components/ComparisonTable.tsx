import Link from "next/link";
import Image from "@/components/SiteImage";
import { venues } from "@/lib/venues";

type Row = {
  label: string;
  render: (v: (typeof venues)[number]) => string;
};

const rows: Row[] = [
  { label: "Seated capacity", render: (v) => v.seating },
  { label: "Dining", render: (v) => v.dining },
  { label: "Air conditioning", render: (v) => (v.ac ? "Yes" : "—") },
  { label: "Guest rooms", render: (v) => v.rooms },
  { label: "Parking", render: (v) => "Cars & two-wheelers" },
  { label: "Kitchen", render: (v) => v.kitchen },
  { label: "Best for", render: (v) => v.bestFor.slice(0, 3).join(", ") },
  { label: "Price", render: () => "On request" },
];

export default function ComparisonTable() {
  return (
    <div>
      {/* Desktop / tablet table */}
      <div className="hidden lg:block">
        <table className="w-full border-collapse text-left">
          <caption className="sr-only">
            Comparison of the five halls at Sri Sundar Mahal
          </caption>
          <thead>
            <tr>
              <th scope="col" className="w-[168px] pb-6 align-bottom">
                <span className="eyebrow">Compare</span>
              </th>
              {venues.map((v) => (
                <th key={v.slug} scope="col" className="pb-6 pl-5 align-bottom">
                  <Link href={`/halls/${v.slug}`} className="group block">
                    <span className="frame frame-zoom block aspect-[4/3]">
                      <Image
                        src={v.hero.src}
                        alt={v.hero.alt}
                        fill
                        sizes="(max-width: 1400px) 18vw, 230px"
                        className="object-cover"
                      />
                    </span>
                    <span className="mt-4 block font-display text-[19px] leading-tight text-charcoal-900 transition-colors group-hover:text-maroon-800">
                      {v.name}
                    </span>
                    <span className="mt-1 block text-[10px] uppercase tracking-[0.16em] text-gold-600">
                      {v.capacityMin}–{v.capacityMax.toLocaleString("en-IN")}
                    </span>
                  </Link>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <tr
                key={row.label}
                className={i % 2 === 0 ? "bg-white" : "bg-beige-100/60"}
              >
                <th
                  scope="row"
                  className="border-y border-beige-200 px-4 py-4 text-[13px] font-normal text-charcoal-600"
                >
                  {row.label}
                </th>
                {venues.map((v) => (
                  <td
                    key={v.slug}
                    className="border-y border-beige-200 px-5 py-4 text-[13.5px] leading-snug text-charcoal-900"
                  >
                    {row.render(v)}
                  </td>
                ))}
              </tr>
            ))}
            <tr>
              <td />
              {venues.map((v) => (
                <td key={v.slug} className="pt-6 pl-5">
                  <Link
                    href={`/halls/${v.slug}`}
                    className="link-quiet !text-[11px]"
                  >
                    View hall
                  </Link>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>

      {/* Mobile / small tablet cards */}
      <div className="grid gap-6 sm:grid-cols-2 lg:hidden">
        {venues.map((v) => (
          <article key={v.slug} className="card overflow-hidden">
            <Link href={`/halls/${v.slug}`} className="block">
              <span className="frame block aspect-[16/10]">
                <Image
                  src={v.hero.src}
                  alt={v.hero.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, 50vw"
                  className="object-cover"
                />
              </span>
            </Link>
            <div className="p-5">
              <h3 className="font-display text-[22px] leading-tight text-charcoal-900">
                {v.name}
              </h3>
              <p className="mt-1 text-[11px] uppercase tracking-[0.16em] text-gold-600">
                {v.capacity}
              </p>
              <dl className="mt-4">
                {rows.slice(0, 5).map((row) => (
                  <div key={row.label} className="spec-row">
                    <dt>{row.label}</dt>
                    <dd className="max-w-[58%]">{row.render(v)}</dd>
                  </div>
                ))}
              </dl>
              <Link
                href={`/halls/${v.slug}`}
                className="link-quiet mt-5 !text-[11px]"
              >
                View hall
              </Link>
            </div>
          </article>
        ))}
      </div>
      <p className="mt-8 max-w-2xl text-[12.5px] leading-relaxed text-charcoal-400">
        Capacities are the ranges the halls are booked for, not a fixed number.
        Final seating depends on the stage layout and whether the meal is served
        seated or as a buffet — tell us the function and we will advise the right
        hall.
      </p>
    </div>
  );
}
