/** Imperial-chart ornament: concentric rings, ticks and a reticle. Purely decorative. */
export function MapDecor({ className, label }: { className?: string; label?: string }) {
  const ticks = Array.from({ length: 72 }, (_, i) => i);
  return (
    <svg viewBox="-200 -200 400 400" className={className} fill="none" stroke="currentColor" strokeWidth="0.6" aria-hidden>
      {[190, 150, 104, 62].map((r) => (
        <circle key={r} r={r} strokeDasharray={r === 104 ? "2 5" : undefined} opacity={r === 190 ? 0.9 : 0.55} />
      ))}
      {ticks.map((i) => {
        const a = (i / 72) * Math.PI * 2;
        const long = i % 6 === 0;
        const r1 = 190;
        const r2 = long ? 176 : 183;
        const f = (n: number) => n.toFixed(2);
        return <line key={i} x1={f(Math.cos(a) * r1)} y1={f(Math.sin(a) * r1)} x2={f(Math.cos(a) * r2)} y2={f(Math.sin(a) * r2)} opacity={long ? 0.9 : 0.5} />;
      })}
      <path d="M-200 0H-20M20 0H200M0 -200V-20M0 20V200" opacity="0.45" />
      <path d="M-14 0H14M0 -14V14" strokeWidth="1" />
      <circle r="3" fill="currentColor" stroke="none" />
      {label ? (
        <text x="0" y="-205" textAnchor="middle" fontSize="9" letterSpacing="4" fill="currentColor" stroke="none" fontFamily="var(--font-plex-mono)">
          {label}
        </text>
      ) : null}
    </svg>
  );
}
