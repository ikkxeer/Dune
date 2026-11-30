import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import type { SpoilerLevel } from "@/content/types";

export type CanonFilter = "all" | "film" | "novel";

interface SettingsState {
  /** Sound is off until the visitor explicitly enables it. */
  sound: boolean;
  volume: number;
  /** User-requested reduction of visual effects (independent from prefers-reduced-motion). */
  reducedEffects: boolean;
  spoilerLevel: SpoilerLevel;
  canonFilter: CanonFilter;
  setSound: (sound: boolean) => void;
  setVolume: (volume: number) => void;
  setReducedEffects: (reduced: boolean) => void;
  setSpoilerLevel: (level: SpoilerLevel) => void;
  setCanonFilter: (filter: CanonFilter) => void;
}

export const useSettings = create<SettingsState>()(
  persist(
    (set) => ({
      sound: false,
      volume: 0.7,
      reducedEffects: false,
      spoilerLevel: 0,
      canonFilter: "all",
      setSound: (sound) => set({ sound }),
      setVolume: (volume) => set({ volume: Math.min(1, Math.max(0, volume)) }),
      setReducedEffects: (reducedEffects) => set({ reducedEffects }),
      setSpoilerLevel: (spoilerLevel) => set({ spoilerLevel }),
      setCanonFilter: (canonFilter) => set({ canonFilter }),
    }),
    {
      name: "dune:settings",
      version: 1,
      storage: createJSONStorage(() => localStorage),
      // Rehydrated manually after mount to keep server and client markup identical.
      skipHydration: true,
      // Sound never auto-starts on a new visit: the browser requires a fresh gesture anyway.
      partialize: ({ volume, reducedEffects, spoilerLevel, canonFilter }) => ({
        volume,
        reducedEffects,
        spoilerLevel,
        canonFilter,
      }),
    },
  ),
);
