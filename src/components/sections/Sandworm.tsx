"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/animations/gsap";
import { revealLines } from "@/animations/reveal";
import { useBundle } from "@/components/experience/ContentContext";
import { CanonBadge } from "@/components/ui/CanonBadge";
import { ChapterMark } from "@/components/ui/ChapterMark";
import { RichText } from "@/components/ui/RichText";
import { SpoilerGate } from "@/components/ui/SpoilerGate";
import { useMedia } from "@/hooks/useMedia";
import { useGsap } from "@/hooks/useGsap";
import { useUnlock } from "@/hooks/useSecrets";
import { useI18n } from "@/i18n/I18nProvider";
import { runtime } from "@/stores/runtime";
import { useExperience } from "@/stores/experience";

/** Progress windows (0..1 of the sequence) in which each phase's copy is on screen. */
const WINDOWS: [number, number][] = [
  [0.0, 0.17],
  [0.17, 0.38],
  [0.38, 0.58],
  [0.58, 0.8],
  [0.84, 1.0],
];

export function Sandworm() {
  const { sandworm } = useBundle();
  const { dict } = useI18n();
  const compact = useMedia("(max-width: 639px), (max-height: 679px)");
  const unlock = useUnlock();
  const meter = useRef<HTMLDivElement>(null);
  const readout = useRef<HTMLSpanElement>(null);
  const sign = useRef<HTMLParagraphElement>(null);
  const hold = useRef<{ start: number; raf: number; fired: boolean } | null>(null);
  const holdBar = useRef<HTMLSpanElement>(null);

  const root = useGsap<HTMLElement>(({ gsap: g, reduced }, el) => {
    if (reduced || compact) return;
    revealLines(el.querySelector("[data-sw-title]")!, { start: "top 90%" });
    el.querySelectorAll("[data-sw-topic]").forEach((t) => {
      t.querySelectorAll("[data-lines]").forEach((n) => revealLines(n, { start: "top 90%" }));
    });
    const track = el.querySelector("[data-scene-track]")!;
    const phases = el.querySelectorAll<HTMLElement>("[data-phase]");
    g.set(phases, { opacity: 0, y: 40 });
    phases.forEach((phase, i) => {
      const [a, b] = WINDOWS[i]!;
      const lines = phase.querySelectorAll("[data-p]");
      g.timeline({ scrollTrigger: { trigger: track, start: () => `top+=${a * (track.clientHeight - innerHeight)} top`, end: () => `top+=${b * (track.clientHeight - innerHeight)} top`, scrub: 0.5 } })
        .fromTo(phase, { opacity: 0, y: 50 }, { opacity: 1, y: 0, ease: "power2.out", duration: 0.2 })
        .fromTo(lines, { yPercent: 40, opacity: 0 }, { yPercent: 0, opacity: 1, stagger: 0.06, ease: "power2.out", duration: 0.25 }, 0)
        .to(phase, { opacity: i === 4 ? 1 : 0, y: i === 4 ? 0 : -50, ease: "power2.in", duration: 0.2 }, 0.8);
    });
    g.fromTo("[data-sw-hud]", { opacity: 0 }, { opacity: 1, ease: "none", scrollTrigger: { trigger: track, start: "top 60%", end: "top top", scrub: true } });
  }, [compact]);

  /* seismic meter, driven straight from the render state */
  useEffect(() => {
    const tick = () => {
      const v = runtime.wormIntensity;
      if (meter.current) meter.current.style.transform = `scaleY(${Math.max(0.02, v).toFixed(3)})`;
      if (readout.current) readout.current.textContent = String(Math.round(v * 100)).padStart(3, "0");
      if (sign.current) sign.current.style.opacity = v > 0.22 && v < 0.85 ? String(0.5 + 0.5 * Math.sin(performance.now() / 160)) : "0.25";
    };
    gsap.ticker.add(tick);
    return () => gsap.ticker.remove(tick);
  }, []);

  /* the thumper: hold to hammer the sand */
  useEffect(() => () => {
    if (hold.current) cancelAnimationFrame(hold.current.raf);
  }, []);

  const startHold = () => {
    if (hold.current) return;
    const state = { start: performance.now(), raf: 0, fired: false };
    hold.current = state;
    const loop = () => {
      const k = Math.min(1, (performance.now() - state.start) / 1100);
      if (holdBar.current) holdBar.current.style.transform = `scaleX(${k})`;
      if (k >= 1 && !state.fired) {
        state.fired = true;
        useExperience.getState().triggerThumper();
        unlock("thumper");
      }
      if (!state.fired) state.raf = requestAnimationFrame(loop);
    };
    state.raf = requestAnimationFrame(loop);
  };
  const endHold = () => {
    if (hold.current) cancelAnimationFrame(hold.current.raf);
    hold.current = null;
    if (holdBar.current) holdBar.current.style.transform = "scaleX(0)";
  };

  return (
    <section id="sandworm" data-section="sandworm" ref={root} aria-labelledby="sandworm-title" className="relative">
      <div data-scene-track data-flow={compact || undefined} data-reading-track="worm" className="relative h-[620svh]">
        <div data-reading-stage className="sticky top-0 h-svh overflow-hidden">
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,rgb(8_8_7/0.5),transparent_30%,transparent_55%,rgb(8_8_7/0.7))]" aria-hidden />
          <div data-reading-heading className="absolute inset-x-[var(--gutter)] top-[calc(var(--header-h)+0.5rem)]">
            <ChapterMark numeral="06" kicker={dict.sandworm.kicker} coords="SHAI-HULUD" className="text-bone/80" />
            <h2 id="sandworm-title" data-sw-title className="t-display mt-5 !text-[clamp(2rem,5vw,5.2rem)]">
              {dict.sandworm.title}
            </h2>
            <p className="t-lead mt-2 text-sand">{dict.sandworm.subtitle}</p>
          </div>

          {/* phase copy */}
          <div data-reading-copy className="absolute inset-x-[var(--gutter)] bottom-[clamp(5rem,14vh,9rem)] max-w-[min(34rem,100%)] lg:max-w-[28rem]">
            <div data-reading-list className="relative h-[clamp(14rem,36vh,22rem)]">
              {sandworm.phases.map((phase, i) => (
                <div key={phase.id} data-phase className="absolute inset-x-0 bottom-0">
                  <p data-p className="t-kicker text-spice">
                    {phase.kicker}
                  </p>
                  <h3 data-p className="t-title mt-3 !text-[clamp(1.4rem,2.8vw,2.8rem)]">
                    {phase.title}
                  </h3>
                  <p data-p className="t-body mt-4 !text-[0.95rem] !leading-[1.65] !text-bone/85">
                    <RichText text={phase.body} />
                  </p>
                  <p data-p className="t-micro mt-4 text-bone/40">
                    {String(i + 1).padStart(2, "0")} / {String(sandworm.phases.length).padStart(2, "0")}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* HUD */}
          <div data-sw-hud data-reading-hide className="pointer-events-none absolute bottom-[clamp(5rem,14vh,9rem)] right-[var(--gutter)] flex items-end gap-4 text-bone">
            <div className="text-right">
              <p className="t-micro text-sand/70">{dict.sandworm.intensity}</p>
              <p className="font-mono text-4xl tabular-nums">
                <span ref={readout}>000</span>
                <span className="ml-1 text-xs text-sand/60">%</span>
              </p>
              <p ref={sign} className="t-micro mt-2 text-spice opacity-25">
                ◆ {dict.sandworm.wormsign}
              </p>
            </div>
            <div className="relative h-40 w-[3px] overflow-hidden bg-bone/15 sm:h-56">
              <div ref={meter} className="absolute inset-x-0 bottom-0 h-full origin-bottom bg-spice" style={{ transform: "scaleY(0.02)" }} />
            </div>
          </div>

          {/* thumper secret */}
          <div data-reading-action className="absolute inset-x-0 bottom-5 flex justify-center">
            <button
              type="button"
              className="btn-ghost group relative overflow-hidden border border-bone/20 px-4 py-2 text-bone/55 hover:text-bone"
              onPointerDown={startHold}
              onPointerUp={endHold}
              onPointerLeave={endHold}
              onPointerCancel={endHold}
              onKeyDown={(e) => {
                if (e.key !== " " && e.key !== "Enter") return;
                e.preventDefault();
                startHold();
              }}
              onKeyUp={(e) => {
                if (e.key === " " || e.key === "Enter") endHold();
              }}
              onBlur={endHold}
              onClick={(e) => {
                if (e.detail === 0 && !hold.current) {
                  useExperience.getState().triggerThumper();
                  unlock("thumper");
                }
              }}
              aria-label={dict.secrets.thumper}
              data-cursor="hold"
            >
              <span ref={holdBar} className="absolute inset-0 origin-left bg-spice/30" style={{ transform: "scaleX(0)" }} aria-hidden />
              <span className="relative">◆ {dict.secrets.thumperShort}</span>
            </button>
          </div>
        </div>
      </div>

      {/* what the Fremen know */}
      <div className="relative bg-gradient-to-b from-void/0 via-void/85 to-void px-[var(--gutter)] pb-[16vh] pt-[18vh]">
        <p className="t-kicker text-spice">{dict.sandworm.subtitle}</p>
        <h3 className="t-title mt-4 max-w-[16ch]">{dict.sandworm.topicsTitle}</h3>
        <p className="t-lead mt-8 max-w-[38ch] text-sand">
          <RichText text={sandworm.names} />
        </p>
        <ol className="mt-16 grid gap-x-16 md:grid-cols-2">
          {sandworm.topics.map((topic, i) => (
            <li key={topic.id} data-sw-topic className="border-t border-bone/15 py-8">
              <div className="flex items-baseline justify-between gap-6">
                <h4 data-lines className="t-heading">
                  <span className="mr-3 text-spice">{String(i + 1).padStart(2, "0")}</span>
                  {topic.title}
                </h4>
                <CanonBadge canon={topic.canon} />
              </div>
              <div className="mt-4">
                <SpoilerGate level={topic.spoiler}>
                  <p data-lines className="t-body !text-bone/75">
                    <RichText text={topic.body} />
                  </p>
                </SpoilerGate>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
