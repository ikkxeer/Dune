import type { Lang, L } from "@/content/types";

/**
 * Narrows a localized structure to a single language, recursively.
 * Any plain object with exactly the keys `es` and `en` is treated as an `L`.
 */
export type Localized<T> =
  T extends L<infer U>
    ? Localized<U>
    : T extends readonly (infer A)[]
      ? Localized<A>[]
      : T extends object
        ? { [K in keyof T]: Localized<T[K]> }
        : T;

function isLocalized(value: unknown): value is L<unknown> {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
  const keys = Object.keys(value);
  return keys.length === 2 && "es" in value && "en" in value;
}

export function localize<T>(value: T, lang: Lang): Localized<T> {
  if (isLocalized(value)) return localize(value[lang], lang) as Localized<T>;
  if (Array.isArray(value)) return value.map((item) => localize(item, lang)) as Localized<T>;
  if (value && typeof value === "object") {
    const out: Record<string, unknown> = {};
    for (const [key, item] of Object.entries(value)) out[key] = localize(item, lang);
    return out as Localized<T>;
  }
  return value as Localized<T>;
}
