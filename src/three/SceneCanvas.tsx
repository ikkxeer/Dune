"use client";

import { Suspense, useEffect, useState } from "react";
import * as THREE from "three";
import { Canvas } from "@react-three/fiber";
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
import { useSceneRegistry } from "@/three/registry";
import { useSettings } from "@/stores/settings";

/** The single persistent WebGL canvas. Scenes show/hide themselves; it sleeps over opaque sections. */
export default function SceneCanvas() {
  const quality = useExperience((s) => s.quality);
  const active = useExperience((s) => s.activeScene !== null);
  const prewarming = useSceneRegistry((s) => s.prewarming);
  const reducedEffects = useSettings((s) => s.reducedEffects);
  const baseProfile = QUALITY[quality];
  const profile = reducedEffects ? { ...baseProfile, post: baseProfile.post, heatHaze: false, sandParticles: Math.round(baseProfile.sandParticles * 0.4) } : baseProfile;
  const [dpr, setDpr] = useState<number>(baseProfile.maxDpr);

  useEffect(() => {
    useLoading.getState().report("engine", 1);
  }, []);

  return (
    <Canvas
      aria-hidden
      frameloop={active || prewarming ? "always" : "never"}
      dpr={[0.7, dpr]}
      camera={{ fov: 40, near: 0.5, far: 12000, position: [0, 10, 150] }}
      gl={{ antialias: !baseProfile.post, powerPreference: "high-performance", alpha: false, stencil: false, depth: true }}
      onCreated={({ gl }) => {
        gl.setClearColor(new THREE.Color("#080807"));
      }}
      style={{ position: "fixed", inset: 0, width: "100%", height: "100%" }}
    >
      <PerformanceMonitor
        onChange={({ factor }) => setDpr(Math.max(0.75, Math.min(baseProfile.maxDpr, 0.75 + factor * (baseProfile.maxDpr - 0.75))))}
        onFallback={() => {
          if (useExperience.getState().quality !== "low") useExperience.getState().setQuality(useExperience.getState().quality === "high" ? "medium" : "low");
        }}
        flipflops={3}
        bounds={() => [38, 58]}
      />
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
