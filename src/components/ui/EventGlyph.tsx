import type { Canon } from "@/content/types";

function hash(id: string) {
  let h = 2166136261;
  for (let i = 0; i < id.length; i++) h = Math.imul(h ^ id.charCodeAt(i), 16777619);
  return h >>> 0;
}

function seeded(seed: number) {
  const state = { h: seed };
  return () => {
    state.h = Math.imul(state.h ^ (state.h >>> 15), 2246822507);
    state.h = Math.imul(state.h ^ (state.h >>> 13), 3266489909);
    state.h ^= state.h >>> 16;
    return (state.h >>> 0) / 4294967296;
  };
}

/**
 * A small generative emblem for every event: layered dune crests under a sun/eclipse,
 * seeded from the event id so each one is unique but stable. (Representation, not a depiction.)
 */
export function EventGlyph({ id, canon, className }: { id: string; canon: Canon; className?: string }) {
  const rnd = seeded(hash(id));
  const color = canon === "film" ? "#ce7138" : canon === "novel" ? "#c2a477" : "#a98b55";
  const sunX = 30 + rnd() * 140;
  const sunY = 22 + rnd() * 26;
  const r = 8 + rnd() * 12;
  const layers = Array.from({ length: 5 }, (_, i) => {
    const base = 62 + i * 13;
    const amp = 7 + rnd() * 12;
    const ph = rnd() * 6.28;
    const pts = Array.from({ length: 21 }, (_, k) => {
      const x = (k / 20) * 200;
      const y = base + Math.sin(k * 0.55 + ph) * amp * 0.6 + Math.sin(k * 1.3 + ph * 2) * amp * 0.25;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    });
    return `M0,120 L${pts.join(" L")} L200,120 Z`;
  });
  const eclipse = rnd() > 0.55;
  return (
    <svg viewBox="0 0 200 110" className={className} preserveAspectRatio="xMidYMid slice" aria-hidden>
      <circle cx={sunX.toFixed(1)} cy={sunY.toFixed(1)} r={r.toFixed(1)} fill={color} opacity=".95" />
      {eclipse ? <circle cx={(sunX + r * 0.45).toFixed(1)} cy={(sunY - r * 0.1).toFixed(1)} r={(r * 0.95).toFixed(1)} fill="#0b0908" /> : null}
      {layers.map((d, i) => (
        <path key={i} d={d} fill={color} opacity={0.12 + i * 0.07} stroke={color} strokeWidth=".5" strokeOpacity={0.3 + i * 0.1} />
      ))}
    </svg>
  );
}
