"use client";

import { useEffect } from "react";
import { SplitText } from "@/animations/gsap";
import { useBundle } from "@/components/experience/ContentContext";
import { CanonBadge } from "@/components/ui/CanonBadge";
import { ChapterMark } from "@/components/ui/ChapterMark";
import { RichText } from "@/components/ui/RichText";
import { SpoilerGate } from "@/components/ui/SpoilerGate";
import { useGsap } from "@/hooks/useGsap";
import { useUnlock } from "@/hooks/useSecrets";
import { useI18n } from "@/i18n/I18nProvider";
import { useExperience } from "@/stores/experience";

/** The spice is told as a sequence of single statements; each one assembles out of drifting grains. */
export function Spice() {
  const { spice } = useBundle();
  const { dict } = useI18n();
  const unlock = useUnlock();
  const vision = useExperience((s) => s.spiceVision);
  const section = useExperience((s) => s.activeSection);
  const steps = spice.chapters.length + 2;

  const root = useGsap<HTMLElement>(({ gsap: g, ScrollTrigger, reduced }, el) => {
    const track = el.querySelector<HTMLElement>("[data-scene-track]")!;
    const items = el.querySelectorAll<HTMLElement>("[data-step]");
    if (reduced) {
      // No tweening: each statement simply switches on while the reader is inside its window.
      g.set(items, { opacity: 0 });
      items.forEach((item, i) => {
        ScrollTrigger.create({
          trigger: track,
          start: () => `top+=${(i / steps) * (track.clientHeight - innerHeight)} top`,
          end: () => `top+=${((i + 1) / steps) * (track.clientHeight - innerHeight)} top`,
          onToggle: (self) => g.set(item, { opacity: self.isActive ? 1 : 0 }),
        });
      });
      return;
    }
    g.set(items, { opacity: 0 });
    items.forEach((item, i) => {
      const a = i / steps;
      const b = (i + 1) / steps;
      const title = item.querySelector<HTMLElement>("[data-s-title]");
      const rest = item.querySelectorAll("[data-s-rest]");
      const tl = g.timeline({
        scrollTrigger: { trigger: track, start: () => `top+=${a * (track.clientHeight - innerHeight)} top`, end: () => `top+=${b * (track.clientHeight - innerHeight)} top`, scrub: 0.4 },
      });
      tl.set(item, { opacity: 1 }, 0);
      if (title) {
        const split = SplitText.create(title, { type: "words,chars", wordsClass: "inline-block" });
        tl.from(split.chars, { x: () => g.utils.random(-120, 120), y: () => g.utils.random(-80, 80), opacity: 0, filter: "blur(10px)", stagger: { each: 0.012, from: "random" }, ease: "power2.out", duration: 0.35 }, 0);
      }
      tl.from(rest, { opacity: 0, y: 30, stagger: 0.05, duration: 0.25, ease: "power2.out" }, 0.12);
      if (i < items.length - 1) tl.to(item, { opacity: 0, y: -40, filter: "blur(8px)", duration: 0.2, ease: "power2.in" }, 0.82);
    });
  });

  /* gaze long enough and the eyes change */
  useEffect(() => {
    if (section !== "spice") {
      if (useExperience.getState().spiceVision && !useExperience.getState().secrets.includes("spice-vision")) useExperience.getState().setSpiceVision(false);
      return;
    }
    const id = window.setTimeout(() => {
      if (unlock("spice-vision")) useExperience.getState().setSpiceVision(true);
    }, 22000);
    return () => window.clearTimeout(id);
  }, [section, unlock]);

  return (
    <section id="spice" data-section="spice" ref={root} aria-labelledby="spice-title" className="relative">
      <div data-scene-track className="relative h-[760svh]">
        <div className="sticky top-0 h-svh overflow-hidden">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_70%_at_20%_60%,rgb(8_8_7/0.55),transparent),linear-gradient(to_bottom,rgb(8_8_7/0.45),transparent_25%,transparent_70%,rgb(8_8_7/0.6))]" aria-hidden />

          <div className="absolute inset-x-[var(--gutter)] top-[calc(var(--header-h)+0.5rem)] flex items-start justify-between gap-8">
            <div>
              <ChapterMark numeral="07" kicker={dict.spice.kicker} coords="MELANGE" className="text-bone/80" />
              <h2 id="spice-title" className="sr-only">
                {dict.spice.title}
              </h2>
            </div>
            <button type="button" className="btn-ghost pointer-events-auto border border-bone/20 px-3 py-2" aria-pressed={vision} onClick={() => useExperience.getState().setSpiceVision(!vision)}>
              <span className={`h-[7px] w-[7px] rotate-45 ${vision ? "bg-ibad" : "border border-current"}`} aria-hidden />
              {dict.spice.title.split(" ").slice(-1)[0]} · {vision ? "IBAD" : "◌"}
            </button>
          </div>

          {/* intro */}
          <div data-step className="absolute inset-x-[var(--gutter)] bottom-[18vh] max-w-[min(46rem,100%)]">
            <p data-s-title className="t-display !text-[clamp(2.4rem,7.5vw,8.5rem)]" aria-hidden>
              {dict.spice.title}
            </p>
            <p data-s-rest className="t-lead mt-8 max-w-[32ch] text-sand">
              {spice.intro}
            </p>
          </div>

          {/* chapters */}
          {spice.chapters.map((c, i) => {
            const right = i % 2 === 0;
            return (
              <article key={c.id} data-step className={`absolute bottom-[14vh] max-w-[min(40rem,calc(100%-2*var(--gutter)))] ${right ? "right-[var(--gutter)] text-left max-lg:left-[var(--gutter)]" : "left-[var(--gutter)]"}`}>
                <p data-s-rest className="t-micro text-spice">
                  {String(i + 1).padStart(2, "0")} / {String(spice.chapters.length).padStart(2, "0")}
                </p>
                <h3 data-s-title className="t-title mt-3 !text-[clamp(1.8rem,4.6vw,5rem)]">
                  {c.title}
                </h3>
                <div data-s-rest className="mt-6">
                  <SpoilerGate level={c.spoiler}>
                    <p className="t-body !text-[1rem] !text-bone/85">
                      <RichText text={c.body} />
                    </p>
                    <div className="mt-3">
                      <CanonBadge canon={c.canon} />
                    </div>
                  </SpoilerGate>
                </div>
              </article>
            );
          })}

          {/* quote + statement */}
          <div data-step className="absolute inset-x-[var(--gutter)] bottom-[16vh] max-w-[min(54rem,100%)]">
            {spice.quote ? (
              <blockquote data-s-rest>
                <p className="t-lead !text-[clamp(1.5rem,3vw,3.2rem)] text-bone">“{spice.quote.text}”</p>
                <footer className="t-micro mt-3 text-sand/70">— {spice.quote.source}</footer>
              </blockquote>
            ) : null}
            <p data-s-title className="t-title mt-12 !text-[clamp(1.5rem,3.6vw,4rem)]">
              {spice.statement}
            </p>
          </div>

          <p className="t-micro absolute bottom-5 left-1/2 hidden -translate-x-1/2 text-bone/45 sm:block">⟡ {dict.spice.interact}</p>
        </div>
      </div>
    </section>
  );
}
