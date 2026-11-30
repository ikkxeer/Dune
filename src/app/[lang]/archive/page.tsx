import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getBundle } from "@/content/bundle";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionary";
import { ArchiveView } from "@/components/experience/ArchiveView";
import { BundleProvider } from "@/components/experience/ContentContext";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const dict = getDictionary(lang);
  return { title: dict.archive.title, description: dict.archive.intro, alternates: { canonical: `/${lang}/archive` } };
}

export default async function ArchivePage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const bundle = getBundle(lang);
  return (
    <BundleProvider bundle={bundle}>
      <ArchiveView bundle={bundle} />
    </BundleProvider>
  );
}
