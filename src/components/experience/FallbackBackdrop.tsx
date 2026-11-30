"use client";

import { Photo } from "@/components/ui/Photo";
import { useExperience } from "@/stores/experience";
import type { SectionId } from "@/config/sections";

const BACKDROP: Partial<Record<SectionId, string>> = {
  home: "liwa-dunes-1",
  universe: "desert-night",
  arrakis: "wadi-rum-1",
  technology: "brutalist-1",
  sandworm: "liwa-dunes-2",
  spice: "wadi-rum-2",
  finale: "desert-night",
};

/** Used when WebGL is unavailable: graded stills stand in for the 3D scenes. */
export function FallbackBackdrop() {
  const webgl = useExperience((s) => s.webgl);
  const section = useExperience((s) => s.activeSection);
  if (webgl !== false) return null;
  const id = BACKDROP[section] ?? "wadi-rum-3";
  return (
    <div className="fixed inset-0 -z-0 bg-void" aria-hidden>
      <div key={id} className="absolute inset-0 animate-[fadein_1.4s_ease-out_both] graded opacity-60">
        <Photo id={id} alt="" sizes="100vw" maxFallback={1600} />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-void/70 via-transparent to-void" />
    </div>
  );
}
