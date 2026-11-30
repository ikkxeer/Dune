import type { SceneKey } from "@/config/sections";

/**
 * Mutable, non-reactive runtime state shared between the DOM (GSAP/ScrollTrigger)
 * and the WebGL render loop. Written at scroll/pointer frequency and read inside
 * `useFrame`, so it must never trigger React renders.
 */
export const runtime = {
  /** Scroll progress (0..1) of each scene-driving section. */
  progress: {
    hero: 0,
    universe: 0,
    arrakis: 0,
    tech: 0,
    worm: 0,
    spice: 0,
    finale: 0,
  } satisfies Record<SceneKey, number>,
  /** Normalised pointer position (-1..1), smoothed by consumers. */
  pointer: { x: 0, y: 0, active: false },
  /** Raw pointer in CSS pixels. */
  pointerPx: { x: 0, y: 0 },
  /** Scroll velocity (px/frame, Lenis). */
  velocity: 0,
  /** Transition veil amount (0 clear → 1 fully covered) driven by scroll at scene boundaries. */
  veil: 0,
  /** Veil style: 0 sand dive, 1 sandstorm, 2 spice dissolve, 3 shadow, 4 fold-space. */
  veilMode: 0,
  /** Extra veil driven by time (intro reveal, fold-space jumps), combined with `veil`. */
  veilPulse: 0,
  /** True while every scene is temporarily visible so shaders can be precompiled. */
  prewarming: false,
  /** Screen-space horizon height (0 bottom → 1 top) for the heat-haze effect. */
  horizon: 0.45,
  /** Heat-haze strength requested by the active scene. */
  haze: 0,
  /** Worm proximity (0..1) — drives camera shake, grade and audio. */
  wormIntensity: 0,
  /** Elapsed time since the intro reveal started (s), used by the hero entrance. */
  revealStart: -1,
  /** Rotation requested by dragging the planet (radians). */
  globeDrag: { x: 0, y: 0 },
  /** Rotation requested by dragging the tech model (radians). */
  techDrag: { x: 0, y: 0 },
  /** Horizontal shift of the framing (fraction of the viewport width) so 3D subjects clear the UI. */
  viewShift: 0,
  /** Vertical counterpart of `viewShift` (fraction of the viewport height; positive moves the subject up). */
  viewShiftY: 0,
  /** Screen-space projections written by the canvas, read by DOM overlays (CSS px). */
  anchors: new Map<string, { x: number; y: number; visible: boolean }>(),
};

export type Runtime = typeof runtime;

/** Drag helpers kept next to the state they mutate so components never write to it directly. */
export function rotateGlobe(dx: number, dy: number) {
  runtime.globeDrag.x += dx;
  runtime.globeDrag.y = Math.max(-0.9, Math.min(0.9, runtime.globeDrag.y + dy));
}

export function resetGlobe() {
  runtime.globeDrag.x = 0;
  runtime.globeDrag.y = 0;
}

export function rotateTech(dx: number, dy: number) {
  runtime.techDrag.x += dx;
  runtime.techDrag.y = Math.max(-0.4, Math.min(1.1, runtime.techDrag.y + dy));
}

export function resetTechView() {
  runtime.techDrag.x = 0;
  runtime.techDrag.y = 0;
}
