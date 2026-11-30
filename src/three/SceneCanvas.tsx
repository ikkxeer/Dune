"use client";

import { Suspense, useEffect, useState } from "react";
import * as THREE from "three";
import { Canvas, useThree } from "@react-three/fiber";
import { PerformanceMonitor } from "@react-three/drei";
import { DesertScene } from "@/three/scenes/desert/DesertScene";
import { SpaceScene } from "@/three/scenes/space/SpaceScene";
import { TechScene } from "@/three/scenes/tech/TechScene";
import { SpiceScene } from "@/three/scenes/spice/SpiceScene";
import { PostFX } from "@/three/effects/PostFX";
import { Veil } from "@/three/effects/Veil";
import { Director } from "@/three/Director";
import { QUALITY } from "@/services/quality";
import { useExperience } from "@/stores/experience";
import { useLoading } from "@/stores/loading";
import { disableGraphics } from "@/components/experience/GraphicsBoundary";

/** The single persistent WebGL canvas. Scenes show/hide themselves; it sleeps over opaque sections. */
export default function SceneCanvas({ paused, onReady }: { paused: boolean; onReady: (ready: boolean) => void }) {
  const quality = useExperience((s) => s.quality);
  const active = useExperience((s) => s.activeScene !== null);
  const profile = QUALITY[quality];
  const [factor, setFactor] = useState(1);
  const dpr = 0.75 + factor * (profile.maxDpr - 0.75);

  useEffect(() => {
    useLoading.getState().report("engine", 1);
    return () => onReady(false);
  }, [onReady]);

  return (
    <Canvas
      aria-hidden
      frameloop={!paused && active ? "always" : "never"}
      dpr={[0.7, dpr]}
      camera={{ fov: 40, near: 0.5, far: 12000, position: [0, 10, 150] }}
      gl={{ antialias: !profile.post, powerPreference: "high-performance", alpha: false, stencil: false, depth: true }}
      onCreated={({ gl }) => {
        gl.setClearColor(new THREE.Color("#080807"));
        onReady(true);
      }}
      style={{ position: "fixed", inset: 0, width: "100%", height: "100%", visibility: paused ? "hidden" : undefined, pointerEvents: "none" }}
    >
      <PerformanceMonitor
        key={quality}
        onChange={({ factor }) => setFactor(factor)}
        onFallback={() => {
          if (useExperience.getState().quality !== "low") useExperience.getState().setQuality(useExperience.getState().quality === "high" ? "medium" : "low");
        }}
        flipflops={3}
        bounds={() => [38, 58]}
      />
      <ContextLoss />
      <Suspense fallback={null}>
        <DesertScene profile={profile} />
        <SpaceScene profile={profile} />
        <TechScene profile={profile} />
        <SpiceScene profile={profile} />
        <Veil />
        {profile.post ? <PostFX profile={profile} /> : null}
        <Director />
      </Suspense>
    </Canvas>
  );
}

function ContextLoss() {
  const canvas = useThree((state) => state.gl.domElement);
  useEffect(() => {
    canvas.addEventListener("webglcontextlost", disableGraphics);
    return () => canvas.removeEventListener("webglcontextlost", disableGraphics);
  }, [canvas]);
  return null;
}
