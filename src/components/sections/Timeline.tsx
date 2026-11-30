"use client";

import { useState } from "react";
import { revealLines } from "@/animations/reveal";
import { useBundle } from "@/components/experience/ContentContext";
import { CanonBadge } from "@/components/ui/CanonBadge";
import { ChapterMark } from "@/components/ui/ChapterMark";
import { EventGlyph } from "@/components/ui/EventGlyph";
import { SpoilerSelector } from "@/components/ui/SpoilerSelector";
import { useGsap } from "@/hooks/useGsap";
import { useCalm, useIsDesktop } from "@/hooks/useMedia";
import { useI18n } from "@/i18n/I18nProvider";
import { useSettings, type CanonFilter } from "@/stores/settings";
import type { Bundle } from "@/content/bundle";

type Event = Bundle["timeline"][number];

export function Timeline() {
  const { timeline, characters, films } = useBundle();
  const { dict } = useI18n();
  const wide = useIsDesktop();
  const calm = useCalm();
  const desktop = wide && !calm;
  const filter = useSettings((s) => s.canonFilter);
  const setFilter = useSettings((s) => s.setCanonFilter);
  const level = useSettings((s) => s.spoilerLevel);
  const [focus, setFocus] = useState<string | null>(null);
  const events = [...timeline].sort((a, b) => a.order - b.order);

  const root = useGsap<HTMLElement>(
    ({ gsap, reduced }, el) => {
      revealLines(el.querySelector("[data-ti-title]")!, { start: "top 90%" });
      if (reduced) return;
      const track = el.querySelector<HTMLElement>("[data-track]")!;
      if (desktop) {
        const dist = () => Math.max(0, track.scrollWidth - innerWidth);
        const move = gsap.to(track, { x: () => -dist(), ease: "none", scrollTrigger: { trigger: el.querySelector("[data-stage]"), start: "top top", end: () => `+=${dist()}`, pin: true, scrub: 0.7, invalidateOnRefresh: true, anticipatePin: 1, refreshPriority: 3 } });
        el.querySelectorAll<HTMLElement>("[data-event]").forEach((ev) => {
          gsap.from(ev.querySelectorAll("[data-ev-in]"), { opacity: 0, y: 40, stagger: 0.07, duration: 1, ease: "cine", scrollTrigger: { trigger: ev, containerAnimation: move, start: "left 92%", end: "right left", toggleActions: "play none none reverse" } });
        });
        gsap.fromTo("[data-axis]", { scaleX: 0 }, { scaleX: 1, transformOrigin: "left", ease: "none", scrollTrigger: { trigger: el.querySelector("[data-stage]"), start: "top top", end: () => `+=${dist()}`, scrub: true } });
      } else {
        el.querySelectorAll<HTMLElement>("[data-event]").forEach((ev) => {
          gsap.from(ev, { opacity: 0, y: 30, duration: 1.1, scrollTrigger: { trigger: ev, start: "top 85%" } });
        });
      }
    },
    [desktop],
  );

  const visible = (e: Event) => filter === "all" || e.canon === "both" || e.canon === filter;
  const filters: [CanonFilter, string][] = [
    ["all", dict.timeline.canonAll],
    ["film", dict.timeline.canonFilm],
    ["novel", dict.timeline.canonNovel],
  ];

  const card = (e: Event, i: number, lane: "film" | "novel") => {
    const hidden = e.spoiler > level;
    const dim = !visible(e);
    const filmTitle = films.find((f) => f.id === e.film)?.localTitle;
    return (
      <div data-ev-in className="relative w-[min(22rem,80vw)] max-lg:w-full">
      <div className={`border border-bone/15 bg-[#0d0b09] transition-opacity duration-700 ${dim ? "opacity-[0.18]" : ""} ${focus === e.id ? "!border-spice" : ""}`}>
        <div className="relative h-[4.25rem] overflow-hidden border-b border-bone/10 max-lg:h-24">
          <EventGlyph id={e.id} canon={lane === "film" && e.canon === "both" ? "both" : e.canon} className="h-full w-full" />
          <span className="t-micro absolute left-3 top-2 text-bone/70">{String(i + 1).padStart(2, "0")}</span>
          {filmTitle ? <span className="t-micro absolute right-3 top-2 border border-spice/60 px-2 py-0.5 text-[0.5rem] text-spice">{filmTitle}</span> : null}
        </div>
        <div className="p-4 max-lg:p-4 lg:px-4 lg:py-3">
          <p className="t-micro text-spice">{e.period}</p>
          {hidden ? (
            <>
              <h4 className="t-heading mt-2 !text-[0.85rem] text-bone/70">{dict.timeline.hiddenEvent}</h4>
              <p className="mt-2 text-sm text-bone/45">{dict.timeline.hiddenHint}</p>
              <div className="mt-3 space-y-1.5" aria-hidden>
                <div className="h-1.5 w-11/12 bg-bone/10" />
                <div className="h-1.5 w-8/12 bg-bone/10" />
              </div>
            </>
          ) : (
            <>
              <h4 className="t-heading mt-2 !text-[0.9rem]">{e.title}</h4>
              <p className="mt-2 max-h-[5.6rem] overflow-y-auto pr-2 text-[0.8rem] leading-relaxed text-bone/70 max-lg:max-h-none" data-lenis-prevent>
                {e.body}
              </p>
              {e.characters.length ? (
                <p className="t-micro mt-3 text-bone/45">
                  {dict.timeline.characters}: {e.characters.map((c) => characters.find((x) => x.id === c)?.name.split(" ")[0] ?? c).join(" · ")}
                </p>
              ) : null}
              <div className="mt-3">
                <CanonBadge canon={e.canon} />
              </div>
            </>
          )}
        </div>
      </div>
      </div>
    );
  };

  return (
    <section id="timeline" data-section="timeline" ref={root} aria-labelledby="timeline-title" className="relative z-10 bg-[#0b0908]">
      <div data-stage className={desktop ? "relative h-svh overflow-hidden" : "relative px-[var(--gutter)] py-[16vh]"}>
        <div className="pointer-events-none absolute inset-0 tech-grid opacity-20" aria-hidden />
        {/* header (fixed over the pinned track) */}
        <div className={`${desktop ? "absolute inset-x-[var(--gutter)] top-[calc(var(--header-h)+0.5rem)] z-20 flex items-start justify-between gap-10" : "mb-10"}`}>
          <div>
            <ChapterMark numeral="09" kicker={dict.timeline.kicker} coords="BG — AG" className="text-bone/80" />
            <h2 id="timeline-title" data-ti-title className="t-title mt-4 !text-[clamp(1.8rem,3.6vw,4rem)]">
              {dict.timeline.title}
            </h2>
            <p className="t-body mt-3 max-w-[40ch] !text-[0.9rem] lg:hidden">{dict.timeline.intro}</p>
          </div>
          <div className="flex flex-col items-end gap-4 max-lg:items-start max-lg:mt-6">
            <div role="radiogroup" aria-label={dict.timeline.canonLabel} className="flex items-center gap-5">
              <span className="t-micro text-sand/70">{dict.timeline.canonLabel}</span>
              {filters.map(([key, label]) => (
                <button key={key} type="button" role="radio" aria-checked={filter === key} className="btn-ghost" onClick={() => setFilter(key)}>
                  <span className={`h-[6px] w-[6px] rotate-45 border ${filter === key ? "border-spice bg-spice" : "border-current"}`} aria-hidden />
                  {label}
                </button>
              ))}
            </div>
            <SpoilerSelector compact />
          </div>
        </div>

        {desktop ? (
          <div data-track className="absolute inset-y-0 left-0 flex w-max items-start pl-[var(--gutter)] pr-[20vw]">
            <div className="relative flex w-[26vw] shrink-0 items-center" />
            {events.map((e, i) => (
              <div key={e.id} data-event className="relative flex w-[26rem] shrink-0 flex-col justify-start" onPointerEnter={() => setFocus(e.id)} onPointerLeave={() => setFocus(null)}>
                {/* top lane: cinema */}
                <div className="flex h-[60svh] items-end pb-6">{e.canon !== "novel" ? card(e, i, "film") : <span aria-hidden className="mb-2 ml-3 h-2 w-2 rounded-full border border-bone/20" />}</div>
                {/* axis */}
                <div className="relative h-px bg-transparent" aria-hidden>
                  <span className={`absolute -top-[5px] left-6 h-[11px] w-[11px] rotate-45 border ${e.canon === "film" ? "border-spice bg-spice/60" : e.canon === "novel" ? "border-sand bg-sand/60" : "border-gold bg-[linear-gradient(135deg,#c2a477_50%,#ce7138_50%)]"}`} />
                  <span className="t-micro absolute left-12 top-2 whitespace-nowrap text-bone/40">{e.period}</span>
                </div>
                {/* bottom lane: novel */}
                <div className="flex h-[40svh] items-start pb-[6svh] pt-6">
                  {e.canon !== "film" ? (
                    e.canon === "both" ? (
                      <p className="t-micro ml-3 mt-2 max-w-[18rem] border-l border-sand/40 pl-3 text-bone/45">
                        {dict.canon.both} · {e.title}
                      </p>
                    ) : (
                      card(e, i, "novel")
                    )
                  ) : (
                    <span aria-hidden className="ml-3 mt-2 h-2 w-2 rounded-full border border-bone/20" />
                  )}
                </div>
              </div>
            ))}
            <div data-axis className="pointer-events-none absolute left-[var(--gutter)] right-0 top-[60svh] h-px origin-left bg-gradient-to-r from-spice via-sand/60 to-sand/10" aria-hidden />
            <div className="t-micro pointer-events-none absolute left-[var(--gutter)] top-[calc(60svh-1.5rem)] text-spice">↑ {dict.timeline.canonFilm}</div>
            <div className="t-micro pointer-events-none absolute left-[var(--gutter)] top-[calc(60svh+0.7rem)] text-sand">↓ {dict.timeline.canonNovel}</div>
          </div>
        ) : (
          <ol className="relative space-y-8 border-l border-bone/20 pl-6">
            {events.filter(visible).map((e, i) => (
              <li key={e.id} data-event className="relative">
                <span className="absolute -left-[1.95rem] top-2 h-3 w-3 rotate-45 border border-spice bg-void" aria-hidden />
                {card(e, i, e.canon === "novel" ? "novel" : "film")}
              </li>
            ))}
            {!events.some(visible) ? <li className="text-bone/60">{dict.timeline.empty}</li> : null}
          </ol>
        )}
        {desktop ? <p className="t-micro absolute bottom-6 left-[var(--gutter)] z-20 text-bone/45">→ {dict.timeline.scrollHint}</p> : null}
      </div>
    </section>
  );
}
