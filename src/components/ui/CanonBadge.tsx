"use client";

import { useI18n } from "@/i18n/I18nProvider";
import type { Canon } from "@/content/types";

/** Marks where a piece of information comes from: novel, film, both, or this site's own interpretation. */
export function CanonBadge({ canon, className }: { canon: Canon; className?: string }) {
  const { dict } = useI18n();
  return (
    <span className={`canon-badge ${className ?? ""}`} data-canon={canon}>
      {dict.canon[canon]}
    </span>
  );
}
