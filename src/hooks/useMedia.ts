"use client";

import { useSyncExternalStore } from "react";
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

/** Pinned desktop layouts require both enough room and enabled motion. */
export function useCinematicDesktop() {
  const wide = useIsDesktop();
  const tall = useMedia("(min-height: 760px)");
  const reducedMotion = useMedia("(prefers-reduced-motion: reduce)");
  const reducedEffects = useSettings((s) => s.reducedEffects);
  return wide && tall && !reducedMotion && !reducedEffects;
}
