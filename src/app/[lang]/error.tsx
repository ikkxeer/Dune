"use client";

import { useI18n } from "@/i18n/I18nProvider";

export default function ErrorPage({ unstable_retry: retry }: { unstable_retry: () => void }) {
  const { dict } = useI18n();
  return (
    <main id="main" tabIndex={-1} className="grid min-h-svh place-items-center bg-void px-6 text-center">
      <div className="max-w-xl">
        <h1 className="t-display">{dict.error.title}</h1>
        <p className="t-lead mt-8 text-sand">{dict.error.text}</p>
        <button type="button" onClick={retry} className="btn-line mt-12">
          {dict.error.retry}
        </button>
      </div>
    </main>
  );
}
