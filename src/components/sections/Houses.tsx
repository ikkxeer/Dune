"use client";

import { useRef, useState, type CSSProperties } from "react";
import { gsap } from "@/animations/gsap";
import { revealLines } from "@/animations/reveal";
import { useBundle } from "@/components/experience/ContentContext";
import { ChapterMark } from "@/components/ui/ChapterMark";
import { Sigil } from "@/components/ui/Sigil";
import { SpoilerGate } from "@/components/ui/SpoilerGate";
import { SpoilerSelector } from "@/components/ui/SpoilerSelector";
import { RichText } from "@/components/ui/RichText";
import { useGsap } from "@/hooks/useGsap";
import { useUnlock } from "@/hooks/useSecrets";
import { useI18n } from "@/i18n/I18nProvider";
import { useExperience } from "@/stores/experience";
import { useSettings } from "@/stores/settings";
import { getAudio } from "@/services/audio/engine";
import type { FactionId, RelationKind } from "@/content/types";

const KIND_STYLE: Record<RelationKind, { dash?: string; width: number; color: string }> = {
  alliance: { width: 2.2, color: "#a98b55" },
  rivalry: { width: 2, dash: "7 6", color: "#c0492f" },
  manipulation: { width: 1.6, dash: "2 5", color: "#8d8f94" },
  dependence: { width: 1.6, dash: "14 4 2 4", color: "#638eb5" },
  subjugation: { width: 3, color: "#6e2b22" },
};

const NODE_ORDER: FactionId[] = ["atreides", "fremen", "harkonnen", "corrino", "guild", "bene-gesserit"];

function nodePos(i: number) {
  const a = -Math.PI / 2 + (i / NODE_ORDER.length) * Math.PI * 2;
  return { x: 200 + Math.cos(a) * 128, y: 190 + Math.sin(a) * 128 };
}

export function Houses() {
  const { factions, planets, characters } = useBundle();
  const { dict } = useI18n();
  const unlock = useUnlock();
  const level = useSettings((s) => s.spoilerLevel);
  const [id, setId] = useState<FactionId>("atreides");
  const [hover, setHover] = useState<FactionId | null>(null);
  const wipe = useRef<HTMLDivElement>(null);
  const busy = useRef(false);
  const found = useRef(new Set<string>());
  const faction = factions.find((f) => f.id === id)!;
  const home = planets.find((p) => p.id === faction.homeworld);

  const root = useGsap<HTMLElement>(({ gsap: g, reduced }, el) => {
    revealLines(el.querySelector("[data-ho-title]")!, { start: "top 90%" });
    if (reduced) return;
    g.from(el.querySelectorAll("[data-ho-in]"), { opacity: 0, y: 30, duration: 1.3, stagger: 0.09, scrollTrigger: { trigger: el, start: "top 55%" } });
  });

  const select = (next: FactionId) => {
    if (next === id || busy.current) return;
    const exp = useExperience.getState();
    if (exp.reducedMotion) {
      setId(next);
      return;
    }
    busy.current = true;
    if (useSettings.getState().sound) getAudio().whoosh(1.1, 1600);
    const target = factions.find((f) => f.id === next)!;
    if (wipe.current) wipe.current.style.background = target.palette.bg;
    gsap
      .timeline({ onComplete: () => void (busy.current = false) })
      .fromTo(wipe.current, { clipPath: "inset(0 0 0 100%)" }, { clipPath: "inset(0 0 0 0%)", duration: 0.7, ease: "veil" })
      .add(() => setId(next))
      .to(wipe.current, { clipPath: "inset(0 100% 0 0%)", duration: 0.8, ease: "veil" }, "+=0.08");
  };

  const sigilFound = (key: string) => {
    found.current.add(key);
    if (found.current.size >= 3) unlock("house-sigils");
  };

  const style = { ["--bg" as string]: faction.palette.bg, ["--ink" as string]: faction.palette.ink, ["--accent" as string]: faction.palette.accent, ["--accent-2" as string]: faction.palette.secondary, background: faction.palette.bg } as CSSProperties;

  const edges = factions.flatMap((f) => f.relations.map((r) => ({ from: f.id, ...r })));
  const active = hover ?? id;

  return (
    <section id="houses" data-section="houses" ref={root} aria-labelledby="houses-title" className="themed relative z-10 overflow-hidden" style={style}>
      <div ref={wipe} className="pointer-events-none absolute inset-0 z-30" style={{ clipPath: "inset(0 0 0 100%)" }} aria-hidden />
      <div className="pointer-events-none absolute inset-0 tech-grid opacity-25" aria-hidden />

      <div className="relative px-[var(--gutter)] pb-[14vh] pt-[16vh]">
        <ChapterMark numeral="04" kicker={dict.houses.kicker} coords="LANDSRAAD" className="text-[color:var(--ink)]/80" />
        <div className="mt-8 grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:items-end">
          <h2 id="houses-title" data-ho-title className="t-display max-w-[12ch]">
            {dict.houses.title}
          </h2>
          <div data-ho-in>
            <p className="t-lead max-w-[34ch] text-[color:var(--accent)]">{dict.houses.intro}</p>
            <div className="mt-8">
              <SpoilerSelector compact />
            </div>
          </div>
        </div>

        {/* faction selector */}
        <div data-ho-in className="mt-16 grid gap-px border border-[color:var(--line)] bg-[color:var(--line)] sm:grid-cols-3 lg:grid-cols-6" role="tablist" aria-label={dict.houses.title}>
          {factions.map((f) => {
            const on = f.id === id;
            return (
              <button
                key={f.id}
                type="button"
                role="tab"
                aria-selected={on}
                onClick={() => select(f.id)}
                className={`group relative flex items-center gap-4 p-4 text-left transition-colors duration-700 ${on ? "bg-[color:var(--accent)]/15" : "bg-[color:var(--bg)] hover:bg-[color:var(--ink)]/5"}`}
              >
                <Sigil id={f.id} className="h-10 w-10 shrink-0 transition-transform duration-700 group-hover:scale-110" strokeWidth={on ? 2 : 1.4} />
                <span>
                  <span className="t-heading block !text-[0.78rem]">{f.name}</span>
                  <span className="t-micro block text-[color:var(--muted)]">{f.kind}</span>
                </span>
                {on ? <span className="absolute inset-x-0 bottom-0 h-px bg-[color:var(--accent)]" /> : null}
              </button>
            );
          })}
        </div>

        {/* stage */}
        <div key={id} className="relative mt-16 grid gap-14 lg:grid-cols-12 animate-[fadein_1s_var(--ease-cine)_both]">
          <div className="lg:col-span-7">
            <p className="t-kicker text-[color:var(--accent)]">{faction.kind}</p>
            <h3 className="t-display mt-5 !text-[clamp(2.4rem,6vw,6.5rem)]">{faction.name}</h3>
            <p className="t-lead mt-8 max-w-[28ch] text-[color:var(--ink)]">{faction.tagline}</p>

            <dl className="mt-10 grid gap-px border-y border-[color:var(--line)] sm:grid-cols-2">
              <div className="py-4 pr-6">
                <dt className="t-micro text-[color:var(--accent)]">{dict.houses.heraldry}</dt>
                <dd className="mt-1 text-sm text-[color:var(--ink)]/85">{faction.heraldry.value}</dd>
              </div>
              <div className="py-4">
                <dt className="t-micro text-[color:var(--accent)]">{dict.houses.homeworld}</dt>
                <dd className="mt-1 text-sm text-[color:var(--ink)]/85">{home?.name ?? "—"}</dd>
              </div>
            </dl>
            <div className="mt-5 flex items-center gap-3" aria-hidden>
              {[faction.palette.bg, faction.palette.secondary, faction.palette.accent, faction.palette.ink].map((c, i) => (
                <span key={i} className="h-6 w-10 border border-[color:var(--line-strong)]" style={{ background: c }} />
              ))}
              <span className="t-micro ml-2 text-[color:var(--muted)]">{dict.houses.sigilNote}</span>
            </div>

            <div className="mt-12 grid gap-10 md:grid-cols-2">
              {(
                [
                  ["history", dict.houses.history, faction.history],
                  ["goals", dict.houses.goals, faction.goals],
                  ["philosophy", dict.houses.philosophy, faction.philosophy],
                  ["influence", dict.houses.influence, faction.influence],
                ] as const
              ).map(([key, label, passage]) => (
                <div key={key} className="border-t border-[color:var(--line)] pt-5">
                  <h4 className="t-heading !text-[0.85rem] text-[color:var(--accent)]">{label}</h4>
                  <div className="mt-4">
                    <SpoilerGate level={passage.spoiler}>
                      <p className="t-body !text-[0.95rem] !text-[color:var(--ink)]/78">
                        <RichText text={passage.text} />
                      </p>
                    </SpoilerGate>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12">
              <h4 className="t-heading !text-[0.85rem] text-[color:var(--accent)]">{dict.houses.figures}</h4>
              <ul className="mt-4 flex flex-wrap gap-2">
                {faction.keyFigures.map((cid) => {
                  const c = characters.find((x) => x.id === cid);
                  if (!c) return null;
                  return (
                    <li key={cid}>
                      <button type="button" className="btn-ghost border border-[color:var(--line-strong)] px-3 py-2" onClick={() => useExperience.getState().setCharacter(cid)}>
                        {c.name}
                      </button>
                    </li>
                  );
                })}
                {faction.otherFigures.map((name) => (
                  <li key={name} className="t-micro border border-[color:var(--line)] px-3 py-2 text-[color:var(--muted)]">
                    {name}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* sigil + network */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto aspect-square w-full max-w-[26rem] text-[color:var(--accent)]">
              <Sigil id={id} className="absolute inset-0 h-full w-full" strokeWidth={0.9} />
              <button type="button" className="absolute inset-0 cursor-default" tabIndex={-1} aria-hidden onPointerEnter={() => sigilFound(id)} />
            </div>

            <div className="mt-10 border border-[color:var(--line)] p-4">
              <h4 className="t-heading !text-[0.85rem]">{dict.houses.graphTitle}</h4>
              <p className="t-micro mt-2 text-[color:var(--muted)]">{dict.houses.graphHint}</p>
              <svg viewBox="0 0 400 380" className="mt-2 w-full" role="img" aria-label={dict.houses.graphTitle}>
                {edges.map((e, i) => {
                  const a = nodePos(NODE_ORDER.indexOf(e.from));
                  const b = nodePos(NODE_ORDER.indexOf(e.target));
                  const style = KIND_STYLE[e.kind];
                  const involved = e.from === active || e.target === active;
                  const hidden = e.spoiler > level;
                  const mx = (a.x + b.x) / 2 + (200 - (a.x + b.x) / 2) * 0.35;
                  const my = (a.y + b.y) / 2 + (190 - (a.y + b.y) / 2) * 0.35;
                  return (
                    <path
                      key={i}
                      d={`M${a.x} ${a.y} Q${mx} ${my} ${b.x} ${b.y}`}
                      fill="none"
                      stroke={style.color}
                      strokeWidth={involved ? style.width : 0.8}
                      strokeDasharray={style.dash}
                      opacity={hidden ? 0.06 : involved ? 1 : 0.18}
                      style={{ transition: "opacity .6s, stroke-width .6s" }}
                    />
                  );
                })}
                {NODE_ORDER.map((n, i) => {
                  const p = nodePos(i);
                  const f = factions.find((x) => x.id === n)!;
                  const on = n === id;
                  return (
                    <g key={n} transform={`translate(${p.x} ${p.y})`} className="cursor-pointer" onClick={() => select(n)} onPointerEnter={() => setHover(n)} onPointerLeave={() => setHover(null)}>
                      <circle r={on ? 30 : 24} fill={f.palette.bg} stroke={f.palette.accent} strokeWidth={on ? 2 : 1} style={{ transition: "all .6s" }} />
                      <g transform="translate(-14 -14) scale(.28)" color={f.palette.accent}>
                        <Sigil id={n} className="" strokeWidth={4} />
                      </g>
                      <text y={46} textAnchor="middle" fontSize="9" letterSpacing="2" fill="currentColor" fontFamily="var(--font-plex-mono)">
                        {f.name.toUpperCase()}
                      </text>
                    </g>
                  );
                })}
              </svg>
              <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2">
                {(Object.keys(KIND_STYLE) as RelationKind[]).map((k) => (
                  <li key={k} className="t-micro flex items-center gap-2 text-[color:var(--muted)]">
                    <svg width="26" height="6" aria-hidden>
                      <line x1="0" y1="3" x2="26" y2="3" stroke={KIND_STYLE[k].color} strokeWidth={KIND_STYLE[k].width} strokeDasharray={KIND_STYLE[k].dash} />
                    </svg>
                    {dict.houses.kinds[k]}
                  </li>
                ))}
              </ul>
              <ul className="mt-5 space-y-2 border-t border-[color:var(--line)] pt-4">
                {faction.relations.map((r, i) => {
                  const t = factions.find((f) => f.id === r.target);
                  return (
                    <li key={i}>
                      <SpoilerGate level={r.spoiler} lines={1}>
                        <p className="text-sm text-[color:var(--ink)]/80">
                          <span className="t-micro mr-2" style={{ color: KIND_STYLE[r.kind].color }}>
                            {dict.houses.kinds[r.kind]}
                          </span>
                          <strong className="font-semibold text-[color:var(--ink)]">{t?.name}</strong> — {r.label}
                        </p>
                      </SpoilerGate>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
