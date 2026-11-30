"use client";

import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { useFrame, useThree } from "@react-three/fiber";
import { buildCarryall, buildHarvester, buildOrnithopter } from "@/three/models/vehicles";
import { buildCrysknife, buildMannequin, buildNavigation, buildStillsuit, buildThumper } from "@/three/models/gear";
import { createWearTexture } from "@/three/materials";
import { floorFragment, floorVertex, foldFragment, foldVertex, mistFragment, mistVertex, shieldFragment, shieldVertex, skyFragment, skyVertex } from "./shaders";
import { useExperience } from "@/stores/experience";
import { runtime } from "@/stores/runtime";
import { useSceneRegistry, useSceneVisible } from "@/three/registry";
import type { QualityProfile } from "@/services/quality";
import type { TechId } from "@/content/types";
import { damp, easeOut, publishAnchor, range } from "@/three/utils";

interface Frame {
  /** Orbit target (world). */
  center: [number, number, number];
  /** Camera distance at zoom 1. */
  dist: number;
  /** Plinth ring scale. */
  plinth: number;
  /** Whether a human-scale figure makes sense next to this subject. */
  scale: { at: [number, number, number] } | null;
  /** Hotspot anchors in model-local space. */
  hotspots: Record<string, [number, number, number]>;
}

const v3 = (v: THREE.Vector3): [number, number, number] => [v.x, v.y, v.z];

export function TechScene({ profile }: { profile: QualityProfile }) {
  const visible = useSceneVisible("tech");
  const setReady = useSceneRegistry((s) => s.setReady);
  useEffect(() => {
    setReady("tech");
    return () => setReady("tech", false);
  }, [setReady]);
  return (
    <group visible={visible}>
      <TechWorld profile={profile} />
    </group>
  );
}

function TechWorld({ profile }: { profile: QualityProfile }) {
  const gl = useThree((s) => s.gl);
  const camera = useThree((s) => s.camera) as THREE.PerspectiveCamera;
  const size = useThree((s) => s.size);
  const groups = useRef<Partial<Record<TechId, THREE.Group | null>>>({});
  const wingRefs = useRef<(THREE.Group | null)[]>([]);
  const hammerRef = useRef<THREE.Group>(null);
  const beadRef = useRef<THREE.InstancedMesh>(null);
  const figureRef = useRef<THREE.Mesh>(null);
  const foldRef = useRef<THREE.Mesh>(null);
  const shieldRef = useRef<THREE.Mesh>(null);
  const camPos = useMemo(() => new THREE.Vector3(30, 14, 40), []);
  const camLook = useMemo(() => new THREE.Vector3(), []);
  const tmp = useMemo(() => new THREE.Vector3(), []);
  const cameraTarget = useMemo(() => new THREE.Vector3(), []);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const state = useMemo(() => ({ dist: 40, yaw: 0, pitch: 0.2, hit: -10 }), []);

  /* ───────────── assets ───────────── */
  const assets = useMemo(() => {
    const detail = profile.detail === 0 ? 0 : 1;
    const ornithopter = buildOrnithopter(detail);
    const harvester = buildHarvester();
    const carryall = buildCarryall();
    const mannequin = buildMannequin();
    const stillsuit = buildStillsuit();
    const crysknife = buildCrysknife();
    const thumper = buildThumper();
    const navigation = buildNavigation();
    return { ornithopter, harvester, carryall, mannequin, stillsuit, crysknife, thumper, navigation };
  }, [profile.detail]);

  const wear = useMemo(() => createWearTexture(11), []);
  const env = useMemo(() => {
    if (profile.detail === 0) return null;
    const pmrem = new THREE.PMREMGenerator(gl);
    const room = new RoomEnvironment();
    const target = pmrem.fromScene(room, 0.04);
    room.dispose();
    pmrem.dispose();
    return target;
  }, [gl, profile.detail]);

  const mats = useMemo(() => {
    const bump = wear;
    const metal = (color: string, metalness: number, roughness: number) =>
      new THREE.MeshStandardMaterial({ color, metalness, roughness, roughnessMap: wear, bumpMap: bump, bumpScale: 1.4, envMap: env?.texture, envMapIntensity: 0.55, flatShading: true });
    return {
      hull: metal("#7a6650", 0.55, 0.78),
      dark: metal("#2c241e", 0.7, 0.62),
      heavy: metal("#5a4a3a", 0.6, 0.8),
      glass: new THREE.MeshStandardMaterial({ color: "#8fb0c8", metalness: 0.2, roughness: 0.12, transparent: true, opacity: 0.38, envMap: env?.texture, envMapIntensity: 1.6 }),
      wing: new THREE.MeshStandardMaterial({ color: "#d1b48a", metalness: 0.1, roughness: 0.55, transparent: true, opacity: 0.62, side: THREE.DoubleSide, envMap: env?.texture, envMapIntensity: 0.4 }),
      fabric: new THREE.MeshStandardMaterial({ color: "#44382d", roughness: 0.95, metalness: 0, roughnessMap: wear, bumpMap: bump, bumpScale: 0.6, transparent: true, opacity: 0.88, envMap: env?.texture, envMapIntensity: 0.2 }),
      ghost: new THREE.MeshStandardMaterial({ color: "#2d2620", roughness: 0.9, transparent: true, opacity: 0.55, depthWrite: false }),
      tube: new THREE.MeshStandardMaterial({ color: "#638eb5", emissive: "#2a5a88", emissiveIntensity: 0.8, roughness: 0.4, metalness: 0.2 }),
      fitting: metal("#a98b55", 0.7, 0.5),
      bead: new THREE.MeshBasicMaterial({ color: "#9cc7ee" }),
      knife: new THREE.MeshStandardMaterial({ color: "#ece6d4", emissive: "#d9d1b8", emissiveIntensity: 0.18, roughness: 0.32, metalness: 0.05, envMap: env?.texture, envMapIntensity: 0.8 }),
      grip: new THREE.MeshStandardMaterial({ color: "#3a2a1f", roughness: 0.9, roughnessMap: wear, bumpMap: bump, bumpScale: 1 }),
      figure: new THREE.MeshStandardMaterial({ color: "#1a1511", roughness: 1 }),
      shield: new THREE.ShaderMaterial({
        vertexShader: shieldVertex,
        fragmentShader: shieldFragment,
        uniforms: { uTime: { value: 0 }, uHitTime: { value: -10 }, uHit: { value: new THREE.Vector3(0.6, 0.3, 0.7) } },
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        side: THREE.DoubleSide,
      }),
      fold: new THREE.ShaderMaterial({ vertexShader: foldVertex, fragmentShader: foldFragment, uniforms: { uTime: { value: 0 } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide }),
      mist: new THREE.ShaderMaterial({ vertexShader: mistVertex, fragmentShader: mistFragment, uniforms: { uTime: { value: 0 } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }),
      tank: new THREE.MeshStandardMaterial({ color: "#a9c4d4", transparent: true, opacity: 0.2, roughness: 0.05, metalness: 0.1, envMap: env?.texture, envMapIntensity: 1.6, side: THREE.DoubleSide, depthWrite: false }),
      floor: new THREE.ShaderMaterial({
        vertexShader: floorVertex,
        fragmentShader: floorFragment,
        uniforms: { uTime: { value: 0 }, uSand: { value: 0 }, uSpeed: { value: 0 }, uScale: { value: 1 }, uHaze: { value: new THREE.Color("#a8855f") } },
        transparent: true,
        depthWrite: true,
      }),
      sky: new THREE.ShaderMaterial({ vertexShader: skyVertex, fragmentShader: skyFragment, uniforms: { uSand: { value: 0 }, uHaze: { value: new THREE.Color("#a8855f") } }, side: THREE.BackSide, depthWrite: false }),
    };
  }, [wear, env]);

  const frames = useMemo<Record<TechId, Frame>>(
    () => ({
      ornithopter: { center: [0, 3.4, 3.2], dist: 36, plinth: 1, scale: { at: [-8, 0, 2] }, hotspots: Object.fromEntries(Object.entries(assets.ornithopter.hotspots).map(([k, v]) => [k, v3(v)])) },
      harvester: { center: [0, 16, 0], dist: 118, plinth: 3.2, scale: { at: [-17, 0, -24] }, hotspots: Object.fromEntries(Object.entries(assets.harvester.hotspots).map(([k, v]) => [k, v3(v)])) },
      carryall: { center: [0, 4, 0], dist: 120, plinth: 3.4, scale: { at: [-20, -14, 0] }, hotspots: Object.fromEntries(Object.entries(assets.carryall.hotspots).map(([k, v]) => [k, v3(v)])) },
      stillsuit: { center: [0, 0.95, 0], dist: 4.2, plinth: 0.16, scale: null, hotspots: Object.fromEntries(Object.entries(assets.stillsuit.hotspots).map(([k, v]) => [k, v3(v)])) },
      "holtzman-shield": { center: [0, 0.95, 0], dist: 5.6, plinth: 0.2, scale: null, hotspots: { generator: [0, 0.98, 0.18], "slow-blade": [-0.32, 0.95, -0.4], lasgun: [0.9, 1.3, -0.7] } },
      crysknife: { center: [0, 0.55, 0], dist: 3.0, plinth: 0.1, scale: null, hotspots: Object.fromEntries(Object.entries(assets.crysknife.hotspots).map(([k, v]) => [k, [v.x * 1.5, v.y * 1.5 + 0.2, v.z]])) },
      thumper: { center: [0, 0.5, 0], dist: 2.6, plinth: 0.1, scale: { at: [-1.1, 0, 0.2] }, hotspots: Object.fromEntries(Object.entries(assets.thumper.hotspots).map(([k, v]) => [k, v3(v)])) },
      navigation: { center: [4, 0, -6], dist: 135, plinth: 5, scale: null, hotspots: Object.fromEntries(Object.entries(assets.navigation.hotspots).map(([k, v]) => [k, v3(v)])) },
    }),
    [assets],
  );

  const beadCount = 36;

  useEffect(
    () => () => {
      Object.values(assets).forEach((entry) => Object.values(entry).forEach((value) => value instanceof THREE.BufferGeometry && value.dispose()));
      assets.stillsuit.tubes.dispose();

    },
    [assets],
  );

  useEffect(() => () => Object.values(mats).forEach((material) => material.dispose()), [mats]);
  useEffect(() => () => wear.dispose(), [wear]);
  useEffect(() => () => env?.dispose(), [env]);

  useFrame((frame, dt) => {
    const exp = useExperience.getState();
    if (exp.activeScene !== "tech") return;
    const t = frame.clock.elapsedTime;
    const item = exp.tech;
    const f = frames[item];
    const view = item === "ornithopter" ? exp.techView : "inspect";
    const sand = view === "inspect" ? 0 : 1;

    /* visibility of models */
    (Object.keys(groups.current) as TechId[]).forEach((id) => {
      const g = groups.current[id];
      if (g) g.visible = id === item;
    });

    /* environment: plinth ↔ sand */
    const floorU = mats.floor.uniforms;
    floorU.uTime!.value = t;
    floorU.uSand!.value = damp(floorU.uSand!.value as number, sand, 3, dt);
    floorU.uSpeed!.value = view === "flight" ? 22 : 0;
    floorU.uScale!.value = damp(floorU.uScale!.value as number, f.plinth, 4, dt);
    mats.sky.uniforms.uSand!.value = floorU.uSand!.value;
    mats.shield.uniforms.uTime!.value = t;
    mats.fold.uniforms.uTime!.value = t;
    mats.mist.uniforms.uTime!.value = t;
    if (t - state.hit > 3.4) {
      state.hit = t;
      mats.shield.uniforms.uHitTime!.value = t;
      (mats.shield.uniforms.uHit!.value as THREE.Vector3).set(Math.sin(t * 7.1) * 0.8, Math.cos(t * 3.3) * 0.5, 0.6).normalize();
    }

    /* ornithopter animation */
    const og = groups.current.ornithopter;
    if (og) {
      let y = 2.7;
      let amp = exp.wings ? 0.32 : 0;
      let freq = 5.2;
      let bank = 0;
      if (view === "flight") {
        y = 16 + Math.sin(t * 1.3) * 0.9;
        amp = 0.42;
        freq = 9.5;
        bank = Math.sin(t * 0.7) * 0.12;
      } else if (view === "landing") {
        const u = (t % 10) / 10;
        y = THREE.MathUtils.lerp(30, 2.7, easeOut(range(u, 0.02, 0.78)));
        const settle = range(u, 0.62, 0.86);
        amp = THREE.MathUtils.lerp(0.4, 0.05, settle);
        freq = THREE.MathUtils.lerp(8, 3, settle);
        bank = Math.sin(u * 8) * 0.05 * (1 - settle);
      }
      og.position.y = damp(og.position.y, y, view === "landing" ? 30 : 4, dt);
      og.rotation.z = damp(og.rotation.z, bank, 3, dt);
      og.rotation.x = view === "flight" ? -0.05 : 0;
      wingRefs.current.forEach((wing, i) => {
        if (!wing) return;
        const side = assets.ornithopter.pivots[i]![3];
        const phase = i >= 2 ? 1.2 : 0;
        const a = (exp.wings ? Math.sin(t * freq + phase) * amp : 0) + (view === "flight" ? 0.08 : 0.04);
        wing.rotation.z = side * a;
      });
    }

    /* stillsuit water beads */
    if (beadRef.current && item === "stillsuit") {
      for (let i = 0; i < beadCount; i++) {
        const path = assets.stillsuit.paths[i % assets.stillsuit.paths.length]!;
        const u = (t * 0.12 + i * 0.173) % 1;
        path.getPointAt(u, tmp);
        dummy.position.copy(tmp);
        dummy.scale.setScalar(0.012 + 0.006 * Math.sin(t * 4 + i));
        dummy.updateMatrix();
        beadRef.current.setMatrixAt(i, dummy.matrix);
      }
      beadRef.current.instanceMatrix.needsUpdate = true;
    }
    if (shieldRef.current) shieldRef.current.rotation.y = t * 0.05;
    if (foldRef.current) foldRef.current.rotation.z = t * 0.08;

    /* thumper hammer */
    if (hammerRef.current) {
      const age = (performance.now() - exp.thumperAt) / 1000;
      const active = exp.thumperAt > 0 && age < 6;
      const phase = active ? Math.max(0, Math.sin(t * 8)) : Math.max(0, Math.sin(t * 2.2)) * 0.25;
      hammerRef.current.rotation.z = -phase * 0.5;
    }

    /* human scale reference */
    if (figureRef.current) {
      const s = f.scale;
      figureRef.current.visible = !!s && exp.techScale;
      if (s) figureRef.current.position.set(...s.at);
    }

    /* camera */
    const center = tmp.set(...f.center);
    if (view === "flight") {
      const k = 1 - Math.exp(-3 * dt);
      const want = cameraTarget.set(-15 + runtime.pointer.x * 4, 20 + runtime.pointer.y * 2, 40);
      camPos.lerp(want, k);
      camLook.lerp(tmp.set(0, 14.5, 0), k);
    } else if (view === "landing") {
      const k = 1 - Math.exp(-3 * dt);
      camPos.lerp(cameraTarget.set(-28 + runtime.pointer.x * 4, 9 + runtime.pointer.y * 2, 38), k);
      camLook.lerp(tmp.set(0, 9, 0), k);
    } else {
      state.dist = damp(state.dist, f.dist / exp.techZoom, 3.5, dt);
      state.yaw = damp(state.yaw, runtime.techDrag.x + t * 0.06 + 0.5 + runtime.pointer.x * 0.12, 4, dt);
      state.pitch = damp(state.pitch, THREE.MathUtils.clamp(0.2 + runtime.techDrag.y + runtime.pointer.y * 0.05, -0.15, 1.15), 4, dt);
      const want = cameraTarget.set(
        center.x + Math.sin(state.yaw) * Math.cos(state.pitch) * state.dist,
        center.y + Math.sin(state.pitch) * state.dist,
        center.z + Math.cos(state.yaw) * Math.cos(state.pitch) * state.dist,
      );
      const k = 1 - Math.exp(-5 * dt);
      camPos.lerp(want, k);
      camLook.lerp(center, k);
    }
    camera.position.copy(camPos);
    camera.lookAt(camLook);
    camera.fov = size.width < size.height ? 56 : 36;
    camera.near = 0.05;
    camera.far = 9000;
    camera.updateProjectionMatrix();
    camera.updateMatrixWorld();

    /* hotspot anchors */
    const group = groups.current[item];
    for (const [key, local] of Object.entries(f.hotspots)) {
      if (!group) break;
      tmp.set(...local);
      group.localToWorld(tmp);
      publishAnchor(runtime.anchors, `tech-${key}`, tmp, camera, size, view === "inspect");
    }
    runtime.anchors.forEach((entry, key) => {
      if (key.startsWith("tech-") && !Object.hasOwn(f.hotspots, key.slice(5))) entry.visible = false;
    });
  });

  const o = assets.ornithopter;
  return (
    <>
      <mesh material={mats.sky} frustumCulled={false} renderOrder={-20}>
        <sphereGeometry args={[4000, 24, 12]} />
      </mesh>
      <mesh material={mats.floor} rotation={[-Math.PI / 2, 0, 0]} renderOrder={-5} frustumCulled={false}>
        <circleGeometry args={[900, 64]} />
      </mesh>

      <directionalLight position={[-40, 60, 30]} intensity={3.4} color="#ffd9a8" />
      <directionalLight position={[50, 20, -60]} intensity={1.3} color="#7aa3c8" />
      <hemisphereLight args={["#bba68a", "#241b14", 0.7]} />

      {/* ornithopter */}
      <group ref={(g) => void (groups.current.ornithopter = g)} position={[0, 2.7, 0]}>
        <mesh geometry={o.hull} material={mats.hull} />
        <mesh geometry={o.glass} material={mats.glass} />
        {o.pivots.map(([x, y, z, side], i) => (
          <group key={i} ref={(w) => void (wingRefs.current[i] = w)} position={[x, y, z]} scale={[side, 1, 1]}>
            <mesh geometry={o.wing} material={mats.wing} />
          </group>
        ))}
      </group>

      {/* harvester */}
      <group ref={(g) => void (groups.current.harvester = g)}>
        <mesh geometry={assets.harvester.hull} material={mats.heavy} />
      </group>

      {/* carryall */}
      <group ref={(g) => void (groups.current.carryall = g)} position={[0, 18, 0]}>
        <mesh geometry={assets.carryall.hull} material={mats.dark} />
      </group>

      {/* stillsuit */}
      <group ref={(g) => void (groups.current.stillsuit = g)}>
        <mesh geometry={assets.mannequin} material={mats.fabric} />
        <mesh geometry={assets.stillsuit.tubes} material={mats.tube} />
        <mesh geometry={assets.stillsuit.fittings} material={mats.fitting} />
        <instancedMesh ref={beadRef} args={[undefined, undefined, beadCount]} material={mats.bead} frustumCulled={false}>
          <sphereGeometry args={[1, 8, 6]} />
        </instancedMesh>
      </group>

      {/* holtzman shield */}
      <group ref={(g) => void (groups.current["holtzman-shield"] = g)}>
        <mesh geometry={assets.mannequin} material={mats.ghost} />
        <mesh ref={shieldRef} material={mats.shield} position={[0, 0.95, 0]} scale={[0.82, 1.18, 0.82]} renderOrder={4}>
          <sphereGeometry args={[1, 64, 40]} />
        </mesh>
        <mesh position={[0, 0.98, 0.17]} material={mats.fitting}>
          <boxGeometry args={[0.2, 0.06, 0.04]} />
        </mesh>
      </group>

      {/* crysknife */}
      <group ref={(g) => void (groups.current.crysknife = g)} position={[0, 0.5, 0]} scale={1.5} rotation={[0, 0, 0.12]}>
        <mesh geometry={assets.crysknife.blade} material={mats.knife} />
        <mesh geometry={assets.crysknife.hilt} material={mats.grip} />
      </group>

      {/* thumper */}
      <group ref={(g) => void (groups.current.thumper = g)}>
        <mesh geometry={assets.thumper.body} material={mats.hull} />
        <mesh geometry={assets.thumper.coil} material={mats.fitting} />
        <group ref={hammerRef} position={[0.075, 0.88, 0]}>
          <group position={[-0.075, 0, 0]}>
            <mesh geometry={assets.thumper.hammer} material={mats.dark} position={[0, -0.88, 0]} />
          </group>
        </group>
      </group>

      {/* navigation */}
      <group ref={(g) => void (groups.current.navigation = g)}>
        <mesh geometry={assets.navigation.hull} material={mats.dark} />
        <mesh ref={foldRef} material={mats.fold} position={[0, 0, -36]}>
          <torusGeometry args={[11, 0.7, 24, 160]} />
        </mesh>
        <mesh geometry={assets.navigation.tank} material={mats.tank} />
        <mesh material={mats.mist} position={[14, -1, -4]}>
          <cylinderGeometry args={[0.95, 0.95, 3, 20, 1, true]} />
        </mesh>
      </group>

      {/* human-scale reference */}
      <mesh ref={figureRef} geometry={assets.mannequin} material={mats.figure} visible={false} />
    </>
  );
}
