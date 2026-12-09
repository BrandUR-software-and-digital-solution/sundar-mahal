import Link from "next/link";
import Image from "@/components/SiteImage";

type Props = {
  image: string;
  alt: string;
  eyebrow?: string;
  title: string;
  intro?: string;
  breadcrumb?: { href: string; label: string }[];
};

export default function PageHero({
  image,
  alt,
  eyebrow,
  title,
  intro,
  breadcrumb,
}: Props) {
  return (
    <section className="relative min-h-[62vh] overflow-hidden bg-maroon-950 pt-[68px] md:min-h-[68vh] md:pt-[76px]">
      <Image
        src={image}
        alt={alt}
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-maroon-950/92 via-maroon-950/55 to-maroon-950/35" />
      <div className="absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-maroon-950/90 to-transparent" />
      <div className="shell relative flex min-h-[62vh] flex-col justify-end pb-14 pt-24 md:min-h-[68vh] md:pb-20">
        {breadcrumb && (
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-ivory-50/50"
          >
            <Link href="/" className="transition-colors hover:text-ivory-50">
              Home
            </Link>
            {breadcrumb.map((c) => (
              <span key={c.href} className="flex items-center gap-2">
                <span aria-hidden="true">/</span>
                <Link
                  href={c.href}
                  className="transition-colors hover:text-ivory-50"
                >
                  {c.label}
                </Link>
              </span>
            ))}
          </nav>
        )}
        {eyebrow && (
          <p className="text-[10.5px] font-medium uppercase tracking-[0.26em] text-gold-300">
            {eyebrow}
          </p>
        )}
        <h1 className="d1 mt-4 max-w-3xl text-ivory-50">{title}</h1>
        {intro && (
          <p className="mt-6 max-w-xl text-[16px] leading-relaxed text-ivory-50/75">
            {intro}
          </p>
        )}
      </div>
    </section>
  );
}
