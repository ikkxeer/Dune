import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getArchive } from "@/content/bundle";
import { isLocale } from "@/i18n/config";
import { pageMetadata } from "@/lib/metadata";
import { ArchiveView } from "@/components/experience/ArchiveView";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  return isLocale(lang) ? pageMetadata(lang, "/archive") : {};
}

export default async function ArchivePage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const { archiveCards, lexicon } = getArchive(lang);
  return <ArchiveView archiveCards={archiveCards} lexicon={lexicon} />;
}
