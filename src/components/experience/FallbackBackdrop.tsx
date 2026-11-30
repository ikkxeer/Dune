"use client";

import { Photo } from "@/components/ui/Photo";
import { useExperience } from "@/stores/experience";
import type { PlanetId } from "@/content/types";
import type { SectionId } from "@/config/sections";

const BACKDROP: Partial<Record<SectionId, string>> = {
  home: "still:still-hero",
  universe: "desert-night",
  technology: "brutalist-1",
  sandworm: "still:still-worm",
  spice: "still:still-spice",
  finale: "still:still-finale",
};

const PLANETS: Record<PlanetId, string> = {
  arrakis: "still:still-arrakis",
  caladan: "still:still-caladan",
  "giedi-prime": "still:still-giedi",
  kaitain: "brion-tomb",
  "salusa-secundus": "wadi-rum-3",
};

/** Used when WebGL is unavailable: graded stills stand in for the 3D scenes. */
export function FallbackBackdrop({ visible }: { visible: boolean }) {
  const section = useExperience((s) => s.activeSection);
  const planet = useExperience((s) => s.planet);
  const tech = useExperience((s) => s.tech);
  if (!visible) return null;
  let id = BACKDROP[section];
  if (section === "arrakis") id = PLANETS[planet];
  if (section === "technology" && (tech === "ornithopter" || tech === "harvester")) id = "still:still-" + tech;
  if (!id) return null;
  return (
    <div className="pointer-events-none fixed inset-0 bg-void" aria-hidden>
      <div key={id} className={"absolute inset-0 opacity-65 " + (id.startsWith("still:") ? "" : "graded")}>
        <Photo id={id} alt="" sizes="100vw" maxFallback={1280} priority />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-void/70 via-transparent to-void" />
    </div>
  );
}
