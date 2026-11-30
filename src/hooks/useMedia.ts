"use client";

import { useSyncExternalStore } from "react";
import { useExperience } from "@/stores/experience";
import { useSettings } from "@/stores/settings";

/** SSR-safe media query hook (returns `fallback` on the server and during hydration). */
export function useMedia(query: string, fallback = false): boolean {
  return useSyncExternalStore(
    (notify) => {
      const mq = window.matchMedia(query);
      mq.addEventListener("change", notify);
      return () => mq.removeEventListener("change", notify);
    },
    () => window.matchMedia(query).matches,
    () => fallback,
  );
}

export const useIsDesktop = () => useMedia("(min-width: 1024px)");
export const useIsTouch = () => useMedia("(pointer: coarse)");

/** True when the visitor wants minimal motion (OS preference or the in-page switch). */
export function useCalm(): boolean {
  const os = useExperience((s) => s.reducedMotion);
  const own = useSettings((s) => s.reducedEffects);
  return os || own;
}
