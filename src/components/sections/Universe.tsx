"use client";

import { Photo } from "@/components/ui/Photo";
import { ChapterMark } from "@/components/ui/ChapterMark";
import { CanonBadge } from "@/components/ui/CanonBadge";
import { MapDecor } from "@/components/ui/MapDecor";
import { RichText } from "@/components/ui/RichText";
import { useBundle } from "@/components/experience/ContentContext";
import { useGsap } from "@/hooks/useGsap";
import { useI18n } from "@/i18n/I18nProvider";
import { getCommons } from "@/lib/assets";
import { parallax, revealImage, revealLines, scrubWords } from "@/animations/reveal";
import { AnchorButton } from "@/components/ui/AnchorButton";
import { PLANET_ORDER } from "@/config/arrakis-map";
import { useExperience } from "@/stores/experience";
import { scrollToTarget } from "@/services/scroller";

/** Chapter tones: the light of the backdrop shifts as the narrative moves from politics to spice to faith. */
const TONES: Record<string, string> = {
  imperium: "rgb(169 139 85 / 0.16)",
  landsraad: "rgb(169 139 85 / 0.14)",
  "great-houses": "rgb(99 142 181 / 0.12)",
  "butlerian-jihad": "rgb(8 8 7 / 0.4)",
  arrakis: "rgb(206 113 56 / 0.2)",
  melange: "rgb(206 113 56 / 0.26)",
  guild: "rgb(99 142 181 / 0.2)",
  "bene-gesserit": "rgb(56 40 30 / 0.4)",
  fremen: "rgb(99 142 181 / 0.16)",
  "power-web": "rgb(206 113 56 / 0.16)",
};

export function Universe() {
  const { universe, planets } = useBundle();
  const { dict, lang } = useI18n();
  const section = useExperience((s) => s.activeSection);

  const root = useGsap<HTMLElement>(({ gsap, ScrollTrigger, reduced }, el) => {
    if (reduced) return;
    revealLines(el.querySelector("[data-uni-title]")!, { start: "top 90%" });
    scrubWords(el.querySelector("[data-uni-intro]")!, { start: "top 80%", end: "bottom 50%" });

    el.querySelectorAll<HTMLElement>("[data-chapter]").forEach((chapter) => {
      const id = chapter.dataset.chapter!;
      const num = chapter.querySelector("[data-num]");
      const frame = chapter.querySelector("[data-frame]");
      const decor = chapter.querySelector("[data-decor]");
      chapter.querySelectorAll("[data-lines]").forEach((n) => revealLines(n, { start: "top 88%" }));
      gsap.from(chapter.querySelectorAll("[data-fade]"), { opacity: 0, y: 28, duration: 1.4, stagger: 0.12, delay: 0.25, scrollTrigger: { trigger: chapter, start: "top 70%" } });
      if (num) gsap.fromTo(num, { yPercent: 18, opacity: 0.3 }, { yPercent: -18, opacity: 1, ease: "none", scrollTrigger: { trigger: chapter, start: "top bottom", end: "bottom top", scrub: true } });
      if (frame) {
        revealImage(frame, frame.querySelector("img"), { from: "bottom", start: "top 80%" });
        parallax(frame.parentElement!, 40, chapter);
      }
      if (decor) gsap.fromTo(decor, { rotate: -20, opacity: 0 }, { rotate: 20, opacity: 1, ease: "none", scrollTrigger: { trigger: chapter, start: "top 90%", end: "bottom 10%", scrub: true } });
      ScrollTrigger.create({
        trigger: chapter,
        start: "top 55%",
        end: "bottom 55%",
        onToggle: (self) => self.isActive && gsap.to(el.querySelector("[data-tone]"), { backgroundColor: TONES[id] ?? "transparent", duration: 1.6, ease: "power2.out" }),
      });
    });

    gsap.from(el.querySelectorAll("[data-gloss]"), { opacity: 0, y: 30, duration: 1.2, stagger: 0.06, scrollTrigger: { trigger: "[data-glossary]", start: "top 80%" } });
  });

  return (
    <section id="universe" data-section="universe" ref={root} aria-labelledby="universe-title" className="relative">
      <div data-tone className="pointer-events-none absolute inset-0" style={{ backgroundColor: "transparent" }} aria-hidden />

      {/* intro */}
      <div className="relative flex min-h-svh flex-col justify-center px-[var(--gutter)] py-[18vh]">
        <ChapterMark numeral="01" kicker={dict.universe.kicker} coords="IMPERIUM" className="text-bone/80" />
        <h2 id="universe-title" data-uni-title className="t-display mt-8 max-w-[14ch]">
          {dict.universe.title}
        </h2>
        <p data-uni-intro className="t-lead mt-12 max-w-[34ch] text-bone md:ml-[22vw] md:max-w-[28ch]">
          {universe.intro}
        </p>
        {PLANET_ORDER.map((id, i) => {
          const planet = planets.find((p) => p.id === id);
          return (
            <AnchorButton
              key={id}
              anchor={`planet-${id}`}
              enabled={section === "universe"}
              onActivate={() => {
                useExperience.getState().setPlanet(id);
                scrollToTarget('[data-section="arrakis"]', { duration: 2.8 });
              }}
              label={`${dict.arrakis.travelTo} ${planet?.name ?? id}`}
              className="-translate-x-1/2"
            >
              <span className="t-micro flex -translate-x-1/2 flex-col items-center gap-2 whitespace-nowrap text-sand">
                <span className="text-bone">{planet?.name}</span>
                <span className="h-5 w-px bg-sand/60" />
                <span className="text-[0.5rem] opacity-60">0{i + 1}</span>
              </span>
            </AnchorButton>
          );
        })}
      </div>

      {/* chapters */}
      {universe.chapters.map((chapter, i) => {
        const right = i % 2 === 1;
        const asset = getCommons(chapter.image);
        return (
          <article key={chapter.id} data-chapter={chapter.id} className="relative flex min-h-[110svh] items-center px-[var(--gutter)] py-[12vh]" aria-labelledby={`uni-${chapter.id}`}>
            <div data-decor className="pointer-events-none absolute top-1/2 hidden h-[min(80vh,46vw)] -translate-y-1/2 text-sand/35 md:block" style={right ? { left: "-4vw" } : { right: "-4vw" }} aria-hidden>
              <MapDecor className="h-full w-auto" label={`${String(i + 1).padStart(2, "0")} / ${String(universe.chapters.length).padStart(2, "0")}`} />
            </div>
            <div data-num className="pointer-events-none absolute top-[10vh] select-none font-display text-[clamp(7rem,26vw,24rem)] leading-none text-transparent [-webkit-text-stroke:1px_rgb(232_217_190_/_0.16)]" style={right ? { right: "var(--gutter)" } : { left: "var(--gutter)" }} aria-hidden>
              {String(i + 1).padStart(2, "0")}
            </div>

            <div className={`relative grid w-full items-center gap-10 lg:grid-cols-12 ${right ? "" : ""}`}>
              <div className={`${right ? "lg:order-2 lg:col-start-7 lg:col-span-5" : "lg:col-span-5"} relative z-10`}>
                <p data-fade className="t-kicker text-spice">
                  {chapter.kicker}
                </p>
                <h3 id={`uni-${chapter.id}`} data-lines className="t-title mt-5 max-w-[12ch]">
                  {chapter.title}
                </h3>
                <p data-lines className="t-body mt-8 max-w-[52ch] !text-bone/80">
                  <RichText text={chapter.body} />
                </p>
                {chapter.aside ? (
                  <aside data-fade className="mt-8 max-w-[46ch] border-l border-spice/60 pl-5">
                    <p className="t-micro mb-2 text-sand/70">{dict.canon[chapter.canon]}</p>
                    <p className="text-sm leading-relaxed text-bone/65">{chapter.aside}</p>
                  </aside>
                ) : (
                  <div data-fade className="mt-8">
                    <CanonBadge canon={chapter.canon} />
                  </div>
                )}
              </div>

              {asset ? (
                <figure className={`${right ? "lg:order-1 lg:col-span-6 lg:col-start-1" : "lg:col-span-6 lg:col-start-7"} relative`}>
                  <div data-frame className="duotone aspect-[4/5] w-full overflow-hidden sm:aspect-[16/11]" style={{ ["--duo-dark" as string]: "#1a120c", ["--duo-light" as string]: "#c9a273" }}>
                    <Photo id={chapter.image!} alt={asset.description[lang]} sizes="(min-width:1024px) 50vw, 100vw" />
                  </div>
                  <figcaption className="t-micro mt-3 flex flex-wrap justify-between gap-2 text-bone/50">
                    <span>{dict.universe.imageCredit} · {asset.description[lang]}</span>
                    <span>
                      {asset.author} · {asset.license}
                    </span>
                  </figcaption>
                </figure>
              ) : null}
            </div>
          </article>
        );
      })}

      {/* glossary */}
      <div data-glossary className="relative px-[var(--gutter)] pb-[16vh] pt-[8vh]">
        <div className="hairline mb-10 opacity-60" />
        <h3 className="t-heading mb-10 text-sand">{dict.universe.glossaryTitle}</h3>
        <dl className="grid gap-x-16 gap-y-0 md:grid-cols-2">
          {universe.glossary.map((g) => (
            <div key={g.term} data-gloss className="grid grid-cols-[minmax(7rem,10rem)_1fr] gap-6 border-t border-bone/10 py-5">
              <dt className="t-heading !text-[0.82rem] text-spice">{g.term}</dt>
              <dd className="text-sm leading-relaxed text-bone/70">{g.definition}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
