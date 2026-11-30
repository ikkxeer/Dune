"use client";

import { useRef } from "react";
import { Wordmark } from "@/components/ui/Wordmark";
import { AnchorButton } from "@/components/ui/AnchorButton";
import { useGsap } from "@/hooks/useGsap";
import { useUnlock } from "@/hooks/useSecrets";
import { useI18n } from "@/i18n/I18nProvider";
import { useExperience } from "@/stores/experience";
import { scrollToTarget } from "@/services/scroller";
import { getAudio } from "@/services/audio/engine";
import { useSettings } from "@/stores/settings";

/** Welcome to Arrakis: a 100% viewport pinned stage; scrolling dives the camera into the erg. */
export function Hero() {
  const { dict, lang } = useI18n();
  const introDone = useExperience((s) => s.introDone);
  const unlock = useUnlock();
  const stage = useRef<HTMLDivElement>(null);

  const root = useGsap<HTMLElement>(
    ({ gsap, reduced }, el) => {
      const glyphs = el.querySelectorAll<SVGPathElement>("[data-glyph]");
      const lines = el.querySelectorAll<HTMLElement>("[data-hero-line]");
      if (!introDone) {
        gsap.set(glyphs, { yPercent: 105 });
        gsap.set(lines, { opacity: 0, y: 16 });
        gsap.set("[data-hero-rule]", { scaleX: 0 });
        return;
      }
      if (reduced) {
        gsap.set(glyphs, { yPercent: 0 });
        gsap.set(lines, { opacity: 1, y: 0 });
        gsap.set("[data-hero-rule]", { scaleX: 1 });
      } else {
        const tl = gsap.timeline({ delay: 0.9 });
        tl.to(glyphs, { yPercent: 0, duration: 2.1, stagger: 0.14, ease: "cine" })
          .to("[data-hero-rule]", { scaleX: 1, duration: 2, ease: "veil" }, 0.3)
          .to(lines, { opacity: 1, y: 0, duration: 1.6, stagger: 0.18, ease: "cine" }, 0.9);
      }
      if (reduced) return;
      /* scroll dive: the title swells, spreads and fades; the camera (driven by the same progress) descends */
      const scrub = { trigger: el, start: "top top", end: "bottom bottom", scrub: 0.6 } as const;
      gsap.to("[data-hero-mark]", { scale: 1.55, opacity: 0, filter: "blur(10px)", transformOrigin: "20% 80%", ease: "none", scrollTrigger: { ...scrub, end: "55% bottom" } });
      gsap.to(glyphs, { x: (i) => (i - 1.5) * 38, ease: "none", scrollTrigger: { ...scrub, end: "55% bottom" } });
      gsap.to("[data-hero-copy]", { opacity: 0, y: -40, ease: "none", scrollTrigger: { ...scrub, end: "35% bottom" } });
      gsap.to("[data-hero-top]", { opacity: 0, ease: "none", scrollTrigger: { ...scrub, end: "30% bottom" } });
      gsap.to("[data-hero-cue]", { opacity: 0, ease: "none", scrollTrigger: { ...scrub, end: "12% bottom" } });
    },
    [introDone],
  );

  const toStorm = () => {
    useExperience.getState().triggerStorm(9000);
    if (useSettings.getState().sound) getAudio().whoosh(3.2, 1800);
    unlock("storm");
  };

  return (
    <section id="home" data-section="home" ref={root} aria-label="DUNE" className="relative h-[260svh]">
      <div ref={stage} className="sticky top-0 h-svh overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,rgb(8_8_7/0.6),transparent_26%,transparent_48%,rgb(8_8_7/0.82))] max-sm:bg-[linear-gradient(to_bottom,rgb(8_8_7/0.6),transparent_26%,rgb(8_8_7/0.35)_55%,rgb(8_8_7/0.88))]" aria-hidden />
        <div data-hero-top className="pointer-events-none absolute inset-x-[var(--gutter)] top-[calc(var(--header-h)+0.5rem)] flex items-start justify-between">
          <p data-hero-line className="t-micro text-bone/60">
            {dict.hero.marker}
          </p>
          <p data-hero-line className="t-micro hidden text-right text-bone/60 sm:block">
            00° 00′ N · ERG SEPTENTRIONAL
            <br />
            CANOPUS III
          </p>
        </div>

        <div className="absolute inset-x-[var(--gutter)] bottom-[clamp(5.5rem,17vh,12rem)]">
          <p data-hero-line className="t-kicker mb-5 text-spice [text-shadow:0_0_14px_rgb(8_8_7/0.85)] sm:mb-7">
            {dict.hero.tagline}
          </p>
          <div data-hero-mark className="overflow-hidden">
            <h1 className="sr-only">DUNE — {dict.hero.subtitle}</h1>
            <div className="overflow-hidden pb-[0.6vw]">
              <Wordmark className="w-[min(66vw,900px)] min-w-[17rem] text-bone" />
            </div>
          </div>
          <div className="mt-5 flex items-center gap-5 sm:mt-8">
            <div data-hero-rule className="hairline h-px w-[clamp(3rem,12vw,10rem)] origin-left bg-spice" />
            <p data-hero-line className="t-kicker text-bone/85">
              {dict.hero.subtitle}
            </p>
          </div>
        </div>

        <p data-hero-copy data-hero-line className="t-body absolute bottom-[clamp(5.5rem,17vh,12rem)] right-[var(--gutter)] hidden max-w-[24ch] text-right !text-bone/70 xl:block">
          {dict.hero.intro}
        </p>

        <button
          type="button"
          data-hero-cue
          data-hero-line
          onClick={() => scrollToTarget('[data-section="universe"]', { duration: 3 })}
          className="absolute bottom-6 left-1/2 flex -translate-x-1/2 flex-col items-center gap-3 text-bone/70 hover:text-bone sm:bottom-8"
          data-cursor="hover"
        >
          <span className="t-micro">{dict.hero.scroll}</span>
          <span className="relative block h-12 w-px overflow-hidden bg-bone/20" aria-hidden>
            <span className="absolute inset-x-0 top-0 h-1/2 animate-[cue_2.2s_var(--ease-drift)_infinite] bg-spice" />
          </span>
        </button>

        <AnchorButton anchor="sun" onActivate={toStorm} label={lang === "es" ? "Sol de Arrakis" : "Sun of Arrakis"} enabled={introDone} className="-ml-6 -mt-6 h-12 w-12 rounded-full" />
      </div>
    </section>
  );
}
