import { notFound } from "next/navigation";
import { getBundle } from "@/content/bundle";
import { isLocale } from "@/i18n/config";
import { Experience } from "@/components/experience/Experience";

export default async function HomePage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return <Experience bundle={getBundle(lang)} />;
}
