import Link from "next/link";
import { site, waLink } from "@/lib/site";

export default function CtaBand({
  title = "Come and see the halls",
  body = "Walk the rooms, stand on the stage, look at the dining hall. The clearest way to choose is to visit — and we are on the main road, in the centre of town.",
}: {
  title?: string;
  body?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-maroon-900">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, #D4B77E 1px, transparent 0)",
          backgroundSize: "22px 22px",
        }}
      />
      <div className="shell relative py-16 md:py-24">
        <div className="grid items-end gap-10 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <p className="text-[10.5px] font-medium uppercase tracking-[0.26em] text-gold-300">
              Next step
            </p>
            <h2 className="d2 mt-4 max-w-xl text-ivory-50">{title}</h2>
            <p className="mt-5 max-w-lg text-[15.5px] leading-relaxed text-ivory-50/70">
              {body}
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col lg:items-stretch">
            <Link href="/enquire" className="btn btn-gold">
              Make an enquiry
            </Link>
            <a
              href={waLink(
                `Hello Sri Sundar Mahal, I would like to ask about booking a hall.`,
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost-light"
            >
              WhatsApp us
            </a>
            <a
              href={`tel:${site.phones[0].tel}`}
              className="btn btn-ghost-light"
            >
              {site.phones[0].number}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
