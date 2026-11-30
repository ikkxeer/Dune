"use client";

import { useState, type ReactNode } from "react";
import { useI18n } from "@/i18n/I18nProvider";
import { useSettings } from "@/stores/settings";
import type { SpoilerLevel } from "@/content/types";

/**
 * Conceals content above the visitor's spoiler level. The hidden text is not rendered in
 * the DOM at all (only a placeholder), so it cannot be read by accident or by assistive tech.
 */
export function SpoilerGate({ level, children, lines = 3, className }: { level: SpoilerLevel; children: ReactNode; lines?: number; className?: string }) {
  const { dict } = useI18n();
  const current = useSettings((s) => s.spoilerLevel);
  const [revealed, setRevealed] = useState(false);
  if (level <= current || revealed) return <>{children}</>;
  return (
    <div className={`relative border border-dashed border-bone/25 p-4 ${className ?? ""}`}>
      <div aria-hidden className="space-y-2 opacity-40">
        {Array.from({ length: lines }, (_, i) => (
          <div key={i} className="h-2 bg-bone/20" style={{ width: `${92 - i * 14}%` }} />
        ))}
      </div>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <p className="t-micro text-bone/60">
          {dict.spoilers.hidden} · {dict.spoilers.revealsUpTo} {dict.spoilers.levels[level]}
        </p>
        <button type="button" className="btn-ghost text-spice" onClick={() => setRevealed(true)}>
          {dict.spoilers.reveal}
        </button>
      </div>
    </div>
  );
}
