import type { MetadataRoute } from "next";
import { SITE } from "@/config/site";
import { localAlternates } from "@/lib/metadata";
import { LOCALES } from "@/i18n/config";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/archive"] as const;
  return paths.flatMap((path) =>
    LOCALES.map((lang) => ({
      url: `${SITE.url}/${lang}${path}`,
      changeFrequency: "monthly" as const,
      priority: path === "" ? 1 : 0.5,
      alternates: { languages: Object.fromEntries(Object.entries(localAlternates(path)).map(([tag, url]) => [tag, SITE.url + url])) },
    })),
  );
}
