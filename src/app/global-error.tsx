"use client";

import { DEFAULT_LOCALE, isLocale, LOCALE_TAGS } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionary";
import "./globals.css";

export default function GlobalError({ unstable_retry: retry }: { unstable_retry: () => void }) {
  const path = typeof window === "undefined" ? null : window.location.pathname.split("/")[1];
  const lang = isLocale(path) ? path : DEFAULT_LOCALE;
  const { error } = getDictionary(lang);
  return (
    <html lang={LOCALE_TAGS[lang].html}>
      <body className="bg-void text-bone">
        <title>DUNE</title>
        <main className="grid min-h-svh place-items-center px-6 text-center">
          <div className="max-w-2xl">
            <h1 className="t-display">{error.title}</h1>
            <p className="t-lead mt-8 text-sand">{error.text}</p>
            <button type="button" onClick={retry} className="btn-line mt-10">{error.retry}</button>
          </div>
        </main>
      </body>
    </html>
  );
}
