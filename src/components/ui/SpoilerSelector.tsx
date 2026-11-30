"use client";

import { useI18n } from "@/i18n/I18nProvider";
import { useSettings } from "@/stores/settings";
import type { SpoilerLevel } from "@/content/types";

/** "How far have you gone?" — drives every spoiler-gated passage across the site. */
export function SpoilerSelector({ compact = false }: { compact?: boolean }) {
  const { dict } = useI18n();
  const level = useSettings((s) => s.spoilerLevel);
  const set = useSettings((s) => s.setSpoilerLevel);
  return (
    <fieldset className="min-w-0">
      <legend className={`t-micro mb-3 text-sand/80 ${compact ? "sr-only" : ""}`}>{dict.spoilers.label}</legend>
      <div className="flex flex-wrap gap-x-5 gap-y-2">
        {dict.spoilers.levels.map((label, i) => (
          <button
            key={i}
            type="button"
            role="radio"
            aria-checked={level === i}
            className="btn-ghost relative pb-1"
            onClick={() => set(i as SpoilerLevel)}
          >
            <span className={`inline-block h-[7px] w-[7px] rotate-45 border ${level === i ? "border-spice bg-spice" : "border-current"}`} aria-hidden />
            {label}
          </button>
        ))}
      </div>
    </fieldset>
  );
}
