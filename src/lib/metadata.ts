import type { Metadata } from "next";
import { SITE } from "@/config/site";
import { DEFAULT_LOCALE, LOCALES, LOCALE_TAGS } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionary";
import type { Lang } from "@/content/types";

export function localAlternates(path: "" | "/archive") {
  return {
    ...Object.fromEntries(LOCALES.map((lang) => [LOCALE_TAGS[lang].html, "/" + lang + path])),
    "x-default": "/" + DEFAULT_LOCALE + path,
  };
}

export function pageMetadata(lang: Lang, path: "" | "/archive"): Metadata {
  const dict = getDictionary(lang);
  const home = path === "";
  const title = home ? dict.meta.title : dict.archive.title;
  const description = home ? dict.meta.description : dict.archive.intro;
  const canonical = "/" + lang + path;
  const images = [{ url: "/images/dune-share.jpg", width: 1200, height: 630, alt: dict.hero.subtitle }];

  return {
    title,
    description,
    alternates: { canonical, languages: localAlternates(path) },
    openGraph: {
      type: "website",
      siteName: SITE.name,
      title,
      description,
      url: canonical,
      locale: LOCALE_TAGS[lang].og,
      alternateLocale: LOCALES.filter((locale) => locale !== lang).map((locale) => LOCALE_TAGS[locale].og),
      images,
    },
    twitter: { card: "summary_large_image", title, description, images },
  };
}
