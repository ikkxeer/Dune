"use client";

import { create } from "zustand";
import type { SceneKey } from "@/config/sections";
import { useExperience } from "@/stores/experience";

/** Scenes register here once their assets (procedural geometry) are ready. */
type SceneGroupId = "desert" | "space" | "tech" | "spice";

interface SceneRegistry {
  ready: Record<SceneGroupId, boolean>;
  prewarming: boolean;
  setReady: (id: SceneGroupId) => void;
  setPrewarming: (value: boolean) => void;
}

export const useSceneRegistry = create<SceneRegistry>()((set, get) => ({
  ready: { desert: false, space: false, tech: false, spice: false },
  prewarming: false,
  setReady: (id) => {
    if (!get().ready[id]) set({ ready: { ...get().ready, [id]: true } });
  },
  setPrewarming: (prewarming) => set({ prewarming }),
}));

export const SCENE_GROUPS: Record<SceneGroupId, SceneKey[]> = {
  desert: ["hero", "worm", "finale"],
  space: ["universe", "arrakis"],
  tech: ["tech"],
  spice: ["spice"],
};

/** Whether a scene group must be rendered (active, or temporarily for shader prewarm). */
export function useSceneVisible(group: SceneGroupId): boolean {
  const active = useExperience((s) => (s.activeScene ? SCENE_GROUPS[group].includes(s.activeScene) : false));
  const prewarming = useSceneRegistry((s) => s.prewarming);
  return active || prewarming;
}

export function isSceneActive(group: SceneGroupId): boolean {
  const scene = useExperience.getState().activeScene;
  return scene ? SCENE_GROUPS[group].includes(scene) : false;
}
