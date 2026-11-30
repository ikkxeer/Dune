"use client";

import { useRef } from "react";
import { veilTransition } from "@/animations/veil";
import { revealLines } from "@/animations/reveal";
import { AnchorButton } from "@/components/ui/AnchorButton";
import { CanonBadge } from "@/components/ui/CanonBadge";
import { ChapterMark } from "@/components/ui/ChapterMark";
import { useBundle } from "@/components/experience/ContentContext";
import { useGsap } from "@/hooks/useGsap";
import { useI18n } from "@/i18n/I18nProvider";
import { ARRAKIS_MARKERS, PLANET_ORDER } from "@/config/arrakis-map";
import { resetGlobe, rotateGlobe } from "@/stores/runtime";
import { useExperience } from "@/stores/experience";
import { useSettings } from "@/stores/settings";
import { getAudio } from "@/services/audio/engine";
import type { ArrakisLocationId, PlanetId } from "@/content/types";

export function Arrakis() {
  const { planets, arrakisLocations, arrakisDossier } = useBundle();
  const { dict } = useI18n();
  const planetId = useExperience((s) => s.planet);
  const locationId = useExperience((s) => s.location);
  const section = useExperience((s) => s.activeSection);
  const traveling = useRef(false);
  const drag = useRef<{ x: number; y: number } | null>(null);

  const planet = planets.find((p) => p.id === planetId) ?? planets[0]!;
  const location = arrakisLocations.find((l) => l.id === locationId) ?? null;
  const marker = ARRAKIS_MARKERS.find((m) => m.id === locationId);

  const root = useGsap<HTMLElement>(({ gsap: g, reduced }, el) => {
    if (reduced) return;
    revealLines(el.querySelector("[data-ar-title]")!, { start: "top 90%" });
    g.from(el.querySelectorAll("[data-ar-in]"), { opacity: 0, y: 24, duration: 1.4, stagger: 0.1, scrollTrigger: { trigger: el, start: "top 60%" } });
    el.querySelectorAll("[data-dossier]").forEach((row) => {
      row.querySelectorAll("[data-lines]").forEach((n) => revealLines(n, { start: "top 90%" }));
      g.from(row.querySelector("[data-dnum]"), { opacity: 0, x: -30, duration: 1.4, scrollTrigger: { trigger: row, start: "top 85%" } });
      g.from(row.querySelector("[data-drule]"), { scaleX: 0, transformOrigin: "left", duration: 1.8, ease: "veil", scrollTrigger: { trigger: row, start: "top 88%" } });
    });
  });

  /** Fold-space jump: the veil closes, the world changes under it, the veil opens on the new planet. */
  const travel = (id: PlanetId) => {
    const exp = useExperience.getState();
    if (id === exp.planet || traveling.current) return;
    traveling.current = true;
    if (!exp.webgl || exp.reducedMotion) {
      exp.setPlanet(id);
      traveling.current = false;
      return;
    }
    if (useSettings.getState().sound) getAudio().whoosh(2.2, 2200);
    veilTransition({
      mode: 4,
      onPeak: () => {
        useExperience.getState().setPlanet(id);
        resetGlobe();
      },
      onComplete: () => void (traveling.current = false),
    });
  };

  const selectLocation = (id: ArrakisLocationId | null) => {
    useExperience.getState().setLocation(id);
    if (id && useSettings.getState().sound) getAudio().tick(0.8);
  };

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    drag.current = { x: e.clientX, y: e.clientY };
    e.currentTarget.setPointerCapture(e.pointerId);
    if (locationId) selectLocation(null);
  };
  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!drag.current || planetId !== "arrakis") return;
    rotateGlobe((e.clientX - drag.current.x) * 0.0055, (e.clientY - drag.current.y) * 0.004);
    drag.current = { x: e.clientX, y: e.clientY };
  };
  const onPointerUp = () => void (drag.current = null);

  const themeStyle = { ["--bg" as string]: planet.palette.bg, ["--ink" as string]: planet.palette.ink, ["--accent" as string]: planet.palette.accent, ["--accent-2" as string]: planet.palette.secondary } as React.CSSProperties;

  return (
    <section id="arrakis" data-section="arrakis" ref={root} aria-labelledby="arrakis-title" className="themed relative" style={themeStyle}>
      {/* stage */}
      <div className="relative min-h-svh overflow-hidden lg:h-svh lg:min-h-[44rem]">
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgb(8_8_7/0.82),rgb(8_8_7/0.35)_45%,transparent_70%)] max-lg:bg-[linear-gradient(to_bottom,rgb(8_8_7/0.55),transparent_35%,rgb(8_8_7/0.8)_80%)]" aria-hidden />

        {/* drag surface */}
        <div
          className="absolute inset-0 touch-pan-y"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          data-cursor={planetId === "arrakis" ? "drag" : undefined}
          aria-hidden
        />

        <div className="pointer-events-none relative z-10 grid min-h-svh grid-rows-[auto_auto_auto_auto] lg:h-full lg:min-h-0 lg:grid-rows-[auto_1fr_auto] px-[var(--gutter)] pb-8 pt-[calc(var(--header-h)+1rem)]">
          <div>
            <ChapterMark numeral="02" kicker={dict.arrakis.kicker} coords="CANOPUS III" className="text-[color:var(--ink)]/80" />
            <h2 id="arrakis-title" data-ar-title className={`t-display mt-6 ${planet.name.length > 9 ? "!text-[clamp(1.8rem,4.2vw,5rem)]" : ""}`}>
              {planet.name}
            </h2>
          </div>

          {/* the globe shows through this window on small screens */}
          <div className="h-[38svh] lg:hidden" aria-hidden />

          {/* info panel */}
          <div className="pointer-events-auto my-6 max-w-[min(34rem,100%)] self-center max-lg:bg-void/55 max-lg:p-4">
            <div key={`${planetId}-${locationId ?? "planet"}`} className="animate-[fadein_0.9s_var(--ease-cine)_both]">
              {location ? (
                <article>
                  <p className="t-micro text-[color:var(--accent)]">
                    {dict.arrakis.locations} · {String(arrakisLocations.findIndex((l) => l.id === location.id) + 1).padStart(2, "0")}
                  </p>
                  <h3 className="t-title mt-3">{location.name}</h3>
                  {marker ? (
                    <p className="t-micro mt-3 text-[color:var(--muted)]">
                      LAT {Math.abs(marker.lat)}° {marker.lat >= 0 ? "N" : "S"} · LON {Math.abs(marker.lon)}° {marker.lon >= 0 ? "E" : "W"} · {dict.canon.interpretation}
                    </p>
                  ) : null}
                  <p className="t-body mt-5 max-h-[26vh] overflow-y-auto pr-3 !text-[0.95rem] !leading-[1.6]" data-lenis-prevent>
                    {location.summary}
                  </p>
                  <dl className="mt-5 grid gap-px border-y border-[color:var(--line)]">
                    {location.details.map((f) => (
                      <div key={f.label} className="grid grid-cols-[7rem_1fr] gap-4 border-b border-[color:var(--line)] py-2 last:border-0">
                        <dt className="t-micro text-[color:var(--accent)]">{f.label}</dt>
                        <dd className="text-sm text-[color:var(--ink)]/85">{f.value}</dd>
                      </div>
                    ))}
                  </dl>
                  <p className="t-micro mt-4 text-[color:var(--muted)]">⌖ {dict.arrakis.interpretation}</p>
                  <button type="button" className="btn-line mt-6" onClick={() => selectLocation(null)}>
                    ← {dict.arrakis.backToGlobe}
                  </button>
                </article>
              ) : (
                <article>
                  <p className="t-kicker text-[color:var(--accent)]">{planet.tagline}</p>
                  {planet.designation ? (
                    <p className="t-micro mt-3 text-[color:var(--muted)]">
                      {dict.arrakis.designation}: {planet.designation}
                    </p>
                  ) : null}
                  <p className="t-body mt-5 max-h-[24vh] overflow-y-auto pr-3 !text-[color:var(--ink)]/80 !text-[0.95rem] !leading-[1.6]" data-lenis-prevent>
                    {planet.description}
                  </p>
                  <dl className="mt-5 grid border-y border-[color:var(--line)]">
                    {planet.facts.map((f) => (
                      <div key={f.label} className="grid grid-cols-[6.5rem_1fr] gap-4 border-b border-[color:var(--line)] py-2 last:border-0">
                        <dt className="t-micro pt-0.5 text-[color:var(--accent)]">{f.label}</dt>
                        <dd className="text-sm text-[color:var(--ink)]/85">{f.value}</dd>
                      </div>
                    ))}
                    <div className="grid grid-cols-[6.5rem_1fr] gap-4 py-2">
                      <dt className="t-micro pt-0.5 text-[color:var(--accent)]">{dict.arrakis.rulers}</dt>
                      <dd className="text-sm text-[color:var(--ink)]/85">{planet.rulers}</dd>
                    </div>
                  </dl>
                  {planetId === "arrakis" ? (
                    <div className="mt-6">
                      <p className="t-micro mb-3 text-[color:var(--muted)]">{dict.arrakis.locations}</p>
                      <ul className="flex flex-wrap gap-2">
                        {arrakisLocations.map((l, i) => (
                          <li key={l.id}>
                            <button type="button" className="btn-ghost border border-[color:var(--line-strong)] px-3 py-2" onClick={() => selectLocation(l.id)}>
                              <span className="text-[color:var(--accent)]">{String(i + 1).padStart(2, "0")}</span> {l.name}
                            </button>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : null}
                </article>
              )}
            </div>
          </div>

          {/* planet strip */}
          <div className="pointer-events-auto">
            <p className="t-micro mb-3 hidden text-[color:var(--muted)] sm:block">
              {dict.arrakis.systemKicker} · {dict.arrakis.systemTitle}
              {planetId === "arrakis" && !location ? <span className="ml-4 text-[color:var(--ink)]/50">⟲ {dict.arrakis.drag}</span> : null}
            </p>
            <ul className="grid grid-cols-5 border-t border-[color:var(--line-strong)]" role="tablist" aria-label={dict.arrakis.systemTitle}>
              {PLANET_ORDER.map((id, i) => {
                const p = planets.find((x) => x.id === id)!;
                const active = id === planetId;
                return (
                  <li key={id} role="presentation">
                    <button
                      type="button"
                      role="tab"
                      aria-selected={active}
                      title={`${dict.arrakis.travelTo} ${p.name}`}
                      onClick={() => travel(id)}
                      className={`group relative flex w-full flex-col items-start gap-1 border-r border-[color:var(--line)] px-2 py-3 text-left transition-colors last:border-r-0 sm:px-4 ${active ? "text-[color:var(--ink)]" : "text-[color:var(--ink)]/50 hover:text-[color:var(--ink)]"}`}
                    >
                      <span className={`absolute inset-x-0 -top-px h-px origin-left bg-[color:var(--accent)] transition-transform duration-700 ${active ? "scale-x-100" : "scale-x-0"}`} />
                      <span className="t-micro text-[color:var(--accent)]">0{i + 1}</span>
                      <span className="font-display text-[0.55rem] uppercase tracking-[0.12em] sm:text-xs">{p.name}</span>
                      <span className="inline-block h-1.5 w-1.5 rotate-45" style={{ background: p.palette.accent }} aria-hidden />
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        {/* reticle & scale ticks: the map is an instrument */}
        <div className="pointer-events-none absolute inset-0 hidden lg:block" aria-hidden>
          <div className="absolute right-[calc(var(--gutter)*1.6)] top-1/2 flex -translate-y-1/2 flex-col gap-2 text-right t-micro text-[color:var(--muted)]">
            <span>LAT {marker ? `${marker.lat > 0 ? "+" : ""}${marker.lat}°` : "—"}</span>
            <span>LON {marker ? `${marker.lon > 0 ? "+" : ""}${marker.lon}°` : "—"}</span>
            <span className="text-[color:var(--accent)]">{planet.name.toUpperCase()}</span>
          </div>
        </div>

        {ARRAKIS_MARKERS.map((m) => {
          const l = arrakisLocations.find((x) => x.id === m.id)!;
          const selected = locationId === m.id;
          return (
            <AnchorButton key={m.id} anchor={`loc-${m.id}`} enabled={section === "arrakis" && planetId === "arrakis"} onActivate={() => selectLocation(selected ? null : m.id)} label={l.name} selected={selected} className="-ml-3 -mt-3">
              <span className="relative grid h-6 w-6 place-items-center">
                <span className={`absolute inset-0 rotate-45 border ${selected ? "border-[color:var(--accent)] bg-[color:var(--accent)]/30" : "border-bone/70"}`} />
                <span className="absolute inset-0 rotate-45 animate-ping border border-[color:var(--accent)] opacity-40" />
                <span className="h-1 w-1 rounded-full bg-bone" />
                <span className={`t-micro absolute left-9 top-1/2 -translate-y-1/2 whitespace-nowrap text-bone drop-shadow-[0_1px_6px_rgb(0_0_0_/_0.9)] ${selected ? "" : "max-sm:hidden"}`}>{l.name}</span>
              </span>
            </AnchorButton>
          );
        })}
      </div>

      {/* dossier */}
      <div className="relative bg-gradient-to-b from-transparent via-void/80 to-void px-[var(--gutter)] pb-[14vh] pt-[16vh]">
        <p className="t-kicker mb-3 text-[color:var(--accent)]">{dict.arrakis.dossier}</p>
        <h3 className="t-title mb-16 max-w-[18ch]">{dict.arrakis.subtitle}</h3>
        <ol>
          {arrakisDossier.map((entry, i) => (
            <li key={entry.id} data-dossier className="relative grid gap-4 py-10 md:grid-cols-12 md:gap-10">
              <div data-drule className="absolute inset-x-0 top-0 h-px bg-bone/20" />
              <p data-dnum className="font-display text-5xl text-transparent [-webkit-text-stroke:1px_var(--color-sand)] md:col-span-2 md:text-7xl">
                {String(i + 1).padStart(2, "0")}
              </p>
              <div className="md:col-span-4">
                <h4 data-lines className="t-heading">
                  {entry.title}
                </h4>
                <div className="mt-3">
                  <CanonBadge canon={entry.canon} />
                </div>
              </div>
              <p data-lines className="t-body md:col-span-6 !text-bone/75">
                {entry.body}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
