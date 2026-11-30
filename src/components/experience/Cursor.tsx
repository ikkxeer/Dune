"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/animations/gsap";
import { useMedia } from "@/hooks/useMedia";
import { useExperience } from "@/stores/experience";
import { useSettings } from "@/stores/settings";

/** A subtle pointer accent that leaves the browser's cursor affordances available. */
export function Cursor() {
  const ring = useRef<HTMLDivElement>(null);
  const fine = useMedia("(hover: hover) and (pointer: fine)");
  const reducedMotion = useExperience((s) => s.reducedMotion);
  const reducedEffects = useSettings((s) => s.reducedEffects);
  const enabled = fine && !reducedMotion && !reducedEffects;

  useEffect(() => {
    const element = ring.current;
    if (!enabled || !element) return;
    const moveX = gsap.quickTo(element, "x", { duration: 0.2, ease: "power2.out" });
    const moveY = gsap.quickTo(element, "y", { duration: 0.2, ease: "power2.out" });
    let current: Element | null = null;
    const update = (target: Element | null) => {
      if (current === target) return;
      current = target;
      gsap.to(element, { opacity: target ? 0.65 : 0, scale: target ? 1 : 0.65, duration: 0.18, overwrite: "auto" });
    };
    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      if (event.target instanceof Element) update(event.target.closest("a[href], button, [data-cursor]"));
      moveX(event.clientX);
      moveY(event.clientY);
    };
    const leave = () => update(null);
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("blur", leave);
    document.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("blur", leave);
      document.removeEventListener("pointerleave", leave);
      gsap.killTweensOf(element);
    };
  }, [enabled]);

  if (!enabled) return null;
  return (
    <div ref={ring} aria-hidden className="pointer-events-none fixed -left-4 -top-4 z-[150] size-8 rounded-full border border-spice opacity-0" />
  );
}
