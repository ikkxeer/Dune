import type { CSSProperties } from "react";

/**
 * The DUNE wordmark, drawn from scratch: four monolithic glyphs with chamfered
 * corners (D, U, N, E) set with generous tracking. Each letter is its own path so
 * it can be animated independently.
 */
const GLYPHS = [
  { id: "D", x: 0, d: "M0 0H44L74 26V74L44 100H0ZM14 14V86H38L60 68V32L38 14Z", rule: "evenodd" as const },
  { id: "U", x: 114, d: "M0 0H14V74L26 86H48L60 74V0H74V80L52 100H22L0 80Z", rule: "nonzero" as const },
  { id: "N", x: 228, d: "M0 0H16L58 66V0H74V100H58L16 34V100H0Z", rule: "nonzero" as const },
  { id: "E", x: 342, d: "M0 0H60V14H14V43H48V57H14V86H60V100H0Z", rule: "nonzero" as const },
];

export function Wordmark({ className, style, title, glyphAttr }: { className?: string; style?: CSSProperties; title?: string; glyphAttr?: string }) {
  return (
    <svg viewBox="0 0 402 100" className={className} style={style} role={title ? "img" : undefined} aria-label={title} aria-hidden={title ? undefined : true} fill="currentColor">
      {GLYPHS.map((g) => (
        <path key={g.id} data-glyph={g.id} {...(glyphAttr ? { [glyphAttr]: "" } : {})} d={g.d} transform={`translate(${g.x} 0)`} fillRule={g.rule} />
      ))}
    </svg>
  );
}

/** Compact mark for the header: the sun over a dune crest. */
export function SunMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden fill="none" stroke="currentColor" strokeWidth="1.4">
      <circle cx="22" cy="11" r="4.2" fill="currentColor" stroke="none" />
      <path d="M1 24c5-6 9-5.5 14-2.5S26 24 31 19" />
      <path d="M1 29c6-4.5 10-3 15-1.2S27 29 31 26.5" opacity=".6" />
    </svg>
  );
}
