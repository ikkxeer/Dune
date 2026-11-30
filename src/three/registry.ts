"use client";

import { create } from "zustand";
import type { SceneKey } from "@/config/sections";
import { useExperience } from "@/stores/experience";

/** Scenes register here once their assets (procedural geometry) are ready. */
type SceneGroupId = "desert" | "space" | "tech" | "spice";

interface SceneRegistry {
  ready: Record<SceneGroupId, boolean>;
  setReady: (id: SceneGroupId, ready?: boolean) => void;
}

export const useSceneRegistry = create<SceneRegistry>()((set, get) => ({
  ready: { desert: false, space: false, tech: false, spice: false },
  setReady: (id, ready = true) => {
    if (get().ready[id] !== ready) set({ ready: { ...get().ready, [id]: ready } });
  },
}));

const GROUP_FOR_SCENE: Record<SceneKey, SceneGroupId> = {
  hero: "desert",
  worm: "desert",
  finale: "desert",
  universe: "space",
  arrakis: "space",
  tech: "tech",
  spice: "spice",
};

/** Mirrors the active camera rig in the React scene tree. */
export function useSceneVisible(group: SceneGroupId): boolean {
  return useExperience((state) => state.activeScene !== null && GROUP_FOR_SCENE[state.activeScene] === group);
}

export function isSceneActive(group: SceneGroupId): boolean {
  const scene = useExperience.getState().activeScene;
  return scene !== null && GROUP_FOR_SCENE[scene] === group;
}

export function useActiveSceneReady() {
  const scene = useExperience((state) => state.activeScene);
  return useSceneRegistry((state) => scene === null || state.ready[GROUP_FOR_SCENE[scene]]);
}
