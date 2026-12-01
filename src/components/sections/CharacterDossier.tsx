"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/animations/gsap";
import { useBundle } from "@/components/experience/ContentContext";
import { FilmImageCredit } from "@/components/ui/FilmImageCredit";
import { Photo } from "@/components/ui/Photo";
import { CanonBadge } from "@/components/ui/CanonBadge";
import { SpoilerGate } from "@/components/ui/SpoilerGate";
import { RichText } from "@/components/ui/RichText";
import { PORTRAITS } from "@/config/portraits";
import { useI18n } from "@/i18n/I18nProvider";
import { getCommons, getFilmImage } from "@/lib/assets";
import { useExperience } from "@/stores/experience";
import { Modal } from "@/components/ui/Modal";
import { useSettings } from "@/stores/settings";
import type { CSSProperties } from "react";

/** Full-screen character file: palette, portrait and the spoiler-gated story, with prev/next navigation. */
export function CharacterDossier() {
  const { characters, factions, planets, films } = useBundle();
  const { dict, lang } = useI18n();
  const id = useExperience((s) => s.character);
  const setCharacter = useExperience((s) => s.setCharacter);
  const root = useRef<HTMLDivElement>(null);
  const reducedMotion = useExperience((s) => s.reducedMotion);
  const reducedEffects = useSettings((s) => s.reducedEffects);
  const calm = reducedMotion || reducedEffects;
  const character = characters.find((c) => c.id === id) ?? null;
  const index = character ? characters.indexOf(character) : -1;

  useEffect(() => {
    if (!id || !root.current) return;
    root.current.querySelector<HTMLElement>("[data-d-scroll]")?.scrollTo({ top: 0 });
    if (calm) return;
    const tween = gsap.fromTo(root.current.querySelector("[data-d-body]"), { opacity: 0 }, { opacity: 1, duration: 0.3 });
    return () => void tween.revert();
  }, [id, calm]);

  if (!character) return null;
  const faction = factions.find((f) => f.id === character.faction);
  const home = planets.find((p) => p.id === character.homeworld);
  const portrait = PORTRAITS[character.id];
  const asset = getCommons(portrait);
  const filmImage = getFilmImage(portrait);
  const style = { ["--bg" as string]: character.palette.bg, ["--ink" as string]: character.palette.ink, ["--accent" as string]: character.palette.accent, background: character.palette.bg } as CSSProperties;
  const go = (delta: number) => setCharacter(characters[(index + delta + characters.length) % characters.length]!.id);

  return (
    <Modal
      aria-labelledby="dossier-name"
      onDismiss={() => setCharacter(null)}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault();
          go(event.key === "ArrowLeft" ? -1 : 1);
        }
      }}
      className="dune-modal themed overflow-hidden"
      style={style}
    >
      <div ref={root} className="grid h-full lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div className="relative hidden lg:block">
          <Photo id={portrait} alt={filmImage?.description[lang] ?? `${character.name} — ${character.actor}`} sizes="42vw" maxFallback={1440} focal={asset?.focal} />
          <div className="absolute inset-0 mix-blend-multiply" style={{ background: character.palette.bg, opacity: filmImage ? 0.14 : 0.4 }} aria-hidden />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[color:var(--bg)]" aria-hidden />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" aria-hidden />
          <p className="t-micro absolute bottom-6 left-6 text-bone/60">
            {dict.characters.photo}: {character.actor}
            {filmImage ? <> · <FilmImageCredit image={filmImage} /></> : asset ? ` · © ${asset.author} · ${asset.license}` : ""}
          </p>
        </div>

        <div data-d-scroll className="relative h-full overflow-y-auto px-[var(--gutter)] pb-24 pt-[calc(var(--header-h)+1rem)]">
          <div data-d-body className="mx-auto max-w-[56rem]">
            <div data-d-in className="flex flex-wrap items-center justify-between gap-4">
              <p className="t-micro text-[color:var(--accent)]">
                {String(index + 1).padStart(2, "0")} / {String(characters.length).padStart(2, "0")} · {faction?.name}
              </p>
              <div className="flex items-center gap-5">
                <button type="button" className="btn-ghost" onClick={() => go(-1)} aria-label={dict.a11y.previous}>
                  ←
                </button>
                <button type="button" className="btn-ghost" onClick={() => go(1)} aria-label={dict.a11y.next}>
                  →
                </button>
                <button type="button" className="btn-line !py-2" onClick={() => setCharacter(null)} autoFocus>
                  {dict.a11y.close} ✕
                </button>
              </div>
            </div>

            <h3 id="dossier-name" data-d-in className="t-display mt-10 !text-[clamp(2.2rem,5.6vw,5.4rem)]">
              {character.name}
            </h3>
            <p data-d-in className="t-lead mt-4 text-[color:var(--accent)]">
              {character.epithet}
            </p>

            <dl data-d-in className="mt-10 grid grid-cols-2 gap-y-5 border-y border-[color:var(--line)] py-6 sm:grid-cols-4">
              <div>
                <dt className="t-micro text-[color:var(--muted)]">{dict.characters.playedBy}</dt>
                <dd className="mt-1 text-sm">{character.actor}</dd>
              </div>
              <div>
                <dt className="t-micro text-[color:var(--muted)]">{dict.characters.faction}</dt>
                <dd className="mt-1 text-sm">{faction?.name}</dd>
              </div>
              <div>
                <dt className="t-micro text-[color:var(--muted)]">{dict.characters.homeworld}</dt>
                <dd className="mt-1 text-sm">{home?.name ?? "—"}</dd>
              </div>
              <div>
                <dt className="t-micro text-[color:var(--muted)]">{dict.characters.appearsIn}</dt>
                <dd className="mt-1 text-sm">{character.films.map((fid) => films.find((f) => f.id === fid)?.localTitle ?? fid).join(" · ")}</dd>
              </div>
            </dl>

            <p data-d-in className="t-lead mt-10 text-[color:var(--ink)]">
              {character.summary}
            </p>

            <h4 data-d-in className="t-heading mt-14 text-[color:var(--accent)]">
              {dict.characters.history}
            </h4>
            <div className="mt-6 space-y-6">
              {character.history.map((p, i) => (
                <div key={i} data-d-in>
                  <SpoilerGate level={p.spoiler}>
                    <p className="t-body !text-[color:var(--ink)]/80">
                      <RichText text={p.text} />
                    </p>
                    <div className="mt-2">
                      <CanonBadge canon={p.canon} />
                    </div>
                  </SpoilerGate>
                </div>
              ))}
            </div>

            <h4 data-d-in className="t-heading mt-14 text-[color:var(--accent)]">
              {dict.characters.motivations}
            </h4>
            <div data-d-in className="mt-6">
              <SpoilerGate level={character.motivations.spoiler}>
                <p className="t-body !text-[color:var(--ink)]/80">{character.motivations.text}</p>
              </SpoilerGate>
            </div>

            <h4 data-d-in className="t-heading mt-14 text-[color:var(--accent)]">
              {dict.characters.relations}
            </h4>
            <ul data-d-in className="mt-6 grid gap-px border border-[color:var(--line)] sm:grid-cols-2">
              {character.relations.map((r) => {
                const other = characters.find((c) => c.id === r.id);
                return (
                  <li key={r.id} className="bg-[color:var(--bg)]">
                    <SpoilerGate level={r.spoiler} lines={1} className="m-2">
                      <button type="button" className="group flex w-full items-baseline justify-between gap-4 p-4 text-left" onClick={() => setCharacter(r.id)}>
                        <span className="text-sm">{other?.name ?? r.id}</span>
                        <span className="t-micro text-[color:var(--accent)] transition-transform group-hover:translate-x-1">{r.label}</span>
                      </button>
                    </SpoilerGate>
                  </li>
                );
              })}
            </ul>

            <h4 data-d-in className="t-heading mt-14 text-[color:var(--accent)]">
              {dict.characters.significance}
            </h4>
            <div data-d-in className="mt-6">
              <SpoilerGate level={character.significance.spoiler}>
                <p className="t-body !text-[color:var(--ink)]/80">{character.significance.text}</p>
              </SpoilerGate>
            </div>

            {character.filmVsBook ? (
              <div data-d-in className="mt-14 border-l border-[color:var(--accent)] pl-6">
                <h4 className="t-heading text-[color:var(--accent)]">{dict.characters.filmVsBook}</h4>
                <div className="mt-4">
                  <SpoilerGate level={character.filmVsBook.spoiler}>
                    <p className="t-body !text-[color:var(--ink)]/80">{character.filmVsBook.text}</p>
                  </SpoilerGate>
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </Modal>
  );
}
