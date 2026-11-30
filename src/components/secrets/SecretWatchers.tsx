"use client";

import { useEffect } from "react";
import { useUnlock } from "@/hooks/useSecrets";
import { useExperience } from "@/stores/experience";

/** Passive secrets: the litany typed on the keyboard and the discipline of staying still. */
export function SecretWatchers() {
  const unlock = useUnlock();
  const introDone = useExperience((s) => s.introDone);

  useEffect(() => {
    if (!introDone) return;
    let buffer = "";
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLElement && /^(input|textarea|select)$/i.test(e.target.tagName)) return;
      if (e.key.length !== 1) return;
      buffer = (buffer + e.key.toLowerCase()).slice(-8);
      if (buffer.endsWith("fear") || buffer.endsWith("miedo")) unlock("litany");
    };
    window.addEventListener("keydown", onKey);

    // Water discipline: thirty seconds without touching anything.
    let timer = window.setTimeout(() => unlock("water-discipline"), 30000);
    const reset = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => unlock("water-discipline"), 30000);
    };
    const events = ["pointermove", "pointerdown", "wheel", "keydown", "touchstart"] as const;
    events.forEach((name) => window.addEventListener(name, reset, { passive: true }));

    return () => {
      window.removeEventListener("keydown", onKey);
      events.forEach((name) => window.removeEventListener(name, reset));
      window.clearTimeout(timer);
    };
  }, [introDone, unlock]);

  return null;
}
