type Props = {
  eyebrow?: string;
  title: string;
  intro?: string;
  align?: "left" | "center";
  tone?: "dark" | "light";
  number?: string;
};

export default function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "left",
  tone = "dark",
  number,
}: Props) {
  const isCenter = align === "center";
  return (
    <div className={isCenter ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      {(eyebrow || number) && (
        <p className="reveal flex items-center gap-3 text-[10.5px] font-medium uppercase tracking-[0.24em] text-gold-600">
          {number && <span className="section-num">{number}</span>}
          {number && <span className="h-px w-6 bg-gold-400/60" />}
          {eyebrow}
        </p>
      )}
      <h2
        className={[
          "reveal d2 mt-4",
          tone === "light" ? "text-ivory-50" : "text-charcoal-900",
        ].join(" ")}
      >
        {title}
      </h2>
      {intro && (
        <p
          className={[
            "reveal lede mt-5",
            tone === "light" ? "!text-ivory-50/70" : "",
          ].join(" ")}
        >
          {intro}
        </p>
      )}
    </div>
  );
}
