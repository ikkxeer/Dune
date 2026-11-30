"use client";

import { useEffect } from "react";
import { useUnlock } from "@/hooks/useSecrets";
import { useExperience } from "@/stores/experience";

/** Passive discoveries only count while the visitor is in the experience. */
export function SecretWatchers() {
  const unlock = useUnlock();
  const introDone = useExperience((s) => s.introDone);
  const hasLitany = useExperience((s) => s.secrets.includes("litany"));
  const hasWaterDiscipline = useExperience((s) => s.secrets.includes("water-discipline"));

  useEffect(() => {
    if (!introDone || hasLitany) return;
    let buffer = "";
    const onKey = (event: KeyboardEvent) => {
      if (event.isComposing || event.repeat || event.ctrlKey || event.metaKey || event.altKey) return;
      if (event.target instanceof HTMLElement && event.target.closest("input, textarea, select, [contenteditable], dialog")) return;
      if (event.key.length !== 1) return;
      buffer = (buffer + event.key.toLowerCase()).slice(-5);
      if (buffer.endsWith("fear") || buffer.endsWith("miedo")) unlock("litany");
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [introDone, hasLitany, unlock]);

  useEffect(() => {
    if (!introDone || hasWaterDiscipline) return;
    let timer = 0;
    const reset = () => {
      window.clearTimeout(timer);
      if (!document.hidden) timer = window.setTimeout(() => {
        if (!document.hidden && !document.querySelector("dialog[open]")) unlock("water-discipline");
      }, 30000);
    };
    const activity = ["pointermove", "pointerdown", "scroll", "keydown", "focusin"] as const;
    activity.forEach((event) => window.addEventListener(event, reset, { passive: true }));
    document.addEventListener("visibilitychange", reset);
    reset();
    return () => {
      window.clearTimeout(timer);
      activity.forEach((event) => window.removeEventListener(event, reset));
      document.removeEventListener("visibilitychange", reset);
    };
  }, [introDone, hasWaterDiscipline, unlock]);

  return null;
}
