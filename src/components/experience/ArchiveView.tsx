"use client";

import Link from "next/link";
import { useEffect } from "react";
import type { Bundle } from "@/content/bundle";
import { CanonBadge } from "@/components/ui/CanonBadge";
import { useI18n } from "@/i18n/I18nProvider";
import { useExperience } from "@/stores/experience";
import type { SecretId } from "@/content/types";

const ALL_SECRETS: SecretId[] = ["thumper", "fremen-words", "house-sigils", "spice-vision", "storm", "second-moon", "water-discipline", "litany"];

/** Imperial archive: every secret discovered in the experience unlocks a record here. Nothing stays sealed for good. */
export function ArchiveView({ bundle }: { bundle: Bundle }) {
  const { dict, lang } = useI18n();
  const secrets = useExperience((s) => s.secrets);
  const setSecrets = useExperience((s) => s.setSecrets);

  // Hydrating from localStorage is an external-system sync, which is what effects are for.
  useEffect(() => {
    try {
      const raw = localStorage.getItem("dune:secrets");
      if (raw) setSecrets((JSON.parse(raw) as SecretId[]).filter((s) => ALL_SECRETS.includes(s)));
    } catch {
      /* ignore */
    }
  }, [setSecrets]);

  const unlockAll = () => {
    setSecrets(ALL_SECRETS);
    try {
      localStorage.setItem("dune:secrets", JSON.stringify(ALL_SECRETS));
    } catch {
      /* ignore */
    }
  };

  const unlocked = bundle.archiveCards.filter((c) => secrets.includes(c.secret)).length;

  return (
    <main id="main" className="relative min-h-svh overflow-hidden bg-[#0b0908] px-[var(--gutter)] pb-24 pt-10 text-bone">
      <div className="pointer-events-none absolute inset-0 tech-grid opacity-25" aria-hidden />
      <div className="relative mx-auto max-w-[1400px]">
        <div className="flex items-center justify-between">
          <Link href={`/${lang}`} className="btn-ghost">
            ← {dict.archive.back}
          </Link>
          <p className="t-micro text-bone/50">{dict.disclaimer.short}</p>
        </div>

        <header className="mt-16 grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-end">
          <div>
            <p className="t-kicker text-spice">{dict.archive.subtitle}</p>
            <h1 className="t-display mt-5">{dict.archive.title}</h1>
          </div>
          <div>
            <p className="t-body">{dict.archive.intro}</p>
            <p className="t-micro mt-5 text-sand">
              {unlocked} / {bundle.archiveCards.length} {dict.archive.progress}
            </p>
            <button type="button" className="btn-line mt-5" onClick={unlockAll}>
              {dict.archive.unlockAll}
            </button>
          </div>
        </header>

        <ol className="mt-20 grid gap-px border border-bone/10 bg-bone/10 md:grid-cols-2">
          {bundle.archiveCards.map((card, i) => {
            const open = secrets.includes(card.secret);
            return (
              <li key={card.id} className="relative bg-[#0d0b09] p-8">
                <div className="flex items-start justify-between gap-6">
                  <p className="t-micro text-spice">
                    {dict.archive.title.split(" ")[0]} · {String(i + 1).padStart(2, "0")}
                  </p>
                  {open ? <CanonBadge canon={card.canon} /> : <span className="t-micro border border-spice/60 px-2 py-1 text-spice">{dict.archive.locked}</span>}
                </div>
                {open ? (
                  <>
                    <h2 className="t-heading mt-6">{card.title}</h2>
                    <p className="t-body mt-4 !text-[0.95rem]">{card.body}</p>
                  </>
                ) : (
                  <>
                    <div className="mt-6 space-y-3" aria-hidden>
                      <div className="h-4 w-2/3 bg-bone/15" />
                      <div className="h-2 w-full bg-bone/10" />
                      <div className="h-2 w-11/12 bg-bone/10" />
                      <div className="h-2 w-9/12 bg-bone/10" />
                    </div>
                    <p className="t-lead mt-6 text-sand/80">“{dict.secrets.hints[card.secret]}”</p>
                  </>
                )}
              </li>
            );
          })}
        </ol>

        <section className="mt-24" aria-labelledby="lexicon">
          <h2 id="lexicon" className="t-heading text-sand">
            {dict.archive.lexicon}
          </h2>
          <dl className="mt-8 grid gap-x-12 md:grid-cols-2 lg:grid-cols-3">
            {bundle.lexicon.map((l) => (
              <div key={l.term} className="border-t border-bone/10 py-4">
                <dt className="t-heading !text-[0.8rem] text-[color:var(--color-ibad)]">{l.term}</dt>
                <dd className="mt-1 text-sm text-bone/70">{l.meaning}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
    </main>
  );
}
