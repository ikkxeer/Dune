"use client";

import Link from "next/link";
import { useI18n } from "@/i18n/I18nProvider";

export default function NotFound() {
  const { lang, dict } = useI18n();
  const t = dict.notFound;
  return (
    <main id="main" tabIndex={-1} className="relative grid min-h-svh place-items-center overflow-hidden bg-void px-6 text-center">
      <div className="pointer-events-none absolute inset-0 tech-grid opacity-40" aria-hidden />
      <div className="relative max-w-2xl">
        <p className="t-kicker text-spice">{t.code}</p>
        <h1 className="t-display mt-6">{t.title}</h1>
        <p className="t-lead mt-8 text-sand">{t.text}</p>
        <Link href={`/${lang}`} className="btn-line mt-12">
          {t.back}
        </Link>
      </div>
    </main>
  );
}
