import type { Metadata } from "next";
import { SITE } from "@/config/site";
import { pageMetadata } from "@/lib/metadata";
import { getDictionary } from "@/i18n/dictionary";
import { notFound } from "next/navigation";
import { getBundle } from "@/content/bundle";
import { isLocale, LOCALE_TAGS } from "@/i18n/config";
import { Experience } from "@/components/experience/Experience";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  return isLocale(lang) ? pageMetadata(lang, "") : {};
}

export default async function HomePage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const data = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE.name,
    url: SITE.url + "/" + lang,
    inLanguage: LOCALE_TAGS[lang].html,
    description: getDictionary(lang).meta.description,
  };
  return (
    <>
      <Experience bundle={getBundle(lang)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />
    </>
  );
}
