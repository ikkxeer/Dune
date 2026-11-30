"use client";

import { useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { Bloom, EffectComposer, ToneMapping, Vignette } from "@react-three/postprocessing";
import { ToneMappingMode } from "postprocessing";
import { GradeEffect, HeatHazeEffect } from "./effects";
import { runtime } from "@/stores/runtime";
import { useExperience } from "@/stores/experience";
import type { QualityProfile } from "@/services/quality";
import { damp } from "@/three/utils";

export function PostFX({ profile }: { profile: QualityProfile }) {
  const grade = useMemo(() => new GradeEffect(), []);
  const haze = useMemo(() => new HeatHazeEffect(), []);
  const state = useMemo(() => ({ vision: 0, storm: 0, haze: 0 }), []);

  useFrame((_, dt) => {
    const exp = useExperience.getState();
    const storming = exp.stormUntil > performance.now();
    state.vision = damp(state.vision, exp.spiceVision ? 1 : 0, 1.6, dt);
    state.storm = damp(state.storm, storming ? 1 : 0, storming ? 1.2 : 0.6, dt);
    state.haze = damp(state.haze, runtime.haze, 2, dt);
    grade.set("uVision", state.vision);
    grade.set("uStorm", Math.max(state.storm, runtime.wormIntensity * 0.25));
    haze.uniforms.get("uStrength")!.value = state.haze;
    haze.uniforms.get("uHorizon")!.value = runtime.horizon;
  });

  return (
    <EffectComposer multisampling={profile.detail === 2 ? 4 : 0} enableNormalPass={false}>
      {profile.bloom ? <Bloom mipmapBlur intensity={0.42} luminanceThreshold={0.82} luminanceSmoothing={0.2} radius={0.72} /> : <></>}
      {profile.heatHaze ? <primitive object={haze} dispose={null} /> : <></>}
      <ToneMapping mode={ToneMappingMode.AGX} />
      <primitive object={grade} dispose={null} />
      <Vignette eskil={false} offset={0.32} darkness={0.62} />
    </EffectComposer>
  );
}
