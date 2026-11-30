import type { Lang } from "@/content/types";

export const LOCALES = ["es", "en"] as const satisfies readonly Lang[];
export const DEFAULT_LOCALE: Lang = "es";

export function isLocale(value: string | undefined | null): value is Lang {
  return value === "es" || value === "en";
}

/** BCP 47 tags used for <html lang>, hreflang and Open Graph. */
export const LOCALE_TAGS: Record<Lang, { html: string; og: string; label: string; short: string }> = {
  es: { html: "es-ES", og: "es_ES", label: "Español", short: "ES" },
  en: { html: "en", og: "en_US", label: "English", short: "EN" },
};

/** Picks the best supported locale from an Accept-Language header. */
export function negotiateLocale(acceptLanguage: string | null): Lang {
  if (!acceptLanguage) return DEFAULT_LOCALE;
  const ranked = acceptLanguage
    .split(",")
    .map((part) => {
      const [tag = "", ...params] = part.trim().split(";");
      const q = params.find((p) => p.trim().startsWith("q="));
      return { tag: tag.toLowerCase(), q: q ? Number.parseFloat(q.split("=")[1] ?? "1") : 1 };
    })
    .filter((entry) => entry.tag && !Number.isNaN(entry.q))
    .sort((a, b) => b.q - a.q);
  for (const { tag } of ranked) {
    const base = tag.split("-")[0];
    if (isLocale(base)) return base;
  }
  return DEFAULT_LOCALE;
}
