"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { gsap } from "@/animations/gsap";
import { runtime } from "@/stores/runtime";
import { GraphicsBoundary } from "./GraphicsBoundary";
import { SECTIONS } from "@/config/sections";
import type { Bundle } from "@/content/bundle";
import { BundleProvider } from "./ContentContext";
import { Boot } from "./Boot";
import { ScrollOrchestrator } from "./ScrollOrchestrator";
import { Loader } from "./Loader";
import { Cursor } from "./Cursor";
import { Toasts } from "./Toasts";
import { AudioDirector } from "./AudioDirector";
import { FallbackBackdrop } from "./FallbackBackdrop";
import { SecretWatchers } from "@/components/secrets/SecretWatchers";
import { Header } from "@/components/nav/Header";
import { Menu } from "@/components/nav/Menu";
import { ProgressRail } from "@/components/nav/ProgressRail";
import { Hero } from "@/components/sections/Hero";
import { Universe } from "@/components/sections/Universe";
import { Arrakis } from "@/components/sections/Arrakis";
import { Characters } from "@/components/sections/Characters";
import { Houses } from "@/components/sections/Houses";
import { Technology } from "@/components/sections/Technology";
import { Sandworm } from "@/components/sections/Sandworm";
import { Spice } from "@/components/sections/Spice";
import { Films } from "@/components/sections/Films";
import { Timeline } from "@/components/sections/Timeline";
import { Gallery } from "@/components/sections/Gallery";
import { Finale } from "@/components/sections/Finale";
import { scrollToTarget } from "@/services/scroller";
import { useExperience } from "@/stores/experience";
import { useActiveSceneReady } from "@/three/registry";
import { useSettings } from "@/stores/settings";

/* The WebGL layer is a separate chunk: it never blocks the first paint of the editorial content. */
const SceneCanvas = dynamic(() => import("@/three/SceneCanvas"), { ssr: false });

export function Experience({ bundle }: { bundle: Bundle }) {
  const webgl = useExperience((s) => s.webgl);
  const introDone = useExperience((s) => s.introDone);
  const reducedMotion = useExperience((s) => s.reducedMotion);
  const reducedEffects = useSettings((s) => s.reducedEffects);
  const graphics = webgl === true && !reducedMotion && !reducedEffects;
  const menuOpen = useExperience((s) => s.menuOpen);
  const sceneReady = useActiveSceneReady();
  const [canvasReady, setCanvasReady] = useState(false);

  /* restore the reader's position after switching language */
  useEffect(() => {
    if (!introDone) return;
    try {
      const resume = location.hash.slice(1) || sessionStorage.getItem("dune:resume");
      sessionStorage.removeItem("dune:resume");
      const section = SECTIONS.find(({ id }) => id === resume);
      if (section && section.id !== "home") {
        const frame = requestAnimationFrame(() => scrollToTarget(document.getElementById(section.id) ?? 0, { immediate: true }));
        return () => cancelAnimationFrame(frame);
      }
    } catch {
      /* ignore */
    }
  }, [introDone]);

  useEffect(() => () => {
    useExperience.getState().setMenuOpen(false);
    runtime.anchors.clear();
    gsap.killTweensOf(runtime, "veilPulse");
    runtime.veilPulse = 0;
    runtime.revealStart = -1;
  }, []);

  return (
    <BundleProvider bundle={bundle}>
      <Boot />
      {graphics ? (
        <GraphicsBoundary>
          <SceneCanvas paused={menuOpen} onReady={setCanvasReady} />
        </GraphicsBoundary>
      ) : null}
      <FallbackBackdrop visible={!graphics || !canvasReady || !sceneReady} />
      <div className="vignette" aria-hidden />
      <ScrollOrchestrator />
      <Header />
      <ProgressRail />
      <Menu />
      <main id="main" data-intro-ready={introDone || undefined} tabIndex={-1} className="relative z-10">
        <Hero />
        <Universe />
        <Arrakis />
        <Characters />
        <Houses />
        <Technology />
        <Sandworm />
        <Spice />
        <Films />
        <Timeline />
        <Gallery />
        <Finale />
      </main>
      <div className="grain" aria-hidden />
      <SecretWatchers />
      <AudioDirector />
      <Toasts />
      <Cursor />
      <Loader />
    </BundleProvider>
  );
}
