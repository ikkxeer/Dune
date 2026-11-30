"use client";

import { useEffect, useRef, type DependencyList, type RefObject } from "react";
import { gsap, ScrollTrigger, setupGsap } from "@/animations/gsap";
import { useExperience } from "@/stores/experience";
import { useSettings } from "@/stores/settings";

export interface GsapScope {
  gsap: typeof gsap;
  ScrollTrigger: typeof ScrollTrigger;
  /** True when motion should be minimal (OS preference or the visitor's own switch). */
  reduced: boolean;
  /** Finishes any pending cleanup on teardown. */
  onCleanup: (fn: () => void) => void;
}

/**
 * Runs a GSAP setup function inside a `gsap.context` scoped to the returned ref and
 * reverts every tween and ScrollTrigger it created on unmount or when `deps` change.
 */
export function useGsap<T extends HTMLElement = HTMLElement>(
  setup: (scope: GsapScope, root: T) => void,
  deps: DependencyList = [],
): RefObject<T | null> {
  const ref = useRef<T | null>(null);
  const reducedMotion = useExperience((s) => s.reducedMotion);
  const reducedEffects = useSettings((s) => s.reducedEffects);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    setupGsap();
    const cleanups: Array<() => void> = [];
    const ctx = gsap.context(() => {
      const reduced = useExperience.getState().reducedMotion || useSettings.getState().reducedEffects;
      setup({ gsap, ScrollTrigger, reduced, onCleanup: (fn) => cleanups.push(fn) }, root);
    }, root);
    return () => {
      cleanups.forEach((fn) => fn());
      ctx.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reducedMotion, reducedEffects, ...deps]);

  return ref;
}
