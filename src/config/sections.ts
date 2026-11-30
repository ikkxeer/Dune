/**
 * The narrative order of the experience. Every section declares which 3D scene the
 * persistent canvas must show behind it (or `null` for opaque editorial sections,
 * during which the canvas is suspended).
 */
export type SceneKey = "hero" | "universe" | "arrakis" | "tech" | "worm" | "spice" | "finale";

export type SectionId =
  | "home"
  | "universe"
  | "arrakis"
  | "characters"
  | "houses"
  | "technology"
  | "sandworm"
  | "spice"
  | "films"
  | "timeline"
  | "gallery"
  | "finale";

export interface SectionConfig {
  id: SectionId;
  scene: SceneKey | null;
  /** Shown in navigation menus. */
  nav: boolean;
  /** Chapter numeral shown in the UI. */
  numeral: string;
  /** Archive-style marker printed next to the chapter (decorative, never a factual claim). */
  coords: string;
}

export const SECTIONS: readonly SectionConfig[] = [
  { id: "home", scene: "hero", nav: true, numeral: "00", coords: "ARRAKIS · ERG" },
  { id: "universe", scene: "universe", nav: true, numeral: "01", coords: "IMPERIUM" },
  { id: "arrakis", scene: "arrakis", nav: true, numeral: "02", coords: "CANOPUS III" },
  { id: "characters", scene: null, nav: true, numeral: "03", coords: "DRAMATIS PERSONAE" },
  { id: "houses", scene: null, nav: true, numeral: "04", coords: "LANDSRAAD" },
  { id: "technology", scene: "tech", nav: true, numeral: "05", coords: "HOLTZMAN · IX" },
  { id: "sandworm", scene: "worm", nav: true, numeral: "06", coords: "SHAI-HULUD" },
  { id: "spice", scene: "spice", nav: true, numeral: "07", coords: "MELANGE" },
  { id: "films", scene: null, nav: true, numeral: "08", coords: "2021 — 2024" },
  { id: "timeline", scene: null, nav: true, numeral: "09", coords: "BG — AG" },
  { id: "gallery", scene: null, nav: true, numeral: "10", coords: "ARCHIVUM" },
  { id: "finale", scene: "finale", nav: false, numeral: "∞", coords: "ARRAKIS · NOX" },
] as const;

export const NAV_SECTIONS = SECTIONS.filter((section) => section.nav);

export function sectionIndex(id: SectionId): number {
  return SECTIONS.findIndex((section) => section.id === id);
}
