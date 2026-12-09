import { faqs } from "@/lib/faqs";

export default function FaqList({ limit }: { limit?: number }) {
  const items = limit ? faqs.slice(0, limit) : faqs;
  return (
    <div className="divide-y divide-beige-200 border-y border-beige-200">
      {items.map((f) => (
        <details key={f.q} className="group">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 [&::-webkit-details-marker]:hidden">
            <span className="font-display text-[19px] leading-snug text-charcoal-900 md:text-[21px]">
              {f.q}
            </span>
            <span
              aria-hidden="true"
              className="relative mt-1.5 h-3 w-3 shrink-0"
            >
              <span className="absolute left-0 top-1/2 h-px w-3 -translate-y-1/2 bg-maroon-800" />
              <span className="absolute left-1/2 top-0 h-3 w-px -translate-x-1/2 bg-maroon-800 transition-opacity duration-300 group-open:opacity-0" />
            </span>
          </summary>
          <div className="max-w-2xl pb-6 pr-8 text-[14.5px] leading-relaxed text-charcoal-600">
            <p>{f.a}</p>
          </div>
        </details>
      ))}
    </div>
  );
}
