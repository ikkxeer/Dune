"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { useFrame, useThree } from "@react-three/fiber";
import { buildTerrain, TERRAIN_CENTER, WIND, duneHeight, type TerrainField } from "./terrain";
import { applyLook, createAtmosphere, LOOKS, type Atmosphere } from "./atmosphere";
import { buildFigure, buildMonolith, buildMountainArc } from "./geometry";
import {
  rockFragment,
  rockVertex,
  sandParticlesFragment,
  sandParticlesVertex,
  skyFragment,
  skyVertex,
  terrainFragment,
  terrainVertex,
} from "@/shaders/desert";
import { useLoading } from "@/stores/loading";
import { useExperience } from "@/stores/experience";
import { runtime } from "@/stores/runtime";
import type { QualityProfile } from "@/services/quality";
import { isSceneActive, useSceneRegistry, useSceneVisible } from "@/three/registry";
import { damp, easeInOut, easeOut, publishAnchor, range } from "@/three/utils";
import { WormSequence } from "./WormSequence";
import { Moons } from "./Moons";

interface DesertProps {
  profile: QualityProfile;
}

export function DesertScene({ profile }: DesertProps) {
  const [field, setField] = useState<TerrainField | null>(null);
  const report = useLoading((s) => s.report);
  const setReady = useSceneRegistry((s) => s.setReady);
  const visible = useSceneVisible("desert");
  const atmo = useMemo(() => createAtmosphere(), []);

  useEffect(() => {
    let cancelled = false;
    let built: TerrainField | null = null;
    buildTerrain(profile.terrainSegments, (v) => report("terrain", v)).then((result) => {
      if (cancelled) {
        result.geometry.dispose();
        result.heightMap.dispose();
        return;
      }
      built = result;
      setField(result);
      setReady("desert");
    });
    return () => {
      cancelled = true;
      setReady("desert", false);
      built?.geometry.dispose();
      built?.heightMap.dispose();
    };
  }, [profile.terrainSegments, report, setReady]);

  if (!field) return null;
  return (
    <group visible={visible}>
      <DesertWorld field={field} atmo={atmo} profile={profile} />
    </group>
  );
}

function DesertWorld({ field, atmo, profile }: { field: TerrainField; atmo: Atmosphere; profile: QualityProfile }) {
  const camera = useThree((s) => s.camera) as THREE.PerspectiveCamera;
  const size = useThree((s) => s.size);
  const pointer = useRef({ x: 0, y: 0 });
  const lookTarget = useMemo(() => new THREE.Vector3(), []);
  const tmp = useMemo(() => new THREE.Vector3(), []);

  /* ───────────── materials ───────────── */
  const terrainMaterial = useMemo(() => {
    const steps = profile.detail === 2 ? 14 : profile.detail === 1 ? 10 : 6;
    return new THREE.ShaderMaterial({
      vertexShader: terrainVertex,
      fragmentShader: terrainFragment,
      defines: { SHADOW_STEPS: steps, STEP_GROWTH: (steps >= 14 ? 1.38 : steps >= 10 ? 1.55 : 1.9).toFixed(3), DETAIL: profile.detail },
      uniforms: {
        ...atmo,
        uHeightMap: { value: field.heightMap },
        uHeightBounds: { value: field.heightBounds },
        uSandLit: { value: new THREE.Color("#d4ae7c") },
        uSandShadow: { value: new THREE.Color("#8a6040") },
        uSandCrest: { value: new THREE.Color("#ecd3aa") },
        uWind: { value: WIND.clone() },
        uWindStrength: { value: 1 },
        uMound: { value: new THREE.Vector4(0, 0, 0, 30) },
        uMoundDir: { value: new THREE.Vector4(0, 1, 3, 0) },
        uCrater: { value: new THREE.Vector4(0, 0, 0, 30) },
        uTremor: { value: 0 },
        uTremorCenter: { value: new THREE.Vector2() },
      },
    });
  }, [atmo, field, profile.detail]);

  const skyMaterial = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: skyVertex,
        fragmentShader: skyFragment,
        uniforms: { ...atmo, uSunSize: { value: 0.07 }, uSunVisible: { value: 1 } },
        side: THREE.BackSide,
        depthWrite: false,
      }),
    [atmo],
  );

  const rockMaterial = (color: string, aerial: number, strata: number) =>
    new THREE.ShaderMaterial({
      vertexShader: rockVertex,
      fragmentShader: rockFragment,
      uniforms: { ...atmo, uRockColor: { value: new THREE.Color(color) }, uAerialBoost: { value: aerial }, uStrata: { value: strata } },
    });

  const farMountainMaterial = useMemo(() => rockMaterial("#8a6a50", 0.62, 0.05), []); // eslint-disable-line react-hooks/exhaustive-deps
  const nearMountainMaterial = useMemo(() => rockMaterial("#6d4c36", 0.8, 0.07), []); // eslint-disable-line react-hooks/exhaustive-deps
  const monolithMaterial = useMemo(() => rockMaterial("#8e6143", 1, 0.55), []); // eslint-disable-line react-hooks/exhaustive-deps
  const figureMaterial = useMemo(() => rockMaterial("#1c1410", 1.1, 0), []); // eslint-disable-line react-hooks/exhaustive-deps

  /* ───────────── geometry ───────────── */
  const farRange = useMemo(
    () => buildMountainArc({ radius: 3000, from: -1.25, to: 0.9, height: 330, segments: 260, seed: 3.7, center: new THREE.Vector2(0, 120) }),
    [],
  );
  const nearRange = useMemo(
    () => buildMountainArc({ radius: 2250, from: 0.15, to: 1.05, height: 190, segments: 160, seed: 9.1, center: new THREE.Vector2(0, 120) }),
    [],
  );
  const monoliths = useMemo(() => {
    const spots: { x: number; z: number; s: [number, number, number]; r: number; seed: number }[] = [
      { x: -520, z: -900, s: [95, 130, 70], r: 0.4, seed: 1 },
      { x: -380, z: -1250, s: [60, 95, 80], r: 1.1, seed: 2 },
      { x: 640, z: -1500, s: [140, 160, 90], r: 2.2, seed: 3 },
      { x: 240, z: -2100, s: [70, 110, 60], r: 0.2, seed: 4 },
      { x: -980, z: -420, s: [80, 70, 110], r: 1.7, seed: 5 },
      { x: -760, z: -120, s: [40, 52, 34], r: 0.6, seed: 6 },
    ];
    return spots.map((spot) => ({
      ...spot,
      y: duneHeight(spot.x, spot.z) - spot.s[1] * 0.18,
      geometry: buildMonolith(spot.seed, profile.detail === 0 ? 14 : 26),
    }));
  }, [profile.detail]);

  const figureGeometry = useMemo(() => buildFigure(), []);
  const figures = useRef<THREE.InstancedMesh>(null);
  const figureCount = 5;

  /* ───────────── airborne sand ───────────── */
  const sand = useMemo(() => {
    const count = profile.sandParticles;
    const geometry = new THREE.BufferGeometry();
    const seeds = new Float32Array(count * 4);
    for (let i = 0; i < count; i++) {
      seeds[i * 4] = Math.random();
      seeds[i * 4 + 1] = Math.random();
      seeds[i * 4 + 2] = Math.random();
      seeds[i * 4 + 3] = Math.random();
    }
    geometry.setAttribute("position", new THREE.BufferAttribute(new Float32Array(count * 3), 3));
    geometry.setAttribute("aSeed", new THREE.BufferAttribute(seeds, 4));
    const material = new THREE.ShaderMaterial({
      vertexShader: sandParticlesVertex,
      fragmentShader: sandParticlesFragment,
      uniforms: {
        uTime: atmo.uTime,
        uSunDir: atmo.uSunDir,
        uSunColor: atmo.uSunColor,
        uBox: { value: new THREE.Vector3(90, 30, 90) },
        uCenter: { value: new THREE.Vector3() },
        uWind: { value: WIND.clone() },
        uWindSpeed: { value: 6 },
        uLift: { value: 0 },
        uPixelRatio: { value: 1 },
        uSize: { value: 2.2 },
        uColor: { value: new THREE.Color("#c9a57a") },
        uOpacity: { value: 0.55 },
      },
      transparent: true,
      depthWrite: false,
      blending: THREE.NormalBlending,
    });
    return { geometry, material };
  }, [atmo, profile.sandParticles]);

  useEffect(
    () => () => {
      terrainMaterial.dispose();
      skyMaterial.dispose();
      sand.geometry.dispose();
      sand.material.dispose();
      farRange.dispose();
      nearRange.dispose();
      figureGeometry.dispose();
      monoliths.forEach((m) => m.geometry.dispose());
      [farMountainMaterial, nearMountainMaterial, monolithMaterial, figureMaterial].forEach((m) => m.dispose());
    },
    [terrainMaterial, skyMaterial, sand, farRange, nearRange, figureGeometry, monoliths, farMountainMaterial, nearMountainMaterial, monolithMaterial, figureMaterial],
  );

  const skyRef = useRef<THREE.Mesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  /* ───────────── frame ───────────── */
  useFrame((state, dt) => {
    const scene = useExperience.getState().activeScene;
    if (!isSceneActive("desert")) return;
    const t = state.clock.elapsedTime;
    atmo.uTime.value = t;
    sand.material.uniforms.uPixelRatio!.value = state.gl.getPixelRatio();

    pointer.current.x = damp(pointer.current.x, runtime.pointer.x, 2.4, dt);
    pointer.current.y = damp(pointer.current.y, runtime.pointer.y, 2.4, dt);

    if (scene === "hero" || scene === "finale") {
      if (scene === "finale") finaleRig(t);
      else heroRig(t);
      sand.material.uniforms.uLift!.value = 0;
      sand.material.uniforms.uWindSpeed!.value = 6;
      sand.material.uniforms.uOpacity!.value = scene === "finale" ? 0.25 : 0.55;
    }

    camera.near = 0.5;
    camera.far = 12000;
    camera.updateProjectionMatrix();


    // Walking Fremen silhouettes on a distant crest (scale cue).
    if (figures.current) {
      for (let i = 0; i < figureCount; i++) {
        const along = ((t * 0.9 + i * 5.2) % 260) - 130;
        const x = -150 + along * 0.82 + i * 0.6;
        const z = -430 + along * 0.57;
        dummy.position.set(x, duneHeight(x, z) - 0.1, z);
        dummy.rotation.set(0, Math.atan2(0.82, 0.57), Math.sin(t * 3 + i) * 0.04);
        dummy.scale.setScalar(1.75);
        dummy.updateMatrix();
        figures.current.setMatrixAt(i, dummy.matrix);
      }
      figures.current.instanceMatrix.needsUpdate = true;
    }

  }, -2);

  useFrame(() => {
    if (!isSceneActive("desert")) return;
    const scene = useExperience.getState().activeScene;
    camera.updateMatrixWorld();
    skyRef.current?.position.copy(camera.position);
    (sand.material.uniforms.uCenter!.value as THREE.Vector3).copy(camera.position);

    // Horizon height on screen for the heat-haze effect.
    camera.getWorldDirection(tmp);
    tmp.y = 0;
    tmp.normalize().multiplyScalar(3000).add(camera.position);
    tmp.y = 0;
    tmp.project(camera);
    runtime.horizon = tmp.y * 0.5 + 0.5;
    runtime.haze = scene === "hero" ? 1 - range(runtime.progress.hero, 0.4, 0.9) : scene === "worm" ? 0.6 : 0.25;

    publishAnchor(runtime.anchors, "sun", tmp.copy(atmo.uSunDir.value).multiplyScalar(5000).add(camera.position), camera, size, scene === "hero");
  }, -0.5);

  /** Hero: slow drift above the erg, mouse parallax, scroll dive into the dunes. */
  function heroRig(time: number) {
    applyLook(atmo, LOOKS.dawnHaze, LOOKS.dawnHaze, 0);
    const p = runtime.progress.hero;
    const reveal = runtime.revealStart < 0 ? 0 : easeOut(range(time - runtime.revealStart, 0, 5));
    const heading = -0.16 + Math.sin(time * 0.05) * 0.015;
    const forward = tmp.set(Math.sin(heading), 0, -Math.cos(heading));
    const travel = easeInOut(p) * 300 + time * 0.35;
    const x = 6 + forward.x * travel + pointer.current.x * 1.6;
    const z = 150 + forward.z * travel;
    let ground = duneHeight(x, z);
    for (let k = 1; k <= 3; k++) ground = Math.max(ground, duneHeight(x + forward.x * k * 10, z + forward.z * k * 10) - k * 1.5);
    const height = THREE.MathUtils.lerp(10, 4, range(p, 0.15, 0.75)) + (1 - reveal) * 16;
    const dive = range(p, 0.72, 1);
    camera.position.set(x, ground + height - dive * 3.5, z + (1 - reveal) * 50);
    const pitch = -0.03 - dive * 0.42 + pointer.current.y * 0.035 + (1 - reveal) * 0.06;
    const yaw = heading + pointer.current.x * 0.06;
    lookTarget.set(camera.position.x + Math.sin(yaw) * 100, camera.position.y + Math.tan(pitch) * 100, camera.position.z - Math.cos(yaw) * 100);
    camera.lookAt(lookTarget);
    camera.fov = size.width < size.height ? 62 : 40;
    camera.updateProjectionMatrix();
  }

  /** Finale: the sun sets, night falls, the camera rises and pulls away. */
  function finaleRig(time: number) {
    const p = runtime.progress.finale;
    if (p < 0.5) applyLook(atmo, LOOKS.dawnHaze, LOOKS.sunset, range(p, 0.05, 0.5));
    else applyLook(atmo, LOOKS.sunset, LOOKS.night, range(p, 0.5, 0.85));
    skyMaterial.uniforms.uSunSize!.value = THREE.MathUtils.lerp(0.07, 0.085, range(p, 0, 0.5));
    const k = easeInOut(range(p, 0, 1));
    const x = 40 + Math.sin(time * 0.03) * 4;
    const z = 210 + k * 260;
    const ground = duneHeight(x, z);
    camera.position.set(x + pointer.current.x * 2, ground + 9 + k * 70, z);
    const pitch = THREE.MathUtils.lerp(-0.02, 0.1, range(p, 0.45, 1)) + pointer.current.y * 0.02;
    lookTarget.set(camera.position.x - 15, camera.position.y + Math.tan(pitch) * 100, camera.position.z - 100);
    camera.lookAt(lookTarget);
    camera.fov = size.width < size.height ? 64 : 42;
    camera.updateProjectionMatrix();
  }

  return (
    <>
      <mesh ref={skyRef} material={skyMaterial} frustumCulled={false} renderOrder={-10}>
        <sphereGeometry args={[8000, 48, 24]} />
      </mesh>
      <mesh geometry={field.geometry} material={terrainMaterial} frustumCulled={false} />
      <mesh geometry={farRange} material={farMountainMaterial} />
      <mesh geometry={nearRange} material={nearMountainMaterial} />
      {monoliths.map((m) => (
        <mesh key={m.seed} geometry={m.geometry} material={monolithMaterial} position={[m.x, m.y, m.z]} scale={m.s} rotation={[0, m.r, 0]} />
      ))}
      <instancedMesh ref={figures} args={[figureGeometry, figureMaterial, figureCount]} frustumCulled={false} />
      <points geometry={sand.geometry} material={sand.material} frustumCulled={false} />
      <WormSequence field={field} atmo={atmo} terrain={terrainMaterial} sand={sand.material} profile={profile} />
      <Moons atmo={atmo} />
    </>
  );
}

export { TERRAIN_CENTER };
