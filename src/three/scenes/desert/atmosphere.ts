import * as THREE from "three";
import { lerp, smoothstep } from "@/lib/noise";

/**
 * Atmosphere shared by every desert material (terrain, sky, rocks, particles).
 * The uniform objects are shared by reference, so updating them once per frame
 * updates all materials.
 */
export function createAtmosphere() {
  return {
    uSunDir: { value: new THREE.Vector3(0, 0.1, -1).normalize() },
    uSunColor: { value: new THREE.Color() },
    uSkyZenith: { value: new THREE.Color() },
    uSkyHorizon: { value: new THREE.Color() },
    uFogColor: { value: new THREE.Color() },
    uGroundBounce: { value: new THREE.Color() },
    uFogDensity: { value: 0.0011 },
    uTime: { value: 0 },
    uNight: { value: 0 },
    uDust: { value: 0 },
  };
}

export type Atmosphere = ReturnType<typeof createAtmosphere>;

export interface AtmosphereState {
  sunAzimuth: number;
  sunElevation: number;
  sunIntensity: number;
  sun: string;
  zenith: string;
  horizon: string;
  fog: string;
  bounce: string;
  fogDensity: number;
  night: number;
  dust: number;
}

/** Midday-to-dusk looks used by the hero, the worm sequence and the finale. */
export const LOOKS = {
  dawnHaze: {
    sunAzimuth: -0.3,
    sunElevation: 0.075,
    sunIntensity: 3.1,
    sun: "#ffd7a3",
    zenith: "#8e887e",
    horizon: "#e1c7a0",
    fog: "#d2b18a",
    bounce: "#7a583c",
    fogDensity: 0.00105,
    night: 0,
    dust: 0.15,
  },
  wormDust: {
    sunAzimuth: 0.52,
    sunElevation: 0.075,
    sunIntensity: 2.8,
    sun: "#ffbf78",
    zenith: "#77655d",
    horizon: "#d8aa75",
    fog: "#bc885b",
    bounce: "#7b4c32",
    fogDensity: 0.00124,
    night: 0,
    dust: 0.27,
  },
  wormStorm: {
    sunAzimuth: 0.52,
    sunElevation: 0.08,
    sunIntensity: 2.15,
    sun: "#ff9f59",
    zenith: "#68493e",
    horizon: "#b47d52",
    fog: "#ab6e44",
    bounce: "#643724",
    fogDensity: 0.00195,
    night: 0,
    dust: 0.73,
  },
  sunset: {
    sunAzimuth: -0.12,
    sunElevation: 0.012,
    sunIntensity: 2.4,
    sun: "#ff9a52",
    zenith: "#4f4a50",
    horizon: "#c98656",
    fog: "#a8724d",
    bounce: "#4a2e22",
    fogDensity: 0.0012,
    night: 0,
    dust: 0.2,
  },
  night: {
    sunAzimuth: 0.55,
    sunElevation: 0.32,
    sunIntensity: 0.55,
    sun: "#9fb3d6",
    zenith: "#05070c",
    horizon: "#18202c",
    fog: "#121820",
    bounce: "#0b0b10",
    fogDensity: 0.0009,
    night: 1,
    dust: 0,
  },
} satisfies Record<string, AtmosphereState>;

const tmpA = new THREE.Color();
const tmpB = new THREE.Color();

function mixColor(target: THREE.Color, a: string, b: string, t: number) {
  tmpA.set(a);
  tmpB.set(b);
  target.copy(tmpA).lerp(tmpB, t);
}

export function sunDirection(azimuth: number, elevation: number, target = new THREE.Vector3()) {
  return target.set(Math.sin(azimuth) * Math.cos(elevation), Math.sin(elevation), -Math.cos(azimuth) * Math.cos(elevation)).normalize();
}

/** Writes an interpolated look into the shared uniforms. */
export function applyLook(atmo: Atmosphere, a: AtmosphereState, b: AtmosphereState, t: number) {
  const k = smoothstep(0, 1, t);
  sunDirection(lerp(a.sunAzimuth, b.sunAzimuth, k), lerp(a.sunElevation, b.sunElevation, k), atmo.uSunDir.value);
  mixColor(atmo.uSunColor.value, a.sun, b.sun, k);
  atmo.uSunColor.value.multiplyScalar(lerp(a.sunIntensity, b.sunIntensity, k));
  mixColor(atmo.uSkyZenith.value, a.zenith, b.zenith, k);
  mixColor(atmo.uSkyHorizon.value, a.horizon, b.horizon, k);
  mixColor(atmo.uFogColor.value, a.fog, b.fog, k);
  mixColor(atmo.uGroundBounce.value, a.bounce, b.bounce, k);
  atmo.uFogDensity.value = lerp(a.fogDensity, b.fogDensity, k);
  atmo.uNight.value = lerp(a.night, b.night, k);
  atmo.uDust.value = lerp(a.dust, b.dust, k);
}
