import { create } from "zustand";

/**
 * Real loading progress, aggregated from weighted tasks:
 * fonts, the lazily-loaded 3D engine chunk, procedural terrain generation and
 * shader compilation. The loader UI eases towards `progress()`.
 */
export type LoadTask = "fonts" | "engine" | "terrain" | "shaders";

const WEIGHTS: Record<LoadTask, number> = {
  fonts: 0.12,
  engine: 0.33,
  terrain: 0.25,
  shaders: 0.3,
};

interface LoadingState {
  tasks: Record<LoadTask, number>;
  /** Set when the 3D experience cannot run; the loader then only waits for fonts. */
  skipGraphics: boolean;
  report: (task: LoadTask, value: number) => void;
  setSkipGraphics: (skip: boolean) => void;
}

export const useLoading = create<LoadingState>()((set, get) => ({
  tasks: { fonts: 0, engine: 0, terrain: 0, shaders: 0 },
  skipGraphics: false,
  report: (task, value) => {
    const clamped = Math.min(1, Math.max(get().tasks[task], value));
    if (clamped !== get().tasks[task]) set({ tasks: { ...get().tasks, [task]: clamped } });
  },
  setSkipGraphics: (skipGraphics) => set({ skipGraphics }),
}));

export function loadingProgress(state: Pick<LoadingState, "tasks" | "skipGraphics">): number {
  if (state.skipGraphics) return state.tasks.fonts;
  let total = 0;
  for (const task of Object.keys(WEIGHTS) as LoadTask[]) total += WEIGHTS[task] * state.tasks[task];
  return total;
}

export function currentStage(state: Pick<LoadingState, "tasks" | "skipGraphics">): LoadTask | "ready" {
  const order: LoadTask[] = state.skipGraphics ? ["fonts"] : ["fonts", "engine", "terrain", "shaders"];
  return order.find((task) => state.tasks[task] < 1) ?? "ready";
}
