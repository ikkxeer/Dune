"use client";

import { useSettings } from "@/stores/settings";
import type { Passage, SpoilerLevel } from "@/content/types";
import type { Localized } from "@/content/localize";

export type LPassage = Localized<Passage>;

/** True when a piece of content is allowed at the visitor's current spoiler level. */
export function useAllowed(level: SpoilerLevel): boolean {
  return useSettings((s) => s.spoilerLevel) >= level;
}
