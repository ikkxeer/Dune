"use client";

import { useEffect } from "react";
import { ScrollTrigger } from "@/animations/gsap";
import { SECTIONS, type SceneKey, type SectionId } from "@/config/sections";
import { runtime } from "@/stores/runtime";
import { useExperience } from "@/stores/experience";

interface Metric {
  id: SectionId;
  scene: SceneKey | null;
  top: number;
  bottom: number;
  /** Optional sub-range that drives the scene (sections whose tail is plain editorial content). */
  trackTop: number;
  trackBottom: number;
}

/** Transition used when the canvas changes from one scene to another. */
const BOUNDARY_VEIL: Partial<Record<`${SectionId}>${SectionId}`, number>> = {
  "home>universe": 0, // sand dive
  "universe>arrakis": 4, // fold space
  "technology>sandworm": 1, // sandstorm
  "sandworm>spice": 2, // spice dissolve
  "spice>films": 3, // shadow
};

/**
 * Single scroll observer that turns the page's vertical position into everything the
 * 3D layer needs: per-scene progress, the active scene/section and the veil that hides
 * scene swaps. Being a pure function of scroll it is fully reversible.
 */
export function ScrollOrchestrator() {
  const introDone = useExperience((s) => s.introDone);

  useEffect(() => {
    if (!introDone) return;
    let metrics: Metric[] = [];
    const measure = () => {
      const y = window.scrollY;
      metrics = SECTIONS.flatMap((section) => {
        const el = document.querySelector<HTMLElement>(`[data-section="${section.id}"]`);
        if (!el) return [];
        const rect = el.getBoundingClientRect();
        const track = el.querySelector<HTMLElement>("[data-scene-track]")?.getBoundingClientRect();
        return [
          {
            id: section.id,
            scene: section.scene,
            top: rect.top + y,
            bottom: rect.bottom + y,
            trackTop: (track ?? rect).top + y,
            trackBottom: (track ?? rect).bottom + y,
          },
        ];
      });
    };

    const update = () => {
      if (!metrics.length) return;
      const vh = window.innerHeight;
      const y = window.scrollY;
      const center = y + vh * 0.5;
      const exp = useExperience.getState();

      let current = metrics[0]!;
      let index = 0;
      metrics.forEach((m, i) => {
        if (center >= m.top) {
          current = m;
          index = i;
        }
      });
      exp.setActiveSection(current.id);

      /* progress: 0 when the section's top reaches the viewport top, 1 when its bottom meets the viewport bottom */
      for (const m of metrics) {
        if (!m.scene) continue;
        const span = Math.max(1, m.trackBottom - m.trackTop - vh);
        runtime.progress[m.scene] = Math.min(1, Math.max(0, (y - m.trackTop) / span));
      }

      /* active scene: opaque sections only suspend the canvas once they cover the whole screen */
      let scene: SceneKey | null = current.scene;
      if (!scene) {
        const covers = current.top <= y + vh * 0.03 && current.bottom >= y + vh * 0.97;
        if (!covers) {
          const above = metrics[index - 1];
          const below = metrics[index + 1];
          const topVisible = current.top > y;
          scene = (topVisible ? above?.scene : below?.scene) ?? null;
        }
      }
      if (scene === current.scene && current.trackBottom <= y + vh * 0.03) scene = null;
      exp.setActiveScene(scene);

      /* veil between two different scenes: peaks when the viewport centre crosses the boundary */
      let veil = 0;
      let mode = runtime.veilMode;
      for (let i = 1; i < metrics.length; i++) {
        const a = metrics[i - 1]!;
        const b = metrics[i]!;
        if (!a.scene || !b.scene || a.scene === b.scene) continue;
        const reach = vh * 0.42;
        const d = Math.abs(center - b.top);
        if (d < reach) {
          const k = 1 - d / reach;
          const eased = k * k * (3 - 2 * k);
          if (eased > veil) {
            veil = eased;
            mode = BOUNDARY_VEIL[`${a.id}>${b.id}`] ?? 0;
          }
        }
      }
      runtime.veil = veil;
      runtime.veilMode = mode;
    };

    const trigger = ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: update,
      onRefresh: () => { measure(); update(); },
    });
    measure();
    update();
    let frame = 0;
    const main = document.getElementById("main");
    const observer = new ResizeObserver(() => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => ScrollTrigger.refresh());
    });
    if (main) observer.observe(main);
    return () => {
      trigger.kill();
      observer.disconnect();
      cancelAnimationFrame(frame);
      runtime.veil = 0;
    };
  }, [introDone]);

  return null;
}
