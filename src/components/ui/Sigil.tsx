import type { FactionId } from "@/content/types";

/**
 * Original graphic emblems for the six factions. They are abstractions made for this
 * project (not the franchise's artwork) built from the same geometric vocabulary as the wordmark.
 */
export function Sigil({ id, className, strokeWidth = 1.6 }: { id: FactionId; className?: string; strokeWidth?: number }) {
  const common = { fill: "none", stroke: "currentColor", strokeWidth, strokeLinejoin: "miter" as const, strokeLinecap: "square" as const };
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden>
      {id === "atreides" ? (
        // Stooping hawk: a hooked head between swept wings.
        <g {...common}>
          <path d="M50 8 L61 30 L90 22 L68 46 L77 58 L56 54 L50 92 L44 54 L23 58 L32 46 L10 22 L39 30 Z" />
          <path d="M50 8 V54" opacity=".5" />
          <circle cx="50" cy="28" r="2.4" fill="currentColor" />
        </g>
      ) : null}
      {id === "harkonnen" ? (
        // Griffin: rising wings and a heavy, grounded body.
        <g {...common}>
          <path d="M14 16 L38 30 L50 8 L62 30 L86 16 L74 52 L60 46 L60 88 L40 88 L40 46 L26 52 Z" />
          <path d="M40 66 H60 M40 76 H60" opacity=".55" />
          <path d="M50 8 V30" opacity=".5" />
        </g>
      ) : null}
      {id === "corrino" ? (
        // Lion sun: a mane of rays around an imperial crown.
        <g {...common}>
          <circle cx="50" cy="50" r="18" />
          {Array.from({ length: 16 }, (_, i) => {
            const a = (i / 16) * Math.PI * 2;
            const r1 = 24;
            const r2 = i % 2 ? 36 : 44;
            return <path key={i} d={`M${(50 + Math.cos(a) * r1).toFixed(2)} ${(50 + Math.sin(a) * r1).toFixed(2)} L${(50 + Math.cos(a) * r2).toFixed(2)} ${(50 + Math.sin(a) * r2).toFixed(2)}`} />;
          })}
          <path d="M40 56 V44 L45 50 L50 40 L55 50 L60 44 V56 Z" />
        </g>
      ) : null}
      {id === "fremen" ? (
        // The blue-within-blue eye ringed by sand.
        <g {...common}>
          <path d="M8 50 Q50 14 92 50 Q50 86 8 50 Z" />
          <circle cx="50" cy="50" r="15" />
          <circle cx="50" cy="50" r="7" fill="currentColor" />
          {Array.from({ length: 18 }, (_, i) => {
            const a = (i / 18) * Math.PI * 2;
            return <path key={i} d={`M${(50 + Math.cos(a) * 40).toFixed(2)} ${(50 + Math.sin(a) * 40).toFixed(2)} L${(50 + Math.cos(a) * 45).toFixed(2)} ${(50 + Math.sin(a) * 45).toFixed(2)}`} opacity=".55" />;
          })}
        </g>
      ) : null}
      {id === "bene-gesserit" ? (
        // A hooded silhouette with a closed eye.
        <g {...common}>
          <path d="M50 8 L80 88 L20 88 Z" />
          <path d="M50 8 L62 40 Q50 50 38 40 Z" />
          <path d="M42 66 Q50 60 58 66" />
          <path d="M50 70 V88" opacity=".5" />
        </g>
      ) : null}
      {id === "guild" ? (
        // A sphere crossed by the line of a fold.
        <g {...common}>
          <circle cx="50" cy="50" r="22" />
          <ellipse cx="50" cy="50" rx="44" ry="14" transform="rotate(-24 50 50)" />
          <path d="M50 6 L53 12 L50 18 L47 12 Z" fill="currentColor" />
          <circle cx="86" cy="36" r="2.4" fill="currentColor" />
          <circle cx="14" cy="64" r="2.4" fill="currentColor" />
        </g>
      ) : null}
    </svg>
  );
}
