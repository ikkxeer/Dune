"use client";

import dynamic from "next/dynamic";
import { useEffect } from "react";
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
import { useLoading } from "@/stores/loading";

/* The WebGL layer is a separate chunk: it never blocks the first paint of the editorial content. */
const SceneCanvas = dynamic(() => import("@/three/SceneCanvas"), { ssr: false });

export function Experience({ bundle }: { bundle: Bundle }) {
  const webgl = useExperience((s) => s.webgl);
  const introDone = useExperience((s) => s.introDone);

  /* restore the reader's position after switching language */
  useEffect(() => {
    if (!introDone) return;
    try {
      const resume = sessionStorage.getItem("dune:resume");
      sessionStorage.removeItem("dune:resume");
      if (resume && resume !== "home") window.setTimeout(() => scrollToTarget(`[data-section="${resume}"]`, { immediate: true }), 200);
    } catch {
      /* ignore */
    }
  }, [introDone]);

  useEffect(() => {
    if (webgl === false) useLoading.getState().setSkipGraphics(true);
  }, [webgl]);

  return (
    <BundleProvider bundle={bundle}>
      <Boot />
      {webgl ? <SceneCanvas /> : null}
      <FallbackBackdrop />
      <div className="vignette" aria-hidden />
      <ScrollOrchestrator />
      <Header />
      <ProgressRail />
      <Menu />
      <main id="main" className="relative z-10">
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
