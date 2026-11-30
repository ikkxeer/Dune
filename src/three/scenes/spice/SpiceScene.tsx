"use client";

import { useEffect, useMemo } from "react";
import * as THREE from "three";
import { useFrame, useThree } from "@react-three/fiber";
import { shaftFragment, shaftVertex, spiceFragment, spiceVertex } from "./shaders";
import { useExperience } from "@/stores/experience";
import { runtime } from "@/stores/runtime";
import { useSceneRegistry, useSceneVisible } from "@/three/registry";
import type { QualityProfile } from "@/services/quality";
import { mulberry32 } from "@/lib/noise";
import { damp, easeInOut, range } from "@/three/utils";

export function SpiceScene({ profile }: { profile: QualityProfile }) {
  const visible = useSceneVisible("spice");
  const setReady = useSceneRegistry((s) => s.setReady);
  useEffect(() => {
    setReady("spice");
    return () => setReady("spice", false);
  }, [setReady]);
  return (
    <group visible={visible}>
      <SpiceWorld profile={profile} />
    </group>
  );
}

function SpiceWorld({ profile }: { profile: QualityProfile }) {
  const camera = useThree((s) => s.camera) as THREE.PerspectiveCamera;
  const size = useThree((s) => s.size);
  const mouse = useMemo(() => new THREE.Vector3(999, 999, 0), []);
  const mouseSmooth = useMemo(() => new THREE.Vector3(999, 999, 0), []);
  const tmp = useMemo(() => new THREE.Vector3(), []);
  const dir = useMemo(() => new THREE.Vector3(), []);
  const state = useMemo(() => ({ gather: 0, ring: 0, blue: 0, force: 0 }), []);

  const cloud = useMemo(() => {
    const count = profile.spiceParticles;
    const geometry = new THREE.BufferGeometry();
    const random = mulberry32(81);
    const seeds = new Float32Array(count * 4);
    for (let i = 0; i < seeds.length; i++) seeds[i] = random();
    geometry.setAttribute("position", new THREE.BufferAttribute(new Float32Array(count * 3), 3));
    geometry.setAttribute("aSeed", new THREE.BufferAttribute(seeds, 4));
    const material = new THREE.ShaderMaterial({
      vertexShader: spiceVertex,
      fragmentShader: spiceFragment,
      uniforms: {
        uTime: { value: 0 },
        uGather: { value: 0 },
        uRing: { value: 0 },
        uBlue: { value: 0 },
        uFocus: { value: 70 },
        uPixelRatio: { value: 1 },
        uSize: { value: 2.4 },
        uMouse: { value: mouseSmooth },
        uMouseForce: { value: 0 },
      },
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    return { geometry, material };
  }, [profile.spiceParticles, mouseSmooth]);

  const shafts = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: shaftVertex,
        fragmentShader: shaftFragment,
        uniforms: { uTime: { value: 0 }, uBlue: { value: 0 }, uIntensity: { value: 0.7 } },
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    [],
  );

  useEffect(
    () => () => {
      cloud.geometry.dispose();
      cloud.material.dispose();
    },
    [cloud],
  );

  useEffect(() => () => shafts.dispose(), [shafts]);

  useFrame((frame, dt) => {
    const exp = useExperience.getState();
    if (exp.activeScene !== "spice") return;
    const t = frame.clock.elapsedTime;
    const p = runtime.progress.spice;

    state.gather = damp(state.gather, easeInOut(range(p, 0.22, 0.5)) * (1 - easeInOut(range(p, 0.86, 1)) * 0.85), 3, dt);
    state.ring = damp(state.ring, easeInOut(range(p, 0.52, 0.72)) * (1 - range(p, 0.9, 1)), 3, dt);
    const vision = exp.spiceVision ? 1 : 0;
    state.blue = damp(state.blue, Math.max(vision * 0.85, easeInOut(range(p, 0.55, 0.9)) * 0.7), 2.5, dt);

    const u = cloud.material.uniforms;
    u.uTime!.value = t;
    u.uGather!.value = state.gather;
    u.uRing!.value = state.ring;
    u.uBlue!.value = state.blue;
    u.uPixelRatio!.value = frame.gl.getPixelRatio();

    /* camera: a slow dolly through the grains, with a pull-back as the sphere forms */
    const dolly = THREE.MathUtils.lerp(78, 54, easeInOut(range(p, 0, 0.3))) + easeInOut(range(p, 0.4, 0.7)) * 28 - range(p, 0.85, 1) * 20;
    camera.position.set(runtime.pointer.x * 5, runtime.pointer.y * 3 + Math.sin(t * 0.1) * 1.2, dolly);
    camera.lookAt(0, 0, 0);
    camera.fov = size.width < size.height ? 62 : 38;
    camera.near = 0.5;
    camera.far = 4000;
    camera.updateProjectionMatrix();
    camera.updateMatrixWorld();
    u.uFocus!.value = dolly;

    /* pointer → world plane z = 0 */
    if (runtime.pointer.active) {
      tmp.set(runtime.pointer.x, runtime.pointer.y, 0.5).unproject(camera);
      dir.copy(tmp).sub(camera.position).normalize();
      const k = -camera.position.z / dir.z;
      mouse.copy(camera.position).addScaledVector(dir, k);
      state.force = damp(state.force, 1, 6, dt);
    } else {
      state.force = damp(state.force, 0, 3, dt);
    }
    mouseSmooth.lerp(mouse, 1 - Math.exp(-9 * dt));
    u.uMouseForce!.value = state.force;

    shafts.uniforms.uTime!.value = t;
    shafts.uniforms.uBlue!.value = state.blue;
    shafts.uniforms.uIntensity!.value = 0.75 - state.gather * 0.35;
  });

  return (
    <>
      <mesh material={shafts} position={[0, 0, -80]} scale={[330, 190, 1]} renderOrder={-2} frustumCulled={false}>
        <planeGeometry args={[1, 1]} />
      </mesh>
      <points geometry={cloud.geometry} material={cloud.material} frustumCulled={false} renderOrder={1} />
    </>
  );
}
