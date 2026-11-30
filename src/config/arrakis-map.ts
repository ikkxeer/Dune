import type { ArrakisLocationId, PlanetId } from "@/content/types";

/**
 * Schematic marker positions on the Arrakis globe (degrees). They mirror `content/planets.ts`
 * and are a visual interpretation: the novels give no exact coordinates.
 */
export const ARRAKIS_MARKERS: { id: ArrakisLocationId; lat: number; lon: number }[] = [
  { id: "arrakeen", lat: 62, lon: -24 },
  { id: "shield-wall", lat: 57, lon: -10 },
  { id: "sietch-tabr", lat: 44, lon: 14 },
  { id: "polar", lat: 80, lon: 70 },
  { id: "deep-desert", lat: 5, lon: -60 },
  { id: "spice-fields", lat: -20, lon: 40 },
];

export const PLANET_ORDER: PlanetId[] = ["arrakis", "caladan", "giedi-prime", "kaitain", "salusa-secundus"];
