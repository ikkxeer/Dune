/* eslint-disable @next/next/no-html-link-for-pages -- This document is served outside the app router. */
import { headers } from "next/headers";
import type { Metadata } from "next";
import { DEFAULT_LOCALE, isLocale, LOCALE_TAGS } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionary";
import "./globals.css";

export const metadata: Metadata = { title: "404 · DUNE", robots: { index: false } };

export default async function GlobalNotFound() {
  const pathLocale = (await headers()).get("x-dune-locale");
  const lang = isLocale(pathLocale) ? pathLocale : DEFAULT_LOCALE;
  const { notFound: copy } = getDictionary(lang);
  return (
    <html lang={LOCALE_TAGS[lang].html}>
      <body className="bg-void text-bone">
        <main className="relative grid min-h-svh place-items-center overflow-hidden px-6 text-center">
          <div className="tech-grid pointer-events-none absolute inset-0 opacity-40" aria-hidden />
          <div className="relative max-w-2xl">
            <p className="t-kicker text-spice">{copy.code}</p>
            <h1 className="t-display mt-6">{copy.title}</h1>
            <p className="t-lead mt-8 text-sand">{copy.text}</p>
            <a href={"/" + lang} className="btn-line mt-12">{copy.back}</a>
            {lang === "es" ? (
              <a href="/en" hrefLang="en" lang="en" className="btn-ghost mt-5 block">English</a>
            ) : (
              <a href="/es" hrefLang="es-ES" lang="es-ES" className="btn-ghost mt-5 block">Español</a>
            )}
          </div>
        </main>
      </body>
    </html>
  );
}
