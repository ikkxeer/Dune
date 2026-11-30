"use client";

import { useMemo } from "react";
import { scrubWords } from "@/animations/reveal";
import { useBundle } from "@/components/experience/ContentContext";
import { SoundControl } from "@/components/nav/SoundControl";
import { Magnetic } from "@/components/ui/Magnetic";
import { Wordmark } from "@/components/ui/Wordmark";
import { commonsAssets } from "@/content/generated/commons";
import { stillAssets } from "@/content/generated/stills";
import { useGsap } from "@/hooks/useGsap";
import { useUnlock } from "@/hooks/useSecrets";
import { useI18n } from "@/i18n/I18nProvider";
import { AnchorButton } from "@/components/ui/AnchorButton";
import { useExperience } from "@/stores/experience";
import { useSettings } from "@/stores/settings";
import { scrollToTarget } from "@/services/scroller";
import Link from "next/link";

const REFERENCES = [
  "Frank Herbert — Dune (1965), including its appendices",
  "Frank Herbert — Dune Messiah (1969)",
  "Denis Villeneuve — Dune (2021), Dune: Part Two (2024)",
];

/** The last scene: dusk, night, the camera drawing away; then the title and the credits roll like the end of a film. */
export function Finale() {
  const { films } = useBundle();
  const { dict, lang } = useI18n();
  const unlock = useUnlock();
  const section = useExperience((s) => s.activeSection);
  const reduced = useSettings((s) => s.reducedEffects);
  const setReduced = useSettings((s) => s.setReducedEffects);
  const sources = useMemo(() => Array.from(new Set(films.flatMap((f) => f.sources))).filter((u) => u.startsWith("http")), [films]);

  const root = useGsap<HTMLElement>(({ gsap, reduced: calm }, el) => {
    if (calm) {
      gsap.set("[data-fin-glyph]", { yPercent: 0 });
      gsap.set("[data-fin-sub]", { opacity: 1 });
      return;
    }
    const track = el.querySelector<HTMLElement>("[data-scene-track]")!;
    scrubWords(el.querySelector("[data-fin-phrase]")!, { start: "top 85%", end: "top 35%" });
    gsap.set("[data-fin-glyph]", { yPercent: 105 });
    gsap.timeline({ scrollTrigger: { trigger: track, start: () => `top+=${0.72 * (track.clientHeight - innerHeight)} top`, end: () => `top+=${0.97 * (track.clientHeight - innerHeight)} top`, scrub: 0.8 } })
      .to("[data-fin-glyph]", { yPercent: 0, stagger: 0.18, ease: "power2.out", duration: 1 })
      .fromTo("[data-fin-sub]", { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.8 }, "-=0.4");
    gsap.from(el.querySelectorAll("[data-credit]"), { opacity: 0, y: 30, duration: 1.4, stagger: 0.12, scrollTrigger: { trigger: "[data-credits]", start: "top 75%" } });
  });

  return (
    <section id="finale" data-section="finale" ref={root} aria-label={dict.nav.sections.finale} className="relative">
      <div data-scene-track className="relative h-[340svh]">
        <div className="sticky top-0 h-svh overflow-hidden">
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,rgb(8_8_7/0.25),transparent_30%,transparent_55%,rgb(8_8_7/0.5))]" aria-hidden />
          <div className="absolute inset-x-[var(--gutter)] top-[22vh] mx-auto max-w-[min(54rem,100%)] text-center">
            <p data-fin-phrase className="t-lead !text-[clamp(1.5rem,3.4vw,3.6rem)] text-bone">
              {dict.finale.phrase}
            </p>
          </div>
          <div className="absolute inset-x-0 bottom-[14vh] flex flex-col items-center px-[var(--gutter)] text-center">
            <div className="w-[min(70vw,760px)] overflow-hidden text-bone" aria-hidden>
              <FinaleMark />
            </div>
            <p data-fin-sub className="t-kicker mt-6 text-sand opacity-0">
              {dict.finale.year}
            </p>
          </div>
          <AnchorButton anchor="moon-2" enabled={section === "finale"} onActivate={() => unlock("second-moon")} label={lang === "es" ? "Segunda luna" : "Second moon"} className="-ml-8 -mt-8 h-16 w-16 rounded-full" />
        </div>
      </div>

      {/* credits roll */}
      <div data-credits className="relative bg-gradient-to-b from-transparent via-void/90 to-void px-[var(--gutter)] pb-10 pt-[24vh]">
        <div className="mx-auto grid max-w-[1200px] gap-16 md:grid-cols-3">
          <div data-credit>
            <h3 className="t-heading text-sand">{dict.finale.about}</h3>
            <p className="t-body mt-5 !text-[0.9rem]">{dict.finale.aboutText}</p>
            <p className="t-body mt-4 !text-[0.9rem]">{dict.finale.soundNote}</p>
          </div>
          <div data-credit>
            <h3 className="t-heading text-sand">{dict.finale.sourcesTitle}</h3>
            <ul className="mt-5 space-y-2 text-[0.85rem] text-bone/70">
              {REFERENCES.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
            <details className="mt-5 group">
              <summary className="btn-ghost cursor-pointer list-none">
                <span className="transition-transform group-open:rotate-90" aria-hidden>
                  ▸
                </span>
                {dict.finale.credits} · {sources.length}
              </summary>
              <ul className="mt-4 space-y-1.5 text-[0.72rem] leading-snug text-bone/55">
                {sources.map((u) => (
                  <li key={u}>
                    <a href={u} target="_blank" rel="noopener noreferrer" className="link-underline break-all">
                      {u.replace(/^https?:\/\//, "")}
                      <span className="sr-only"> {dict.a11y.opensInNewTab}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </details>
          </div>
          <div data-credit>
            <h3 className="t-heading text-sand">{dict.finale.imagesTitle}</h3>
            <details className="mt-5 group">
              <summary className="btn-ghost cursor-pointer list-none">
                <span className="transition-transform group-open:rotate-90" aria-hidden>
                  ▸
                </span>
                {Object.keys(commonsAssets).length} {dict.gallery.photo.toLowerCase()}
              </summary>
              <ul className="mt-4 max-h-72 space-y-2 overflow-y-auto pr-2 text-[0.72rem] leading-snug text-bone/55" data-lenis-prevent>
                {Object.values(commonsAssets).map((a) => (
                  <li key={a.id}>
                    <a href={a.sourceUrl} target="_blank" rel="noopener noreferrer" className="link-underline text-bone/80">
                      {a.description[lang]}
                      <span className="sr-only"> {dict.a11y.opensInNewTab}</span>
                    </a>
                    <br />
                    {a.author} ·{" "}
                    {a.licenseUrl ? (
                      <a href={a.licenseUrl} target="_blank" rel="noopener noreferrer" className="link-underline">
                        {a.license}
                      </a>
                    ) : (
                      a.license
                    )}
                  </li>
                ))}
              </ul>
            </details>
            {Object.keys(stillAssets).length ? <p className="mt-4 text-[0.72rem] text-bone/55">{dict.finale.stillsNote}</p> : null}
          </div>
        </div>

        <div className="mx-auto mt-24 flex max-w-[1200px] flex-wrap items-center justify-between gap-x-10 gap-y-6 border-t border-bone/15 pt-8">
          <p className="t-micro max-w-[60ch] text-bone/55">{dict.disclaimer.long}</p>
          <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
            <SoundControl />
            <button type="button" className="btn-ghost" aria-pressed={reduced} onClick={() => setReduced(!reduced)}>
              {dict.nav.effects}: {reduced ? dict.nav.effectsReduced : dict.nav.effectsFull}
            </button>
            <Link href={`/${lang}/archive`} className="btn-ghost text-spice">
              ◆ {dict.nav.archive}
            </Link>
            <Magnetic>
              <button type="button" className="btn-line" onClick={() => scrollToTarget(0, { duration: 3.4 })} data-cursor="hover">
                ↑ {dict.finale.backToTop}
              </button>
            </Magnetic>
          </div>
        </div>
        <p className="t-micro mt-12 text-center text-bone/30">DUNE — {dict.disclaimer.short} · {dict.finale.year}</p>
      </div>
    </section>
  );
}

function FinaleMark() {
  return <Wordmark className="w-full" glyphAttr="data-fin-glyph" />;
}
