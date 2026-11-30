"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger, setupGsap } from "@/animations/gsap";
import { registerLenis } from "@/services/scroller";
import { detectQuality, detectWebGL2, prefersReducedMotion } from "@/services/quality";
import { getAudio } from "@/services/audio/engine";
import { useExperience } from "@/stores/experience";
import { useLoading } from "@/stores/loading";
import { useSettings } from "@/stores/settings";
import { runtime } from "@/stores/runtime";
import type { SecretId } from "@/content/types";

/**
 * Client bootstrap: capability detection, persisted settings, smooth scrolling,
 * pointer tracking and tab-visibility handling. Renders nothing.
 */
export function Boot() {
  const reducedMotion = useExperience((s) => s.reducedMotion);
  const reducedEffects = useSettings((s) => s.reducedEffects);
  const introDone = useExperience((s) => s.introDone);

  /* capabilities + persisted state */
  useEffect(() => {
    // Debug / still-capture hook (see scripts/capture-stills.ts). Always on in development, opt-in (?capture=1) in production.
    if (process.env.NODE_ENV !== "production" || new URLSearchParams(window.location.search).has("capture")) {
      (window as unknown as Record<string, unknown>).__dune = { runtime, useExperience, useLoading, ScrollTrigger };
    }
    setupGsap();
    void useSettings.persist.rehydrate();
    const exp = useExperience.getState();
    const webgl = detectWebGL2();
    exp.setWebgl(webgl);
    exp.setQuality(detectQuality());
    exp.setReducedMotion(prefersReducedMotion());
    if (!webgl) useLoading.getState().setSkipGraphics(true);
    try {
      const raw = localStorage.getItem("dune:secrets");
      if (raw) exp.setSecrets((JSON.parse(raw) as SecretId[]).filter((s) => typeof s === "string"));
    } catch {
      /* corrupted storage is ignored */
    }
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => useExperience.getState().setReducedMotion(mq.matches);
    mq.addEventListener("change", onChange);

    void document.fonts.ready.then(() => useLoading.getState().report("fonts", 1));

    const onVisibility = () => getAudio().setPaused(document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      mq.removeEventListener("change", onChange);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  /* html data attributes */
  useEffect(() => {
    const el = document.documentElement;
    el.dataset.effects = reducedMotion || reducedEffects ? "reduced" : "full";
    const fine = window.matchMedia("(pointer: fine)").matches;
    el.dataset.cursor = fine && !reducedMotion ? "on" : "off";
  }, [reducedMotion, reducedEffects]);

  /* pointer */
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      runtime.pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      runtime.pointer.y = -((e.clientY / window.innerHeight) * 2 - 1);
      runtime.pointer.active = true;
      runtime.pointerPx.x = e.clientX;
      runtime.pointerPx.y = e.clientY;
    };
    const onLeave = () => {
      runtime.pointer.active = false;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  /* smooth scroll, locked until the intro ends */
  useEffect(() => {
    if (reducedMotion) {
      registerLenis(null);
      return;
    }
    const lenis = new Lenis({ autoRaf: false, lerp: 0.085, wheelMultiplier: 0.9, smoothWheel: true, anchors: false });
    registerLenis(lenis);
    if (!useExperience.getState().introDone) lenis.stop();
    lenis.on("scroll", () => {
      runtime.velocity = lenis.velocity;
      ScrollTrigger.update();
    });
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      registerLenis(null);
    };
  }, [reducedMotion]);

  /* unlock scrolling once the intro has finished and recompute every trigger */
  useEffect(() => {
    if (!introDone) return;
    void import("@/services/scroller").then(({ startScroll }) => startScroll());
    const id = window.setTimeout(() => ScrollTrigger.refresh(), 300);
    return () => window.clearTimeout(id);
  }, [introDone]);

  return null;
}
