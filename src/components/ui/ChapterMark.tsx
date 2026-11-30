/** Numbered chapter label with archive-style coordinates, e.g. "03 — CAPÍTULO TRES · DRAMATIS PERSONAE". */
export function ChapterMark({ numeral, kicker, coords, className }: { numeral: string; kicker: string; coords?: string; className?: string }) {
  return (
    <p className={`t-kicker flex flex-wrap items-center gap-x-4 gap-y-1 ${className ?? ""}`}>
      <span className="text-spice">{numeral}</span>
      <span aria-hidden className="h-px w-10 bg-current opacity-40" />
      <span>{kicker}</span>
      {coords ? <span className="opacity-50">· {coords}</span> : null}
    </p>
  );
}
