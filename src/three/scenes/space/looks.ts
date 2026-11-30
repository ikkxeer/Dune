import type { PlanetId } from "@/content/types";

export interface PlanetLook {
  type: number;
  radius: number;
  /** Clear colour / backdrop base. */
  bg: string;
  /** Backdrop glow behind the planet. */
  glow: string;
  sun: string;
  sunIntensity: number;
  rim: string;
  rimStrength: number;
  /** World-space light direction (normalised at use). */
  light: [number, number, number];
  rotationSpeed: number;
  tilt: number;
}

/** Colour scripts for the five worlds: the whole scene is regraded when the visitor travels between them. */
export const LOOKS: Record<PlanetId, PlanetLook> = {
  arrakis: {
    type: 0,
    radius: 16,
    bg: "#0d0a07",
    glow: "#5a2f17",
    sun: "#ffd9a6",
    sunIntensity: 3.1,
    rim: "#f0a45e",
    rimStrength: 0.9,
    light: [-0.8, 0.28, 0.55],
    rotationSpeed: 0.012,
    tilt: 0.3,
  },
  caladan: {
    type: 1,
    radius: 15,
    bg: "#050d12",
    glow: "#173a49",
    sun: "#e6efff",
    sunIntensity: 2.7,
    rim: "#7cb9d8",
    rimStrength: 1.1,
    light: [0.75, 0.3, 0.6],
    rotationSpeed: 0.018,
    tilt: 0.2,
  },
  "giedi-prime": {
    type: 2,
    radius: 15,
    bg: "#040404",
    glow: "#2a2a2c",
    sun: "#f2f5ff",
    sunIntensity: 2.4,
    rim: "#a8adb4",
    rimStrength: 0.8,
    light: [-0.55, 0.15, 0.82],
    rotationSpeed: 0.01,
    tilt: 0.1,
  },
  kaitain: {
    type: 3,
    radius: 15,
    bg: "#0c0804",
    glow: "#6b5121",
    sun: "#fff0cc",
    sunIntensity: 3.0,
    rim: "#ffd78a",
    rimStrength: 1.2,
    light: [0.6, 0.45, 0.66],
    rotationSpeed: 0.014,
    tilt: 0.35,
  },
  "salusa-secundus": {
    type: 4,
    radius: 14,
    bg: "#0e0705",
    glow: "#4a190d",
    sun: "#ffb086",
    sunIntensity: 2.6,
    rim: "#c4553a",
    rimStrength: 0.9,
    light: [-0.35, 0.5, 0.78],
    rotationSpeed: 0.008,
    tilt: 0.45,
  },
};

/** Planets sit on a line; the camera travels along it. */
export const PLANET_SPACING = 78;
export const planetX = (index: number) => index * PLANET_SPACING;
