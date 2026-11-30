"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { useFrame, useThree } from "@react-three/fiber";
import { useExperience } from "@/stores/experience";
import { useLoading } from "@/stores/loading";
import { runtime } from "@/stores/runtime";
import { useSceneRegistry } from "@/three/registry";
import { QUALITY } from "@/services/quality";
import { damp } from "@/three/utils";

/**
 * Orchestrates the shared canvas: pre-compiles every scene's shaders while the
 * loader is on screen (so no hitch occurs on first view), starts the hero entrance
 * once the intro finishes and picks the right tone-mapping path.
 */
export function Director() {
  const gl = useThree((s) => s.gl);
  const size = useThree((s) => s.size);
  const scene = useThree((s) => s.scene);
  const camera = useThree((s) => s.camera);
  const quality = useExperience((s) => s.quality);
  const ready = useSceneRegistry((s) => s.ready);
  const compiled = useRef(false);
  const everyScene = ready.desert && ready.space && ready.tech && ready.spice;

  useEffect(() => {
    gl.toneMapping = QUALITY[quality].post ? THREE.NoToneMapping : THREE.AgXToneMapping;
    gl.toneMappingExposure = 1;
  }, [gl, quality]);

  useEffect(() => {
    if (!everyScene || compiled.current) return;
    let cancelled = false;
    useLoading.getState().report("shaders", 0.2);
    // Three compiles mesh materials in hidden groups without drawing those groups.
    const frame = requestAnimationFrame(async () => {
      try {
        if (gl.extensions.has("KHR_parallel_shader_compile")) await gl.compileAsync(scene, camera);
      } catch {
        // The renderer reports shader errors. Normal rendering can still proceed.
      }
      if (cancelled) return;
      compiled.current = true;
      useLoading.getState().report("shaders", 1);
    });
    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
    };
  }, [everyScene, gl, scene, camera]);

  useFrame((state, dt) => {
    const exp = useExperience.getState();
    if (exp.introDone && runtime.revealStart < 0) runtime.revealStart = exp.introSkipped ? 0 : state.clock.elapsedTime;

    // Frame the subject beside (or above) the UI panels.
    const wide = size.width >= 1024;
    const target = wide && exp.activeScene === "arrakis" ? 0.2 : 0;
    const targetY = !wide && exp.activeScene === "tech" ? 0.2 : !wide && exp.activeScene === "arrakis" ? 0.12 : 0;
    runtime.viewShift = damp(runtime.viewShift, target, 3, dt);
    runtime.viewShiftY = damp(runtime.viewShiftY, targetY, 3, dt);
    const cam = camera as THREE.PerspectiveCamera;
    if (Math.abs(runtime.viewShift) > 0.0008 || Math.abs(runtime.viewShiftY) > 0.0008)
      cam.setViewOffset(size.width, size.height, -runtime.viewShift * size.width, runtime.viewShiftY * size.height, size.width, size.height);
    else if (cam.view?.enabled) cam.clearViewOffset();
  });

  return null;
}
