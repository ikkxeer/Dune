"use client";

import type Lenis from "lenis";
import { useExperience } from "@/stores/experience";
import { useSettings } from "@/stores/settings";

/**
 * Thin facade over the smooth-scroll engine so any component can navigate without
 * knowing whether Lenis is active (it is disabled for reduced motion).
 */
let lenis: Lenis | null = null;
let scrollLocks = 0;

export function registerLenis(instance: Lenis | null) {
  lenis = instance;
  if (scrollLocks) lenis?.stop();
}

export function getLenis() {
  return lenis;
}

export interface ScrollOptions {
  immediate?: boolean;
  offset?: number;
  duration?: number;
  onComplete?: () => void;
}

export function scrollToTarget(target: string | HTMLElement | number, options: ScrollOptions = {}) {
  const { offset = 0, duration = 1.3, onComplete } = options;
  const immediate = options.immediate || useExperience.getState().reducedMotion || useSettings.getState().reducedEffects;
  if (lenis) {
    lenis.scrollTo(target, {
      immediate,
      offset,
      duration,
      force: true,
      lock: false,
      easing: (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2),
      onComplete: () => onComplete?.(),
    });
    return;
  }
  let top = 0;
  if (typeof target === "number") top = target;
  else {
    const el = typeof target === "string" ? document.querySelector<HTMLElement>(target) : target;
    if (!el) return;
    top = el.getBoundingClientRect().top + window.scrollY;
  }
  window.scrollTo({ top: top + offset, behavior: immediate ? "instant" : "smooth" });
  if (onComplete) window.setTimeout(onComplete, immediate ? 0 : 900);
}

export function startScroll() {
  if (!scrollLocks) lenis?.start();
}

/** Includes native scrolling when smooth scrolling is disabled. */
export function lockScroll() {
  scrollLocks += 1;
  document.documentElement.dataset.scrollLocked = "";
  lenis?.stop();
  return () => {
    scrollLocks -= 1;
    if (scrollLocks > 0) return;
    delete document.documentElement.dataset.scrollLocked;
    if (useExperience.getState().introDone) lenis?.start();
  };
}

export function goToChapter(id: string) {
  const chapter = document.getElementById(id);
  if (!chapter) return;
  if (location.hash !== "#" + id) history.pushState(history.state, "", "#" + id);
  const heading = chapter.querySelector<HTMLElement>("h1, h2") ?? chapter;
  heading.tabIndex = -1;
  heading.focus({ preventScroll: true });
  scrollToTarget(chapter);
}
