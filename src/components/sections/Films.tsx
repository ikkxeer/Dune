"use client";

import { useEffect, useRef, useState } from "react";
import { revealLines } from "@/animations/reveal";
import { useBundle } from "@/components/experience/ContentContext";
import { ChapterMark } from "@/components/ui/ChapterMark";
import { Photo } from "@/components/ui/Photo";
import { useGsap } from "@/hooks/useGsap";
import { useCalm, useIsDesktop } from "@/hooks/useMedia";
import { useI18n } from "@/i18n/I18nProvider";
import { getCommons } from "@/lib/assets";
import { startScroll, stopScroll } from "@/services/scroller";
import type { FilmId } from "@/content/types";

/** Real filming-region photographs stand in for stills: no frames from the films are reproduced. */
const BACKDROP: Record<FilmId, string> = {
  "dune-2021": "wadi-rum-3",
  "dune-part-two": "liwa-dunes-2",
  "dune-part-three": "desert-night",
};

export function Films() {
  const { films } = useBundle();
  const { dict, lang } = useI18n();
  const wide = useIsDesktop();
  const calm = useCalm();
  const desktop = wide && !calm;
  const [trailer, setTrailer] = useState<{ id: string; title: string } | null>(null);
  const fmtDate = (iso: string | null) => (iso ? new Intl.DateTimeFormat(lang === "es" ? "es-ES" : "en-GB", { dateStyle: "long", timeZone: "UTC" }).format(new Date(iso)) : "—");

  const root = useGsap<HTMLElement>(
    ({ gsap, reduced }, el) => {
      revealLines(el.querySelector("[data-fi-title]")!, { start: "top 90%" });
      if (reduced) return;
      const panels = gsap.utils.toArray<HTMLElement>(el.querySelectorAll("[data-film]"));
      if (desktop) {
        const stage = el.querySelector("[data-fi-stage]")!;
        const tl = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: stage, start: "top top", end: () => `+=${innerHeight * (panels.length - 1) * 1.25}`, pin: true, scrub: 0.6, anticipatePin: 1, invalidateOnRefresh: true, refreshPriority: 4 } });
        gsap.set(panels.slice(1), { clipPath: "inset(0% 0% 0% 100%)" });
        panels.slice(1).forEach((panel, i) => {
          const prev = panels[i]!;
          tl.addLabel(`cut${i}`)
            .to(panel, { clipPath: "inset(0% 0% 0% 0%)", ease: "shutter", duration: 1 }, `cut${i}`)
            .fromTo(panel.querySelector("[data-bg]"), { scale: 1.25, xPercent: 6 }, { scale: 1.05, xPercent: 0, duration: 1.4 }, `cut${i}`)
            .fromTo(panel.querySelectorAll("[data-fi-copy]"), { opacity: 0, y: 50 }, { opacity: 1, y: 0, stagger: 0.05, duration: 0.7, ease: "power2.out" }, `cut${i}+=0.45`)
            .to(prev.querySelector("[data-bg]"), { scale: 1.0, xPercent: -4, duration: 1 }, `cut${i}`)
            .to(prev.querySelectorAll("[data-fi-copy]"), { opacity: 0, y: -30, stagger: 0.02, duration: 0.4, ease: "power2.in" }, `cut${i}`)
            .to({}, { duration: 0.35 });
        });
        gsap.from(panels[0]!.querySelectorAll("[data-fi-copy]"), { opacity: 0, y: 40, duration: 1.4, stagger: 0.08, scrollTrigger: { trigger: stage, start: "top 60%" } });
      } else {
        panels.forEach((panel) => {
          gsap.from(panel.querySelectorAll("[data-fi-copy]"), { opacity: 0, y: 30, duration: 1.2, stagger: 0.08, scrollTrigger: { trigger: panel, start: "top 65%" } });
        });
      }
    },
    [desktop],
  );

  useEffect(() => {
    if (!trailer) return;
    stopScroll();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setTrailer(null);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      startScroll();
    };
  }, [trailer]);

  const triggerRef = useRef<HTMLButtonElement | null>(null);

  return (
    <section id="films" data-section="films" ref={root} aria-labelledby="films-title" className="relative z-10 bg-void">
      <div data-fi-stage className={desktop ? "relative h-svh overflow-hidden" : "relative"}>
        {films.map((film, i) => {
          const asset = getCommons(BACKDROP[film.id]);
          const upcoming = film.status === "upcoming";
          return (
            <article key={film.id} data-film aria-labelledby={`film-${film.id}`} className={desktop ? "absolute inset-0 bg-void" : "relative min-h-svh"}>
              <div data-bg className={`absolute inset-0 ${desktop ? "" : "h-[48svh]"}`}>
                <div className="graded absolute inset-0 opacity-70">
                  <Photo id={BACKDROP[film.id]} alt={asset?.description[lang] ?? ""} sizes="100vw" maxFallback={1600} />
                </div>
                <div className="absolute inset-0 bg-[linear-gradient(90deg,rgb(8_8_7/0.92),rgb(8_8_7/0.55)_45%,rgb(8_8_7/0.25))] max-lg:bg-gradient-to-b max-lg:from-void/30 max-lg:to-void" />
                <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-void to-transparent" />
              </div>

              <div className={`relative grid h-full grid-cols-12 gap-x-6 gap-y-10 px-[var(--gutter)] ${desktop ? "pb-14 pt-[calc(var(--header-h)+1rem)]" : "pb-16 pt-[34svh]"}`}>
                <div className="col-span-12 flex items-start justify-between max-lg:absolute max-lg:inset-x-[var(--gutter)] max-lg:top-[calc(var(--header-h)+1rem)]">
                  {i === 0 ? (
                    <div>
                      <ChapterMark numeral="08" kicker={dict.films.kicker} coords="2021 — 2024" className="text-bone/80" />
                      <h2 id="films-title" data-fi-title className="sr-only">
                        {dict.films.title}
                      </h2>
                    </div>
                  ) : (
                    <p className="t-kicker text-bone/80">
                      <span className="text-spice">08</span> — {dict.films.title}
                    </p>
                  )}
                  <p data-fi-copy className="t-micro text-right text-bone/70">
                    {dict.films.reel} {String(i + 1).padStart(2, "0")} / {String(films.length).padStart(2, "0")}
                    {upcoming ? <span className="ml-3 border border-spice px-2 py-1 text-spice">{dict.films.upcoming}</span> : null}
                  </p>
                </div>

                <div className="col-span-12 self-end lg:col-span-6">
                  <h3 id={`film-${film.id}`} data-fi-copy className="t-display !text-[clamp(2.2rem,6vw,6.4rem)]">
                    {film.localTitle}
                  </h3>
                  <p data-fi-copy className="t-lead mt-4 text-sand">
                    {film.basedOn}
                  </p>
                  <div data-fi-copy className="mt-6">
                    <p className="t-micro text-spice">{dict.films.synopsis}</p>
                    <p className="t-body mt-2 max-h-[20vh] overflow-y-auto pr-3 !text-[0.93rem] !leading-[1.6] !text-bone/85 max-lg:max-h-none" data-lenis-prevent>
                      {film.synopsis}
                    </p>
                  </div>
                  <div data-fi-copy className="mt-4">
                    <p className="t-micro text-spice">{dict.films.context}</p>
                    <p className="mt-2 max-h-[13vh] overflow-y-auto pr-3 text-[0.82rem] leading-relaxed text-bone/60 max-lg:max-h-none" data-lenis-prevent>
                      {film.context}
                    </p>
                  </div>
                  <div data-fi-copy className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
                    {film.trailer ? (
                      <button
                        ref={(n) => void (i === 0 && (triggerRef.current = n))}
                        type="button"
                        className="btn-line"
                        onClick={() => setTrailer({ id: film.trailer!.youtubeId, title: film.trailer!.title })}
                        data-cursor="play"
                      >
                        ▶ {dict.films.trailer}
                      </button>
                    ) : null}
                    {film.trailer ? <span className="t-micro max-w-[28ch] text-bone/45">{film.trailer.channel} · {dict.films.trailerNote}</span> : null}
                  </div>
                </div>

                <div className="col-span-12 self-end lg:col-span-4 lg:col-start-9">
                  <dl data-fi-copy className="grid grid-cols-[7rem_minmax(0,1fr)] border-t border-bone/20">
                    {(
                      [
                        [dict.films.directedBy, film.director],
                        [dict.films.writtenBy, film.writers.join(", ")],
                        [dict.films.runtime, film.runtimeMinutes ? `${film.runtimeMinutes} ${dict.films.minutes}` : "—"],
                        [dict.films.release, fmtDate(film.releaseDate)],
                        [dict.films.music, film.composer],
                        [dict.films.cinematography, film.cinematography],
                        [dict.films.editing, film.editor ?? "—"],
                        [dict.films.design, film.productionDesign ?? "—"],
                      ] as const
                    ).map(([k, v]) => (
                      <div key={k} className="contents">
                        <dt className="t-micro border-b border-bone/10 py-2 text-spice">{k}</dt>
                        <dd className="border-b border-bone/10 py-2 text-sm text-bone/85">{v}</dd>
                      </div>
                    ))}
                  </dl>
                  <div data-fi-copy className="mt-5">
                    <p className="t-micro text-spice">{dict.films.cast}</p>
                    <ul className="mt-2 grid grid-cols-2 gap-x-4 gap-y-1">
                      {film.cast.slice(0, 10).map((c) => (
                        <li key={c.actor + c.role} className="text-[0.78rem] leading-tight text-bone/80">
                          {c.actor}
                          <span className="block text-[0.68rem] text-bone/45">{c.role}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  {film.awards.length ? (
                    <div data-fi-copy className="mt-5 hidden xl:block">
                      <p className="t-micro text-spice">{dict.films.awards}</p>
                      <ul className="mt-2 space-y-1.5">
                        {film.awards.map((a, k) => (
                          <li key={k} className="border-l border-spice/50 pl-3 text-[0.74rem] leading-snug text-bone/65">
                            {a}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : null}
                </div>

                <p aria-hidden className="pointer-events-none absolute bottom-[-0.12em] right-[var(--gutter)] select-none font-display text-[clamp(6rem,19vw,19rem)] leading-none text-transparent [-webkit-text-stroke:1px_rgb(232_217_190_/_0.14)] max-lg:hidden">
                  {film.year}
                </p>
                {asset ? (
                  <p className="t-micro absolute bottom-3 left-[var(--gutter)] text-[0.5rem] text-bone/35 max-lg:static">
                    {dict.universe.imageCredit}: {asset.description[lang]} · © {asset.author} · {asset.license}
                  </p>
                ) : null}
              </div>
            </article>
          );
        })}
      </div>

      {trailer ? (
        <div role="dialog" aria-modal="true" aria-label={trailer.title} className="fixed inset-0 z-[90] grid place-items-center bg-void/95 p-4" onClick={() => setTrailer(null)}>
          <div className="w-full max-w-[min(1200px,92vw)]" onClick={(e) => e.stopPropagation()}>
            <div className="mb-3 flex items-center justify-between">
              <p className="t-micro text-sand">{trailer.title}</p>
              <button type="button" className="btn-line !py-2" onClick={() => setTrailer(null)} autoFocus>
                {dict.a11y.close} ✕
              </button>
            </div>
            <div className="aspect-video w-full border border-bone/20 bg-black">
              <iframe
                className="h-full w-full"
                src={`https://www.youtube-nocookie.com/embed/${trailer.id}?autoplay=1&rel=0&modestbranding=1`}
                title={trailer.title}
                allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
              />
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
