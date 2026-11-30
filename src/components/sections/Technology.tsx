"use client";

import { useRef, useState } from "react";
import { veilTransition } from "@/animations/veil";
import { revealLines } from "@/animations/reveal";
import { useBundle } from "@/components/experience/ContentContext";
import { AnchorButton } from "@/components/ui/AnchorButton";
import { CanonBadge } from "@/components/ui/CanonBadge";
import { ChapterMark } from "@/components/ui/ChapterMark";
import { SpoilerGate } from "@/components/ui/SpoilerGate";
import { RichText } from "@/components/ui/RichText";
import { useGsap } from "@/hooks/useGsap";
import { useI18n } from "@/i18n/I18nProvider";
import { resetTechView, rotateTech } from "@/stores/runtime";
import { useExperience, type TechView } from "@/stores/experience";
import { useSettings } from "@/stores/settings";
import { getAudio } from "@/services/audio/engine";
import type { TechId } from "@/content/types";

const VIEWS: TechView[] = ["inspect", "flight", "landing"];
const HAS_SCALE: TechId[] = ["ornithopter", "harvester", "carryall", "thumper"];

export function Technology() {
  const { technology } = useBundle();
  const { dict } = useI18n();
  const techId = useExperience((s) => s.tech);
  const view = useExperience((s) => s.techView);
  const wings = useExperience((s) => s.wings);
  const zoom = useExperience((s) => s.techZoom);
  const showScale = useExperience((s) => s.techScale);
  const webgl = useExperience((s) => s.webgl);
  const reduced = useExperience((s) => s.reducedMotion);
  const fewerEffects = useSettings((s) => s.reducedEffects);
  const graphics = webgl && !reduced && !fewerEffects;
  const section = useExperience((s) => s.activeSection);
  const [hotspot, setHotspot] = useState<string | null>(null);
  const busy = useRef(false);
  const drag = useRef<{ x: number; y: number } | null>(null);
  const item = technology.find((t) => t.id === techId) ?? technology[0]!;
  const spot = item.hotspots.find((h) => h.id === hotspot) ?? null;
  const isOrnithopter = item.id === "ornithopter";

  const root = useGsap<HTMLElement>(({ gsap: g, reduced }, el) => {
    if (reduced) return;
    revealLines(el.querySelector("[data-te-title]")!, { start: "top 90%" });
    g.from(el.querySelectorAll("[data-te-in]"), { opacity: 0, x: (i) => (i % 2 ? 30 : -30), duration: 1.3, stagger: 0.08, scrollTrigger: { trigger: el, start: "top 55%" } });
    g.from(el.querySelectorAll("[data-te-line]"), { scaleX: 0, scaleY: 0, transformOrigin: "left top", duration: 1.8, ease: "veil", scrollTrigger: { trigger: el, start: "top 55%" } });
  });

  const choose = (id: TechId) => {
    const exp = useExperience.getState();
    if (id === exp.tech || busy.current) return;
    const swap = () => {
      exp.setTech(id);
      exp.setTechView("inspect");
      exp.setTechZoom(1);
      resetTechView();
      setHotspot(null);
    };
    if (!graphics) return swap();
    busy.current = true;
    if (useSettings.getState().sound) getAudio().tick(0.7);
    veilTransition({ mode: 2, peak: 0.92, upDuration: 0.5, downDuration: 1.1, onPeak: swap, onComplete: () => void (busy.current = false) });
  };

  const onDown = (e: React.PointerEvent<HTMLDivElement>) => {
    drag.current = { x: e.clientX, y: e.clientY };
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!drag.current) return;
    rotateTech(-(e.clientX - drag.current.x) * 0.006, (e.clientY - drag.current.y) * 0.004);
    drag.current = { x: e.clientX, y: e.clientY };
  };
  const onUp = () => void (drag.current = null);
  const store = useExperience.getState;

  return (
    <section id="technology" data-section="technology" ref={root} aria-labelledby="technology-title" className={"relative " + (graphics ? "h-[165svh] max-lg:h-auto" : "")}>
      <div className={"relative flex flex-col overflow-hidden " + (graphics ? "lg:sticky lg:top-0 lg:min-h-[max(100svh,46rem)]" : "bg-void/60 py-6")}>
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgb(8_8_7/0.78),transparent_30%,transparent_68%,rgb(8_8_7/0.78))] max-lg:hidden" aria-hidden />

        {/* technical frame */}
        <div className="pointer-events-none absolute inset-[calc(var(--header-h)+0.5rem)_var(--gutter)_1.5rem] hidden lg:block" aria-hidden>
          {["left-0 top-0 border-l border-t", "right-0 top-0 border-r border-t", "bottom-0 left-0 border-b border-l", "bottom-0 right-0 border-b border-r"].map((c) => (
            <span key={c} data-te-line className={`absolute h-5 w-5 border-sand/60 ${c}`} />
          ))}
        </div>

        {/* drag surface (viewer) */}
        {graphics ? <div className="absolute inset-0 touch-pan-y max-lg:static max-lg:order-2 max-lg:h-[56svh]" onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={onUp} onLostPointerCapture={onUp} data-cursor={view === "inspect" ? "drag" : undefined} aria-hidden /> : null}

        <div className="pointer-events-none relative z-10 grid flex-1 grid-cols-12 gap-6 px-[var(--gutter)] pb-6 pt-[calc(var(--header-h)+1rem)] max-lg:order-1 max-lg:flex max-lg:flex-col max-lg:pb-0">
          {/* left: title + index */}
          <div className="pointer-events-auto col-span-3 flex flex-col max-lg:w-full">
            <ChapterMark numeral="05" kicker={dict.technology.kicker} coords="HOLTZMAN · IX" className="text-bone/80" />
            <h2 id="technology-title" data-te-title className="t-title mt-5 max-w-[11ch] !text-[clamp(1.4rem,2.6vw,2.8rem)]">
              {dict.technology.title}
            </h2>
            <p data-te-in className="t-body mt-5 max-w-[34ch] !text-[0.88rem] !leading-[1.6] max-lg:hidden">
              {dict.technology.intro}
            </p>
            <p data-te-in className="t-micro mb-3 mt-8 text-sand/70 max-lg:mt-5">
              {dict.technology.index}
            </p>
            <ol data-te-in className="flex gap-px border-y border-bone/15 max-lg:overflow-x-auto max-lg:scrollbar-none lg:flex-col lg:border-y-0 lg:border-l" role="group" aria-label={dict.technology.index}>
              {technology.map((t, i) => {
                const on = t.id === techId;
                return (
                  <li key={t.id} className="max-lg:shrink-0">
                    <button
                      type="button"
                      aria-pressed={on}
                      onClick={() => choose(t.id)}
                      className={`group relative flex w-full items-baseline gap-3 px-4 py-[0.55rem] text-left transition-colors ${on ? "bg-bone/10 text-bone" : "text-bone/55 hover:bg-bone/5 hover:text-bone"}`}
                    >
                      <span className={`absolute inset-y-0 left-0 w-px origin-top bg-spice transition-transform duration-700 ${on ? "scale-y-100" : "scale-y-0"}`} aria-hidden />
                      <span className="t-micro text-spice">{String(i + 1).padStart(2, "0")}</span>
                      <span className="font-display text-[0.68rem] uppercase tracking-[0.12em] max-lg:whitespace-nowrap">{t.name}</span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>

          <div className={graphics ? "col-span-4 max-lg:hidden xl:col-span-5" : "col-span-1 max-lg:hidden"} />

          {/* right: record */}
          <div className={"pointer-events-auto flex min-h-0 flex-col border-l border-bone/15 bg-void/65 p-4 max-lg:w-full " + (graphics ? "lg:col-span-5 xl:col-span-4" : "lg:col-span-8")}>
            <p className="t-micro text-sand/70">
              {dict.technology.record} · {String(technology.indexOf(item) + 1).padStart(2, "0")} / {String(technology.length).padStart(2, "0")} · {item.category}
            </p>
            <h3 key={item.id} className="t-title mt-3 animate-[fadein_0.9s_both] !text-[clamp(1.15rem,1.9vw,2.3rem)] [overflow-wrap:anywhere]">
              {item.name}
            </h3>
            <div className="mt-4 min-h-0 flex-1 overflow-y-auto pr-3 lg:max-h-[min(46svh,34rem)]" data-lenis-prevent>
              <p className="t-body !text-[0.92rem] !leading-[1.6] !text-bone/80">
                <RichText text={item.summary} />
              </p>
              {spot ? (
                <div key={spot.id} className="mt-5 animate-[fadein_0.6s_both] border border-spice/50 bg-spice/[0.06] p-4">
                  <p className="t-micro text-spice">◆ {spot.label}</p>
                  <p className="mt-2 text-sm leading-relaxed text-bone/85">{spot.text}</p>
                </div>
              ) : null}
              <div className="mt-6 space-y-5">
                {item.details.map((d, i) => (
                  <SpoilerGate key={i} level={d.spoiler}>
                    <div className="border-t border-bone/10 pt-4">
                      <p className="text-sm leading-relaxed text-bone/70">{d.text}</p>
                      <div className="mt-2">
                        <CanonBadge canon={d.canon} />
                      </div>
                    </div>
                  </SpoilerGate>
                ))}
              </div>
              {item.interpretationNote ? (
                <p className="t-micro mt-6 border border-dashed border-bone/30 p-3 text-bone/55">
                  ⌖ {dict.technology.interpretation}: {item.interpretationNote}
                </p>
              ) : null}
            </div>
            <div className="mt-4 border-t border-bone/15 pt-3">
              <p className="t-micro mb-2 text-sand/70">{dict.technology.components}</p>
              <ul className="flex flex-wrap gap-2">
                {item.hotspots.map((h, i) => (
                  <li key={h.id}>
                    <button type="button" className={`btn-ghost border px-2 py-1 ${hotspot === h.id ? "border-spice text-spice" : "border-bone/20"}`} aria-pressed={hotspot === h.id} onClick={() => setHotspot(hotspot === h.id ? null : h.id)}>
                      {i + 1} · {h.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* controls */}
        {graphics ? <div className="pointer-events-none absolute inset-x-0 bottom-6 z-10 flex justify-center px-[var(--gutter)] max-lg:static max-lg:order-3 max-lg:bg-void/70 max-lg:pb-4 max-lg:pt-2">
          <div className="pointer-events-auto flex flex-wrap items-center justify-center gap-x-6 gap-y-3 border border-bone/20 bg-void/70 px-5 py-3 backdrop-blur-sm">
            {isOrnithopter ? (
              <div className="flex items-center gap-4" role="group" aria-label={dict.technology.rotate}>
                {VIEWS.map((v) => (
                  <button key={v} type="button" aria-pressed={view === v} className="btn-ghost" onClick={() => store().setTechView(v)}>
                    <span className={`inline-block h-[6px] w-[6px] rotate-45 border ${view === v ? "border-spice bg-spice" : "border-current"}`} aria-hidden />
                    {dict.technology.views[v]}
                  </button>
                ))}
              </div>
            ) : null}
            {isOrnithopter ? (
              <button type="button" className="btn-ghost" aria-pressed={wings} onClick={() => store().setWings(!wings)}>
                {wings ? "◼" : "◻"} {dict.technology.wings}
              </button>
            ) : null}
            <div className="flex items-center gap-4">
              <button type="button" className="btn-ghost" onClick={() => store().setTechZoom(zoom - 0.2)} aria-label={dict.technology.zoomOut}>
                − {dict.technology.zoomOut}
              </button>
              <button type="button" className="btn-ghost" onClick={() => store().setTechZoom(zoom + 0.2)} aria-label={dict.technology.zoomIn}>
                + {dict.technology.zoomIn}
              </button>
              <button
                type="button"
                className="btn-ghost"
                onClick={() => {
                  store().setTechZoom(1);
                  resetTechView();
                }}
              >
                ⟲ {dict.technology.reset}
              </button>
            </div>
            {HAS_SCALE.includes(item.id) ? (
              <button type="button" className="btn-ghost" aria-pressed={showScale} onClick={() => store().setTechScale(!showScale)}>
                {showScale ? "◼" : "◻"} {dict.technology.scale}
              </button>
            ) : null}
            {view === "inspect" ? <span className="t-micro hidden text-bone/45 xl:inline">⟲ {dict.technology.rotate}</span> : null}
          </div>
        </div> : null}

        {graphics && item.hotspots.map((h, i) => (
          <AnchorButton key={`${item.id}-${h.id}`} anchor={`tech-${h.id}`} enabled={section === "technology" && view === "inspect"} onActivate={() => setHotspot(hotspot === h.id ? null : h.id)} label={h.label} selected={hotspot === h.id} className="-ml-3 -mt-3">
            <span className="relative grid h-6 w-6 place-items-center">
              <span className={`absolute inset-0 rotate-45 border transition-colors ${hotspot === h.id ? "border-spice bg-spice/30" : "border-bone/80 bg-void/50"}`} />
              <span className="t-micro relative !text-[0.55rem] text-bone">{i + 1}</span>
              <span className="t-micro absolute left-9 top-1/2 flex -translate-y-1/2 items-center gap-2 whitespace-nowrap text-bone">
                <span className="h-px w-5 bg-bone/60" />
                {h.label}
              </span>
            </span>
          </AnchorButton>
        ))}
      </div>
    </section>
  );
}
