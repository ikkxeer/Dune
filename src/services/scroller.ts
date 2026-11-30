"use client";

import type Lenis from "lenis";

/**
 * Thin facade over the smooth-scroll engine so any component can navigate without
 * knowing whether Lenis is active (it is disabled for reduced motion).
 */
let lenis: Lenis | null = null;

export function registerLenis(instance: Lenis | null) {
  lenis = instance;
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
  const { immediate = false, offset = 0, duration = 2.2, onComplete } = options;
  if (lenis) {
    lenis.scrollTo(target, {
      immediate,
      offset,
      duration,
      force: true,
      lock: !immediate,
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

export function stopScroll() {
  lenis?.stop();
}

export function startScroll() {
  lenis?.start();
}
