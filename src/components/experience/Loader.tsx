"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "@/animations/gsap";
import { Wordmark } from "@/components/ui/Wordmark";
import { useI18n } from "@/i18n/I18nProvider";
import { useExperience } from "@/stores/experience";
import { currentStage, loadingProgress, useLoading } from "@/stores/loading";
import { useSettings } from "@/stores/settings";
import { runtime } from "@/stores/runtime";
import { SITE } from "@/config/site";
import { setSoundEnabled } from "@/services/audio/control";

/**
 * Cinematic loader: black frame, drifting sand, the title materialising in step with the
 * real loading progress, then the sand accelerating, the title dissolving and the desert
 * revealed through a sand veil. Durations shrink automatically on repeat visits.
 */
export function Loader() {
  const { dict } = useI18n();
  const root = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const mark = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const pct = useRef<HTMLSpanElement>(null);
  const [skipped, setSkipped] = useState(false);
  const speedRef = useRef({ v: 1 });
  const [gone, setGone] = useState(() => useExperience.getState().introDone);
  const [stage, setStage] = useState<"fonts" | "engine" | "terrain" | "shaders" | "ready">("fonts");
  const sound = useSettings((s) => s.sound);
  const reducedMotion = useExperience((s) => s.reducedMotion);
  const ready = useExperience((s) => s.webgl !== null);
  const reducedEffects = useSettings((s) => s.reducedEffects);
  const calm = reducedMotion || reducedEffects;

  /* sand particles on a 2D canvas */
  useEffect(() => {
    if (!ready || gone || calm || skipped) return;
    const cv = canvas.current;
    if (!cv) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;
    let w = 0;
    let h = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const resize = () => {
      w = cv.width = Math.floor(window.innerWidth * dpr);
      h = cv.height = Math.floor(window.innerHeight * dpr);
    };
    resize();
    window.addEventListener("resize", resize);
    const count = window.innerWidth < 700 ? 140 : 320;
    const grains = Array.from({ length: count }, () => ({ x: Math.random(), y: Math.random(), z: Math.random(), s: 0.4 + Math.random() }));
    let raf = 0;
    let last = performance.now();
    const draw = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      ctx.clearRect(0, 0, w, h);
      const speed = speedRef.current.v;
      for (const g of grains) {
        g.x += dt * (0.012 + g.z * 0.05) * speed;
        g.y += Math.sin(now * 0.0004 + g.s * 9) * dt * 0.004 * speed;
        if (g.x > 1.02) {
          g.x = -0.02;
          g.y = Math.random();
        }
        const a = (0.12 + g.z * 0.5) * (speed > 4 ? 1 : 0.8);
        ctx.fillStyle = `rgba(222,190,142,${a})`;
        const len = speed > 3 ? g.z * speed * 3.2 * dpr : 0;
        ctx.fillRect(g.x * w, g.y * h, (0.8 + g.z * 1.6) * dpr + len, (0.8 + g.z * 1.2) * dpr);
      }
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, [ready, gone, calm, skipped]);

  useEffect(() => {
    if (!ready || gone) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSkipped(true);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [ready, gone]);

  /* progress choreography */
  useEffect(() => {
    if ((!ready && !calm) || gone) return;
    const seen = (() => {
      try {
        return sessionStorage.getItem(SITE.introSessionKey) === "1";
      } catch {
        return false;
      }
    })();
    const minMs = seen ? 0 : 1100;
    const start = performance.now();
    let shown = 0;
    let raf = 0;
    let timeline: gsap.core.Timeline | undefined;

    const elapsedOverBudget = () => performance.now() - start >= 8000;
    const finish = () => {
      try {
        sessionStorage.setItem(SITE.introSessionKey, "1");
      } catch {
        /* ignore */
      }
      if (calm || skipped || location.hash) {
        useExperience.getState().setIntroDone(true, true);
        setGone(true);
        return;
      }
      const fast = seen || elapsedOverBudget();
      const tl = timeline = gsap.timeline({
        defaults: { ease: "power2.inOut" },
        onComplete: () => setGone(true),
      });
      if (!fast) {
        tl.to(speedRef.current, { v: 6, duration: 0.9, ease: "power3.in" });
        tl.to(mark.current, { opacity: 0, letterSpacing: "0.5em", filter: "blur(6px)", duration: 1, ease: "power2.out" }, 0.3);
        tl.to(root.current?.querySelectorAll(".loader-meta") ?? [], { opacity: 0, duration: 0.8 }, 0.2);
      } else {
        tl.to(mark.current, { opacity: 0, duration: 0.5 }, 0);
        tl.to(root.current?.querySelectorAll(".loader-meta") ?? [], { opacity: 0, duration: 0.3 }, 0);
      }
      const revealAt = fast ? 0.22 : 0.8;
      tl.add(() => {
        useExperience.getState().setIntroDone(true);
        if (useExperience.getState().webgl) {
          runtime.veilMode = 0;
          runtime.veilPulse = 1;
          gsap.to(runtime, { veilPulse: 0, duration: fast ? 0.9 : 1.6, ease: "power2.inOut", delay: 0.15 });
        }
      }, revealAt);
      tl.to(root.current, { opacity: 0, duration: fast ? 0.25 : 0.65, ease: "power1.inOut" }, revealAt + 0.1);
    };

    const tick = () => {
      const state = useLoading.getState();
      const real = loadingProgress(state);
      setStage((prev) => {
        const next = currentStage(state);
        return prev === next ? prev : next;
      });
      const elapsed = performance.now() - start;
      if (skipped || calm || location.hash || elapsedOverBudget()) {
        finish();
        return;
      }
      const paced = minMs ? Math.min(1, elapsed / minMs) : 1;
      const target = Math.min(real, 0.15 + paced * 0.85);
      shown += (Math.min(target, 1) - shown) * 0.07;
      if (shown > 0.9995 || (real >= 1 && paced >= 1 && shown > 0.985)) shown = 1;
      if (mark.current) mark.current.style.clipPath = `inset(-10% ${(1 - Math.min(1, shown * 1.04)) * 100}% -10% 0)`;
      if (bar.current) bar.current.style.transform = `scaleX(${shown})`;
      if (pct.current) pct.current.textContent = String(Math.round(shown * 100)).padStart(3, "0");
      if (shown >= 1) {
        finish();
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      timeline?.kill();
    };
  }, [ready, gone, calm, skipped]);

  if (gone || !ready || calm) return null;

  return (
    <div ref={root} className="fixed inset-0 z-[100] overflow-hidden bg-void text-bone">
      <canvas ref={canvas} className="absolute inset-0 h-full w-full" aria-hidden />
      <div className="vignette !z-0" aria-hidden />

      <div className="loader-meta absolute left-[var(--gutter)] right-[var(--gutter)] top-6 flex items-start justify-between t-micro text-sand/70">
        <span>ARRAKIS · 0° 00′ · {dict.loader.label}</span>
        <span className="hidden sm:inline">{dict.disclaimer.short}</span>
      </div>

      <div className="absolute inset-0 grid place-items-center px-6">
        <div ref={mark} className="w-[min(78vw,980px)] text-bone" style={{ clipPath: "inset(-10% 100% -10% 0)" }}>
          <Wordmark title="DUNE" />
        </div>
      </div>

      <div className="loader-meta absolute bottom-0 left-0 right-0 px-[var(--gutter)] pb-7">
        <div className="mb-4 flex items-end justify-between gap-6">
          <p role="status" className="t-kicker text-sand/80">{dict.loader.stages[stage]}</p>
          <p aria-hidden className="font-mono text-3xl tabular-nums text-bone/90 sm:text-5xl">
            <span ref={pct}>000</span>
            <span className="ml-1 text-sm text-sand/60">%</span>
          </p>
        </div>
        <div className="h-px w-full bg-bone/15">
          <div ref={bar} className="h-full origin-left bg-spice" style={{ transform: "scaleX(0)" }} />
        </div>
        <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            className="btn-ghost"
            onClick={() => setSkipped(true)}
          >
            {dict.loader.skip} →
          </button>
          {!sound ? (
            <button type="button" className="btn-ghost" onClick={() => void setSoundEnabled(true)}>
              {dict.loader.soundHint}
            </button>
          ) : (
            <span className="t-micro text-sand/60">♪ {dict.nav.sound}</span>
          )}
        </div>
      </div>
    </div>
  );
}
