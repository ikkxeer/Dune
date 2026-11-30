import type { MetadataRoute } from "next";
import { SITE } from "@/config/site";
import { LOCALES } from "@/i18n/config";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/archive"];
  return paths.flatMap((path) =>
    LOCALES.map((lang) => ({
      url: `${SITE.url}/${lang}${path}`,
      lastModified: new Date("2026-01-01"),
      changeFrequency: "monthly" as const,
      priority: path === "" ? 1 : 0.5,
      alternates: { languages: Object.fromEntries(LOCALES.map((l) => [l, `${SITE.url}/${l}${path}`])) },
    })),
  );
}
