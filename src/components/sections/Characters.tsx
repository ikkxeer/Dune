"use client";

import { useBundle } from "@/components/experience/ContentContext";
import { FilmImageCredit } from "@/components/ui/FilmImageCredit";
import { Photo } from "@/components/ui/Photo";
import { ChapterMark } from "@/components/ui/ChapterMark";
import { SpoilerSelector } from "@/components/ui/SpoilerSelector";
import { CharacterDossier } from "./CharacterDossier";
import { PORTRAITS } from "@/config/portraits";
import { useGsap } from "@/hooks/useGsap";
import { useCinematicDesktop } from "@/hooks/useMedia";
import { useI18n } from "@/i18n/I18nProvider";
import { useExperience } from "@/stores/experience";
import { revealLines } from "@/animations/reveal";
import { getCommons, getFilmImage } from "@/lib/assets";
import type { CSSProperties } from "react";
import type { Mood } from "@/content/types";

/** Each mood gets its own treatment of the same portrait, so the gallery never repeats a poster. */
const MOOD_IMAGE: Record<Mood, string> = {
  desert: "sepia(0.35) saturate(0.9) contrast(1.08) brightness(0.9)",
  fremen: "sepia(0.2) saturate(0.7) contrast(1.1) brightness(0.88) hue-rotate(-8deg)",
  sisterhood: "grayscale(1) contrast(1.25) brightness(0.8)",
  ocean: "grayscale(0.85) contrast(1.1) brightness(0.88) sepia(0.15) hue-rotate(150deg)",
  industrial: "grayscale(1) contrast(1.55) brightness(0.72)",
  imperial: "sepia(0.55) saturate(1.1) contrast(1.05) brightness(0.85)",
};

export function Characters() {
  const { characters, factions } = useBundle();
  const { dict, lang } = useI18n();
  const desktop = useCinematicDesktop();
  const setCharacter = useExperience((s) => s.setCharacter);

  const root = useGsap<HTMLElement>(
    ({ gsap, reduced }, el) => {
      const track = el.querySelector<HTMLElement>("[data-track]")!;
      if (reduced) return;
      revealLines(el.querySelector("[data-ch-title]")!, { start: "top 90%" });

      if (desktop) {
        const dist = () => Math.max(0, track.scrollWidth - window.innerWidth);
        const move = gsap.to(track, {
          x: () => -dist(),
          ease: "none",
          scrollTrigger: { trigger: el.querySelector("[data-stage]"), start: "top top", end: () => `+=${dist()}`, pin: true, scrub: 0.7, invalidateOnRefresh: true, anticipatePin: 1, refreshPriority: 5 },
        });
        el.querySelectorAll<HTMLElement>("[data-poster]").forEach((poster) => {
          const cfg = { trigger: poster, containerAnimation: move, scrub: true, start: "left right", end: "right left" } as const;
          gsap.fromTo(poster.querySelector("[data-bg-name]"), { x: 220 }, { x: -220, ease: "none", scrollTrigger: cfg });
          gsap.fromTo(poster.querySelector("[data-portrait]"), { x: 90 }, { x: -90, ease: "none", scrollTrigger: cfg });
          gsap.fromTo(poster.querySelector("[data-fg]"), { x: 40 }, { x: -40, ease: "none", scrollTrigger: cfg });
          gsap.fromTo(
            poster.querySelector("[data-frame]"),
            { clipPath: "inset(0% 100% 0% 0%)" },
            { clipPath: "inset(0% 0% 0% 0%)", ease: "veil", duration: 1.4, scrollTrigger: { trigger: poster, containerAnimation: move, start: "left 85%", toggleActions: "play none none reverse" } },
          );
          gsap.from(poster.querySelectorAll("[data-pin]"), { opacity: 0, y: 30, duration: 1.2, stagger: 0.08, ease: "cine", scrollTrigger: { trigger: poster, containerAnimation: move, start: "left 70%", toggleActions: "play none none reverse" } });
        });
      } else {
        el.querySelectorAll<HTMLElement>("[data-poster]").forEach((poster) => {
          gsap.fromTo(poster.querySelector("[data-frame]"), { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.5, ease: "veil", scrollTrigger: { trigger: poster, start: "top 75%" } });
          gsap.from(poster.querySelectorAll("[data-pin]"), { opacity: 0, y: 30, duration: 1.2, stagger: 0.08, scrollTrigger: { trigger: poster, start: "top 60%" } });
        });
      }
    },
    [desktop],
  );

  return (
    <section id="characters" data-section="characters" ref={root} aria-labelledby="characters-title" className="relative z-10 bg-void">
      <div data-stage className={desktop ? "relative h-svh overflow-hidden" : "relative"}>
        <div data-track className={desktop ? "flex h-full w-max items-stretch" : "flex flex-col"}>
          {/* intro panel */}
          <div className={`relative flex shrink-0 flex-col justify-end ${desktop ? "h-full w-[min(62vw,980px)] pb-[12vh] pl-[var(--gutter)] pr-[6vw] pt-[calc(var(--header-h)+2rem)]" : "px-[var(--gutter)] py-[16vh]"}`}>
            <div className="pointer-events-none absolute inset-0 tech-grid opacity-30" aria-hidden />
            <ChapterMark numeral="03" kicker={dict.characters.kicker} coords="DRAMATIS PERSONAE" className="text-bone/80" />
            <h2 id="characters-title" data-ch-title className="t-display mt-8 max-w-[10ch]">
              {dict.characters.title}
            </h2>
            <p className="t-lead mt-10 max-w-[30ch] text-sand">{dict.characters.intro}</p>
            <div className="mt-10">
              <SpoilerSelector />
            </div>
            {desktop ? <p className="t-micro mt-10 flex items-center gap-4 text-bone/50">
              <span className="h-px w-16 bg-bone/30" aria-hidden />
              {dict.characters.drag} →
            </p> : null}
          </div>

          {characters.map((c, i) => {
            const faction = factions.find((f) => f.id === c.faction);
            const portrait = PORTRAITS[c.id];
            const asset = getCommons(portrait);
            const filmImage = getFilmImage(portrait);
            const flip = i % 2 === 1;
            const [first, ...rest] = c.name.split(" ");
            const industrial = c.mood === "industrial";
            const style = { ["--bg" as string]: c.palette.bg, ["--ink" as string]: c.palette.ink, ["--accent" as string]: c.palette.accent, background: c.palette.bg } as CSSProperties;
            return (
              <article
                key={c.id}
                data-poster
                data-mood={c.mood}
                aria-labelledby={`char-${c.id}`}
                className={`themed relative isolate shrink-0 overflow-hidden ${desktop ? "h-full w-[min(86vw,1180px)]" : "min-h-[92svh] w-full"}`}
                style={style}
              >
                {/* background name, stroked */}
                <p
                  data-bg-name
                  aria-hidden
                  className={`pointer-events-none absolute select-none whitespace-nowrap font-display leading-none text-transparent ${industrial ? "uppercase tracking-[-0.02em]" : "tracking-[0.04em]"} ${flip ? "bottom-[6%] left-[-6%]" : "bottom-[6%] right-[-6%]"}`}
                  style={{ fontSize: desktop ? "clamp(9rem,24vw,26rem)" : "34vw", WebkitTextStroke: `1px color-mix(in oklab, ${c.palette.accent} 40%, transparent)` }}
                >
                  {first}
                </p>

                <div className={`relative grid h-full ${desktop ? "grid-cols-12 items-end px-[3vw] pb-[10vh] pt-[calc(var(--header-h)+1rem)]" : "gap-8 px-[var(--gutter)] py-[10vh]"}`}>
                  {/* portrait */}
                  <div data-portrait className={`${desktop ? `col-span-5 self-stretch ${flip ? "order-2 col-start-8" : "col-start-1"}` : ""} relative`}>
                    <div data-frame className={`relative h-full min-h-[22rem] overflow-hidden ${industrial ? "[clip-path:polygon(0_0,100%_0,100%_92%,88%_100%,0_100%)]" : ""}`}>
                      <Photo id={portrait} alt={filmImage?.description[lang] ?? `${c.name} — ${dict.characters.photo}: ${c.actor}`} sizes="(min-width:1024px) 35vw, 100vw" className={filmImage ? "absolute inset-0 block" : undefined} imgClassName="h-full w-full object-cover" focal={asset?.focal} />
                      <div className="absolute inset-0 mix-blend-multiply" style={{ background: c.palette.bg, opacity: filmImage ? 0.14 : 0.45 }} aria-hidden />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" aria-hidden />
                      <style>{`[data-poster][data-mood="${c.mood}"] picture img{filter:${MOOD_IMAGE[c.mood]}}`}</style>
                    </div>
                    {filmImage || asset ? (
                      <p data-pin className="t-micro absolute -bottom-6 left-0 whitespace-nowrap text-[0.5rem] text-bone/40 max-lg:static max-lg:mt-2">
                        {filmImage ? <FilmImageCredit image={filmImage} /> : asset && <>© {asset.author} · {asset.license}</>}
                      </p>
                    ) : null}
                    <p className="t-micro absolute left-3 top-3 text-bone/80 mix-blend-difference">
                      {String(i + 1).padStart(2, "0")} / {String(characters.length).padStart(2, "0")}
                    </p>
                  </div>

                  {/* copy */}
                  <div data-fg className={`${desktop ? `col-span-6 self-end ${flip ? "order-1 col-start-1" : "col-start-7"}` : ""} relative z-10`}>
                    <p data-pin className="t-kicker text-[color:var(--accent)]">
                      {faction?.name ?? c.faction}
                    </p>
                    <h3 id={`char-${c.id}`} data-pin className={`mt-4 font-display uppercase leading-[0.95] ${industrial ? "tracking-[0.02em]" : "tracking-[0.07em]"}`} style={{ fontSize: desktop ? "clamp(2rem,4.4vw,5rem)" : "2.4rem" }}>
                      {first}
                      <span className="block">{rest.join(" ")}</span>
                    </h3>
                    <p data-pin className="t-lead mt-5 max-w-[24ch] text-[color:var(--ink)]/80">
                      {c.epithet}
                    </p>
                    <p data-pin className="t-body mt-6 max-w-[46ch] !text-[color:var(--ink)]/70">
                      {c.summary}
                    </p>
                    <p data-pin className="t-micro mt-6 text-[color:var(--ink)]/55">
                      {lang === "es" && c.id === "chani" ? dict.characters.playedByF : dict.characters.playedBy} · <span className="text-[color:var(--ink)]">{c.actor}</span>
                    </p>
                    <button data-pin type="button" className="btn-line mt-8" onClick={() => setCharacter(c.id)} data-cursor="open" aria-haspopup="dialog">
                      {dict.characters.open} →
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
          <div className={desktop ? "w-[10vw] shrink-0" : "h-8"} aria-hidden />
        </div>
      </div>
      <CharacterDossier />
    </section>
  );
}
