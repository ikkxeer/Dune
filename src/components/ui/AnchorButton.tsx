"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { gsap } from "@/animations/gsap";
import { useExperience } from "@/stores/experience";
import { useSettings } from "@/stores/settings";
import { runtime } from "@/stores/runtime";

interface AnchorButtonProps {
  /** Key written by the canvas into `runtime.anchors`. */
  anchor: string;
  onActivate: () => void;
  label: string;
  className?: string;
  children?: ReactNode;
  /** Extra condition for showing the button (e.g. the section is active). */
  enabled?: boolean;
  selected?: boolean;
}

/**
 * A DOM button that follows a point projected from the 3D scene (planet markers, model hotspots,
 * hidden secrets). Position is updated on the shared GSAP ticker, never through React state.
 */
export function AnchorButton({ anchor, onActivate, label, className, children, enabled = true, selected }: AnchorButtonProps) {
  const ref = useRef<HTMLButtonElement>(null);
  const webgl = useExperience((s) => s.webgl);
  const reducedMotion = useExperience((s) => s.reducedMotion);
  const reducedEffects = useSettings((s) => s.reducedEffects);
  const active = enabled && webgl && !reducedMotion && !reducedEffects;
  useEffect(() => {
    const el = ref.current;
    if (!el || !active) return;
    let shown = false;
    const tick = () => {
      const a = runtime.anchors.get(anchor);
      const on = !!a?.visible;
      if (a && on) el.style.transform = `translate3d(${a.x.toFixed(1)}px, ${a.y.toFixed(1)}px, 0)`;
      if (on !== shown) {
        shown = on;
        el.style.opacity = on ? "1" : "0";
        el.style.visibility = on ? "visible" : "hidden";
        el.style.pointerEvents = on ? "auto" : "none";
        el.tabIndex = on ? 0 : -1;
      }
    };
    gsap.ticker.add(tick);
    return () => gsap.ticker.remove(tick);
  }, [anchor, active]);

  if (!active) return null;
  return (
    <button
      ref={ref}
      type="button"
      aria-label={label}
      aria-pressed={selected}
      onClick={onActivate}
      className={`fixed left-0 top-0 z-30 opacity-0 transition-opacity duration-500 ${className ?? ""}`}
      tabIndex={-1}
      style={{ pointerEvents: "none", visibility: "hidden" }}
    >
      {children}
    </button>
  );
}
