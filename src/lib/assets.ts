import { filmImages } from "@/content/filmImages";
import { commonsAssets } from "@/content/generated/commons";
import { stillAssets } from "@/content/generated/stills";
import type { CommonsAsset, StillAsset } from "@/content/types";

export function getCommons(id: string | null | undefined): CommonsAsset | null {
  return id ? (commonsAssets[id] ?? null) : null;
}

export function getStill(id: string): StillAsset | null {
  return stillAssets[id] ?? null;
}

export function getFilmImage(id: string) {
  return id.startsWith("film:") ? filmImages[id.slice(5)] ?? null : null;
}

/** Builds a `srcset` for the given format. */
export function srcSet(base: string, widths: number[], format: "avif" | "webp") {
  return widths.map((w) => `${base}-${w}.${format} ${w}w`).join(", ");
}

/** Largest variant not wider than `max` (used as <img src> fallback). */
export function fallbackSrc(base: string, widths: number[], max = 960) {
  const w = [...widths].reverse().find((width) => width <= max) ?? widths[0]!;
  return `${base}-${w}.webp`;
}
