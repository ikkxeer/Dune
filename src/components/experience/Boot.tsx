"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger, setupGsap } from "@/animations/gsap";
import { registerLenis, startScroll } from "@/services/scroller";
import { detectQuality, detectWebGL2, prefersReducedMotion } from "@/services/quality";
import { syncSecrets, useExperience } from "@/stores/experience";
import { useLoading } from "@/stores/loading";
import { useSettings } from "@/stores/settings";
import { runtime } from "@/stores/runtime";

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
    if (process.env.NODE_ENV !== "production") (window as unknown as Record<string, unknown>).__dune = { runtime, useExperience, useLoading, ScrollTrigger };
    setupGsap();
    void useSettings.persist?.rehydrate();
    const exp = useExperience.getState();
    exp.setReducedMotion(prefersReducedMotion());
    const stopSecretSync = syncSecrets();
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => useExperience.getState().setReducedMotion(mq.matches);
    mq.addEventListener("change", onChange);

    void document.fonts.ready.then(() => useLoading.getState().report("fonts", 1));

    return () => {
      mq.removeEventListener("change", onChange);
      stopSecretSync();
    };
  }, []);

  useEffect(() => {
    if (reducedMotion || reducedEffects || useExperience.getState().reducedMotion || useSettings.getState().reducedEffects) return;
    if (useExperience.getState().webgl !== null) return;
    const frame = requestAnimationFrame(() => {
      const webgl = detectWebGL2();
      useExperience.getState().setQuality(detectQuality());
      useExperience.getState().setWebgl(webgl);
      useLoading.getState().setSkipGraphics(!webgl);
    });
    return () => cancelAnimationFrame(frame);
  }, [reducedMotion, reducedEffects]);

  /* html data attributes */
  useEffect(() => {
    const el = document.documentElement;
    el.dataset.effects = reducedMotion || reducedEffects ? "reduced" : "full";
    return () => { delete el.dataset.effects; };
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
    const onRelease = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") onLeave();
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerup", onRelease);
    window.addEventListener("pointercancel", onRelease);
    window.addEventListener("blur", onLeave);
    document.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onRelease);
      window.removeEventListener("pointercancel", onRelease);
      window.removeEventListener("blur", onLeave);
      runtime.pointer.active = false;
      document.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  /* smooth scroll, locked until the intro ends */
  useEffect(() => {
    if (reducedMotion || reducedEffects) {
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

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      registerLenis(null);
      runtime.velocity = 0;
    };
  }, [reducedMotion, reducedEffects]);

  /* unlock scrolling once the intro has finished and recompute every trigger */
  useEffect(() => {
    if (!introDone) return;
    startScroll();
    const frame = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(frame);
  }, [introDone]);

  return null;
}
