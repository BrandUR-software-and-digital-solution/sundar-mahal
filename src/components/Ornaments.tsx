/**
 * Cultural ornament primitives.
 * All decorative elements are aria-hidden and low-contrast so they read as
 * texture, never as content. Nothing here is a photograph or a claim.
 */

/** Five-petal lotus & arch emblem inspired by Sri Sundar Mahal's five halls. */
export function BrandLogo({
  className = "h-9 w-9",
  light = false,
}: {
  className?: string;
  light?: boolean;
}) {
  const petal = light ? "#D7B97E" : "#B38A45";
  const core = light ? "#FFFDF8" : "#581D29";
  const ring = light ? "rgba(255,253,248,0.28)" : "rgba(88,29,41,0.2)";
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 44 44"
      fill="none"
      className={className}
    >
      <circle cx="22" cy="22" r="20.5" stroke={ring} strokeWidth="0.9" />
      <path
        d="M22 7.5C24.8 13.5 24.8 19.5 22 25.5C19.2 19.5 19.2 13.5 22 7.5Z"
        fill={petal}
      />
      <path
        d="M22 25.5C16.2 20.5 12.6 14.5 13.4 10C17.8 13 20.6 18.8 22 25.5Z"
        fill={petal}
        fillOpacity="0.86"
      />
      <path
        d="M22 25.5C27.8 20.5 31.4 14.5 30.6 10C26.2 13 23.4 18.8 22 25.5Z"
        fill={petal}
        fillOpacity="0.86"
      />
      <path
        d="M22 28C13.8 26.5 8.5 22 7.8 17.5C13 19 18.2 22.8 22 28Z"
        fill={core}
        fillOpacity="0.88"
      />
      <path
        d="M22 28C30.2 26.5 35.5 22 36.2 17.5C31 19 25.8 22.8 22 28Z"
        fill={core}
        fillOpacity="0.88"
      />
      <path
        d="M11.5 32.5H32.5"
        stroke={petal}
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <circle cx="22" cy="32.5" r="1.5" fill={core} />
    </svg>
  );
}

export function KolamPattern({
  className = "",
  opacity = 0.05,
}: {
  className?: string;
  opacity?: number;
}) {
  return (
    <svg
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
      style={{ opacity }}
    >
      <defs>
        <pattern
          id="kolam-dots"
          width="28"
          height="28"
          patternUnits="userSpaceOnUse"
        >
          <circle cx="3" cy="3" r="1" fill="currentColor" />
          <circle cx="25" cy="3" r="1" fill="currentColor" />
          <circle cx="14" cy="14" r="1" fill="currentColor" />
          <circle cx="3" cy="25" r="1" fill="currentColor" />
          <circle cx="25" cy="25" r="1" fill="currentColor" />
          <path
            d="M3 3c8 0 8 11 11 11s3-11 11-11M3 25c8 0 8-11 11-11s3 11 11 11"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.4"
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#kolam-dots)" />
    </svg>
  );
}

/** A fine ornamental rule with a central floral lozenge. */
export function OrnamentDivider({
  className = "",
  tone = "gold",
}: {
  className?: string;
  tone?: "gold" | "light";
}) {
  const stroke = tone === "light" ? "#D4B77E" : "#B08A4A";
  return (
    <div
      aria-hidden="true"
      className={`flex items-center justify-center gap-4 ${className}`}
    >
      <span
        className="h-px w-16 md:w-28"
        style={{ background: `linear-gradient(to right, transparent, ${stroke})` }}
      />
      <svg width="46" height="14" viewBox="0 0 46 14" fill="none">
        <path
          d="M23 1c2.6 3.2 5 4.2 6.6 5.9-1.6 1.7-4 2.7-6.6 5.9-2.6-3.2-5-4.2-6.6-5.9C18 5.2 20.4 4.2 23 1Z"
          stroke={stroke}
          strokeWidth="0.8"
        />
        <circle cx="23" cy="6.9" r="1.2" fill={stroke} />
        <path d="M4 6.9h8M34 6.9h8" stroke={stroke} strokeWidth="0.8" />
        <circle cx="4" cy="6.9" r="0.9" fill={stroke} />
        <circle cx="42" cy="6.9" r="0.9" fill={stroke} />
      </svg>
      <span
        className="h-px w-16 md:w-28"
        style={{ background: `linear-gradient(to left, transparent, ${stroke})` }}
      />
    </div>
  );
}

/** Corner flourish for framing a section or a card. */
export function CornerFlourish({
  position = "tl",
  className = "",
  tone = "#B08A4A",
}: {
  position?: "tl" | "tr" | "bl" | "br";
  className?: string;
  tone?: string;
}) {
  const rotate = {
    tl: "rotate-0",
    tr: "rotate-90",
    br: "rotate-180",
    bl: "-rotate-90",
  }[position];
  const place = {
    tl: "left-3 top-3",
    tr: "right-3 top-3",
    br: "right-3 bottom-3",
    bl: "left-3 bottom-3",
  }[position];
  return (
    <svg
      aria-hidden="true"
      width="34"
      height="34"
      viewBox="0 0 34 34"
      fill="none"
      className={`pointer-events-none absolute ${place} ${rotate} ${className}`}
    >
      <path
        d="M1 33V9a8 8 0 0 1 8-8h24"
        stroke={tone}
        strokeWidth="0.9"
        opacity="0.7"
      />
      <path
        d="M5 33V11a6 6 0 0 1 6-6h22"
        stroke={tone}
        strokeWidth="0.5"
        opacity="0.45"
      />
      <circle cx="11" cy="11" r="1.6" fill={tone} opacity="0.8" />
    </svg>
  );
}

/** Small brass-lamp inspired accent used beside eyebrow text. */
export function LampMark({
  className = "",
  tone = "#B08A4A",
}: {
  className?: string;
  tone?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      width="13"
      height="18"
      viewBox="0 0 13 18"
      fill="none"
      className={className}
    >
      <path d="M6.5 0v4" stroke={tone} strokeWidth="0.9" />
      <path
        d="M6.5 4c-1.6 1.5-2.4 2.8-2.4 4.2 0 1.6 1.1 2.7 2.4 2.7s2.4-1.1 2.4-2.7C8.9 6.8 8.1 5.5 6.5 4Z"
        fill={tone}
        opacity="0.85"
      />
      <path
        d="M2 11h9l-1.6 3H3.6L2 11Z"
        stroke={tone}
        strokeWidth="0.8"
      />
      <path d="M4.4 14v2h4.2v-2" stroke={tone} strokeWidth="0.8" />
      <path d="M3 17.4h7" stroke={tone} strokeWidth="0.9" />
    </svg>
  );
}

/** Thin ornamental band used to separate major page bands. */
export function OrnamentBand({ flip = false }: { flip?: boolean }) {
  return (
    <div
      aria-hidden="true"
      className="flex h-8 items-center justify-center overflow-hidden bg-ivory-50"
    >
      <svg
        width="100%"
        height="32"
        viewBox="0 0 1200 32"
        preserveAspectRatio="none"
        className={flip ? "rotate-180" : ""}
      >
        <path
          d="M0 16h460M740 16h460"
          stroke="#D9CDB8"
          strokeWidth="1"
        />
        <path
          d="M600 3c4 5 7.5 6.6 10 13-2.5 6.4-6 8-10 13-4-5-7.5-6.6-10-13 2.5-6.4 6-8 10-13Z"
          fill="none"
          stroke="#B08A4A"
          strokeWidth="0.8"
        />
        <circle cx="600" cy="16" r="2" fill="#B08A4A" />
        <circle cx="560" cy="16" r="1.4" fill="#D4B77E" />
        <circle cx="640" cy="16" r="1.4" fill="#D4B77E" />
        <path d="M500 16h50M650 16h50" stroke="#D9CDB8" strokeWidth="0.8" />
      </svg>
    </div>
  );
}
