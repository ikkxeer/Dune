import { create } from "zustand";
import type { ArrakisLocationId, CharacterId, FactionId, PlanetId, SecretId, TechId } from "@/content/types";
import { SECRET_IDS } from "@/content/types";
import type { SceneKey, SectionId } from "@/config/sections";

export type QualityTier = "high" | "medium" | "low";
export type TechView = "inspect" | "flight" | "landing";

export interface Toast {
  id: number;
  title: string;
  body: string;
}

interface ExperienceState {
  /** Rendering capability: null until detected on the client. */
  webgl: boolean | null;
  quality: QualityTier;
  reducedMotion: boolean;
  introDone: boolean;
  introSkipped: boolean;
  menuOpen: boolean;
  activeSection: SectionId;
  /** Scene the canvas is asked to show (null → canvas suspended). */
  activeScene: SceneKey | null;
  planet: PlanetId;
  location: ArrakisLocationId | null;
  tech: TechId;
  techView: TechView;
  wings: boolean;
  techZoom: number;
  techScale: boolean;
  faction: FactionId;
  character: CharacterId | null;
  spiceVision: boolean;
  stormUntil: number;
  thumperAt: number;
  secrets: SecretId[];
  toasts: Toast[];
  setWebgl: (webgl: boolean) => void;
  setQuality: (quality: QualityTier) => void;
  setReducedMotion: (reduced: boolean) => void;
  setIntroDone: (done: boolean, skipped?: boolean) => void;
  setMenuOpen: (open: boolean) => void;
  setActiveSection: (section: SectionId) => void;
  setActiveScene: (scene: SceneKey | null) => void;
  setPlanet: (planet: PlanetId) => void;
  setLocation: (location: ArrakisLocationId | null) => void;
  setTech: (tech: TechId) => void;
  setTechView: (view: TechView) => void;
  setWings: (wings: boolean) => void;
  setTechZoom: (zoom: number) => void;
  setTechScale: (on: boolean) => void;
  setFaction: (faction: FactionId) => void;
  setCharacter: (character: CharacterId | null) => void;
  setSpiceVision: (on: boolean) => void;
  triggerStorm: (durationMs: number) => void;
  triggerThumper: () => void;
  /** Returns true when the secret was not known before. */
  unlockSecret: (secret: SecretId) => boolean;
  revealArchive: () => void;
  pushToast: (toast: Omit<Toast, "id">) => void;
  dismissToast: (id: number) => void;
}

const SECRET_STORAGE = "dune:secrets";

function readSecrets(): SecretId[] {
  try {
    const value: unknown = JSON.parse(localStorage.getItem(SECRET_STORAGE) ?? "[]");
    return Array.isArray(value) ? SECRET_IDS.filter((id) => value.includes(id)) : [];
  } catch {
    return [];
  }
}

function persistSecrets(secrets: SecretId[]) {
  try {
    localStorage.setItem(SECRET_STORAGE, JSON.stringify(secrets));
  } catch {
    // Progress is still available in memory when storage is inaccessible.
  }
}

export function syncSecrets() {
  const merge = (writeBack = false) => {
    const stored = readSecrets();
    const known = useExperience.getState().secrets;
    const secrets = [...new Set([...known, ...stored])];
    if (secrets.length !== known.length) useExperience.setState({ secrets });
    if (writeBack && secrets.length !== stored.length) persistSecrets(secrets);
  };
  const onStorage = (event: StorageEvent) => {
    if (event.key === SECRET_STORAGE && event.newValue !== null) merge(true);
  };
  merge();
  window.addEventListener("storage", onStorage);
  return () => window.removeEventListener("storage", onStorage);
}

let toastId = 0;

export const useExperience = create<ExperienceState>()((set, get) => ({
  webgl: null,
  quality: "high",
  reducedMotion: false,
  introDone: false,
  introSkipped: false,
  menuOpen: false,
  activeSection: "home",
  activeScene: "hero",
  planet: "arrakis",
  location: null,
  tech: "ornithopter",
  techView: "inspect",
  wings: true,
  techZoom: 1,
  techScale: false,
  faction: "atreides",
  character: null,
  spiceVision: false,
  stormUntil: 0,
  thumperAt: 0,
  secrets: [],
  toasts: [],
  setWebgl: (webgl) => set({ webgl }),
  setQuality: (quality) => set({ quality }),
  setReducedMotion: (reducedMotion) => set({ reducedMotion }),
  setIntroDone: (introDone, introSkipped = false) => set({ introDone, introSkipped }),
  setMenuOpen: (menuOpen) => set({ menuOpen }),
  setActiveSection: (activeSection) => {
    if (get().activeSection !== activeSection) set({ activeSection });
  },
  setActiveScene: (activeScene) => {
    if (get().activeScene !== activeScene) set({ activeScene });
  },
  setPlanet: (planet) => set({ planet, location: null }),
  setLocation: (location) => set({ location }),
  setTech: (tech) => set({ tech }),
  setTechView: (techView) => set({ techView }),
  setWings: (wings) => set({ wings }),
  setTechScale: (techScale) => set({ techScale }),
  setTechZoom: (techZoom) => set({ techZoom: Math.min(1.8, Math.max(0.6, techZoom)) }),
  setFaction: (faction) => set({ faction }),
  setCharacter: (character) => set({ character }),
  setSpiceVision: (spiceVision) => set({ spiceVision }),
  triggerStorm: (durationMs) => set({ stormUntil: performance.now() + durationMs }),
  triggerThumper: () => set({ thumperAt: performance.now() }),
  unlockSecret: (secret) => {
    const known = new Set([...get().secrets, ...readSecrets()]);
    const isNew = !known.has(secret);
    known.add(secret);
    const secrets = [...known];
    set({ secrets });
    if (isNew) persistSecrets(secrets);
    return isNew;
  },
  revealArchive: () => {
    const secrets = [...SECRET_IDS];
    set({ secrets });
    persistSecrets(secrets);
  },
  pushToast: (toast) => {
    const id = ++toastId;
    set({ toasts: [...get().toasts, { ...toast, id }] });
    window.setTimeout(() => get().dismissToast(id), 6000);
  },
  dismissToast: (id) => set({ toasts: get().toasts.filter((toast) => toast.id !== id) }),
}));
