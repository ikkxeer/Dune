import type { QualityTier } from "@/stores/experience";

export interface QualityProfile {
  /** Maximum device-pixel-ratio for the WebGL canvas. */
  maxDpr: number;
  /** Terrain grid resolution (vertices per side). */
  terrainSegments: number;
  /** Ambient sand particles. */
  sandParticles: number;
  /** Spice particles. */
  spiceParticles: number;
  /** Baleen filaments inside the worm's mouth. */
  wormTeeth: number;
  /** Radial / longitudinal segments of the worm body. */
  wormSegments: [number, number];
  /** Postprocessing stack enabled. */
  post: boolean;
  /** Screen-space heat haze. */
  heatHaze: boolean;
  /** Bloom pass. */
  bloom: boolean;
  /** Shader detail level used by #defines (0..2). */
  detail: 0 | 1 | 2;
}

export const QUALITY: Record<QualityTier, QualityProfile> = {
  high: {
    maxDpr: 1.75,
    terrainSegments: 448,
    sandParticles: 9000,
    spiceParticles: 60000,
    wormTeeth: 2400,
    wormSegments: [64, 220],
    post: true,
    heatHaze: true,
    bloom: true,
    detail: 2,
  },
  medium: {
    maxDpr: 1.25,
    terrainSegments: 320,
    sandParticles: 5000,
    spiceParticles: 30000,
    wormTeeth: 1400,
    wormSegments: [48, 160],
    post: true,
    heatHaze: false,
    bloom: true,
    detail: 1,
  },
  low: {
    maxDpr: 1,
    terrainSegments: 200,
    sandParticles: 2200,
    spiceParticles: 12000,
    wormTeeth: 600,
    wormSegments: [32, 110],
    post: false,
    heatHaze: false,
    bloom: false,
    detail: 0,
  },
};

export function detectWebGL2(): boolean {
  try {
    const canvas = document.createElement("canvas");
    const gl = canvas.getContext("webgl2");
    const ok = !!gl;
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
    return ok;
  } catch {
    return false;
  }
}

/** Heuristic first guess; the canvas later refines it with a live performance monitor. */
export function detectQuality(): QualityTier {
  const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
  const cores = nav.hardwareConcurrency ?? 4;
  const memory = nav.deviceMemory ?? 8;
  const coarse = window.matchMedia("(pointer: coarse)").matches;
  const small = Math.min(window.innerWidth, window.innerHeight) < 700;
  const saveData = nav.connection?.saveData === true;

  if (saveData || memory <= 2 || cores <= 2) return "low";
  if (coarse || small) return memory >= 6 && cores >= 8 ? "medium" : "low";
  if (cores >= 8 && memory >= 8) return "high";
  return "medium";
}

export function prefersReducedMotion(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
