"use client";

import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame, useThree } from "@react-three/fiber";
import type { TerrainField } from "./terrain";
import { applyLook, LOOKS, type Atmosphere } from "./atmosphere";
import { buildFigure } from "./geometry";
import { cascadeFragment, cascadeVertex, dustFragment, dustVertex, teethFragment, teethVertex, wormFragment, wormVertex } from "@/shaders/worm";
import { rockFragment, rockVertex } from "@/shaders/desert";
import { buildHarvester } from "@/three/models/vehicles";
import type { QualityProfile } from "@/services/quality";
import { runtime } from "@/stores/runtime";
import { useExperience } from "@/stores/experience";
import { createNoise2D } from "@/lib/noise";
import { damp, easeInOut, easeOut, publishAnchor, range } from "@/three/utils";

/* ───────────── Choreography constants ───────────── */

const CAMERA_START = new THREE.Vector3(-420, 0, 80);
const VIEW_DIR = new THREE.Vector3(0.16, 0, -1).normalize();
const RIGHT = new THREE.Vector3().crossVectors(VIEW_DIR, new THREE.Vector3(0, 1, 0)).normalize();
const EMERGE = CAMERA_START.clone().addScaledVector(VIEW_DIR, 175).addScaledVector(RIGHT, 18);
const TOWARD_CAMERA = VIEW_DIR.clone().negate();
const RADIUS = 21;

/** TypeScript twin of WORM_SPINE (GLSL). */
class Spine {
  p0 = new THREE.Vector3();
  p1 = new THREE.Vector3();
  p2 = new THREE.Vector3();
  p3 = new THREE.Vector3();
  sway = 4;
  time = 0;
  private a = new THREE.Vector3();
  private b = new THREE.Vector3();

  update(base: THREE.Vector3, emergence: number, ground: number) {
    const e = emergence;
    const H = e * 125;
    const sink = -70 * (1 - range(e, 0, 0.18));
    const lean = TOWARD_CAMERA;
    this.p0.copy(base).addScaledVector(lean, -260).setY(ground - 150 + sink);
    this.p1.copy(base).addScaledVector(lean, -70).setY(ground - 14 + sink);
    this.p2.copy(base).addScaledVector(lean, H * 0.04).setY(ground + H * 0.72 + sink);
    this.p3.copy(base).addScaledVector(lean, H * 0.34).setY(ground + H + sink - 6);
  }

  bez(u: number, out: THREE.Vector3) {
    const v = 1 - u;
    return out
      .copy(this.p0)
      .multiplyScalar(v * v * v)
      .addScaledVector(this.p1, 3 * v * v * u)
      .addScaledVector(this.p2, 3 * v * u * u)
      .addScaledVector(this.p3, u * u * u);
  }

  at(u: number, out: THREE.Vector3) {
    this.bez(u, out);
    return out.addScaledVector(RIGHT, Math.sin(u * 5 - this.time * 0.5) * this.sway * (1 - u));
  }

  frame(u: number, T: THREE.Vector3, N: THREE.Vector3, B: THREE.Vector3) {
    this.at(u + 0.002, this.a);
    this.at(u - 0.002, this.b);
    T.subVectors(this.a, this.b).normalize();
    N.crossVectors(RIGHT, T).normalize();
    B.crossVectors(T, N);
  }
}

const noise = createNoise2D(4242);

export function WormSequence({
  field,
  atmo,
  terrain,
  sand,
  profile,
}: {
  field: TerrainField;
  atmo: Atmosphere;
  terrain: THREE.ShaderMaterial;
  sand: THREE.ShaderMaterial;
  profile: QualityProfile;
}) {
  const camera = useThree((s) => s.camera) as THREE.PerspectiveCamera;
  const size = useThree((s) => s.size);
  const spine = useMemo(() => new Spine(), []);
  const group = useRef<THREE.Group>(null);
  const shake = useRef(0);

  const ground = useMemo(() => {
    let h = -Infinity;
    for (let i = -2; i <= 2; i++) for (let j = -2; j <= 2; j++) h = Math.max(h, field.heightAt(EMERGE.x + i * 12, EMERGE.z + j * 12));
    return h;
  }, [field]);

  const spineUniforms = useMemo(
    () => ({
      uP0: { value: spine.p0 },
      uP1: { value: spine.p1 },
      uP2: { value: spine.p2 },
      uP3: { value: spine.p3 },
      uRight: { value: RIGHT.clone() },
      uSway: { value: 4 },
      uWormTime: { value: 0 },
      uRadius: { value: RADIUS },
      uAperture: { value: 0 },
    }),
    [spine],
  );

  /* ───────────── body ───────────── */
  const body = useMemo(() => {
    const [radial, along] = profile.wormSegments;
    const mouthRows = Math.round(along * 0.22);
    const rows = along + mouthRows;
    const params = new Float32Array((rows + 1) * (radial + 1) * 2);
    let k = 0;
    for (let j = 0; j <= rows; j++) {
      const u = j <= along ? j / along : 1 + ((j - along) / mouthRows) * 0.25;
      for (let i = 0; i <= radial; i++) {
        params[k++] = u;
        params[k++] = (i / radial) * Math.PI * 2;
      }
    }
    const indices: number[] = [];
    for (let j = 0; j < rows; j++) {
      for (let i = 0; i < radial; i++) {
        const a = j * (radial + 1) + i;
        const b = a + radial + 1;
        indices.push(a, a + 1, b, a + 1, b + 1, b);
      }
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(new Float32Array((rows + 1) * (radial + 1) * 3), 3));
    geometry.setAttribute("aParam", new THREE.BufferAttribute(params, 2));
    geometry.setIndex(indices);
    const material = new THREE.ShaderMaterial({
      vertexShader: wormVertex,
      fragmentShader: wormFragment,
      uniforms: { ...atmo, ...spineUniforms, uSandLine: { value: ground } },
      side: THREE.DoubleSide,
    });
    return { geometry, material };
  }, [atmo, spineUniforms, profile.wormSegments, ground]);

  /* ───────────── teeth ───────────── */
  const headUniforms = useMemo(
    () => ({
      uHeadPos: { value: new THREE.Vector3() },
      uHeadT: { value: new THREE.Vector3() },
      uHeadN: { value: new THREE.Vector3() },
      uHeadB: { value: new THREE.Vector3() },
    }),
    [],
  );

  const teeth = useMemo(() => {
    const count = profile.wormTeeth;
    const cone = new THREE.ConeGeometry(0.035, 1, 5, 1);
    cone.translate(0, 0.5, 0);
    const geometry = new THREE.InstancedBufferGeometry().copy(cone as unknown as THREE.InstancedBufferGeometry);
    geometry.instanceCount = count;
    const data = new Float32Array(count * 4);
    const rings = Math.round(Math.sqrt(count / 6));
    const perRing = Math.ceil(count / rings);
    for (let i = 0; i < count; i++) {
      const ring = Math.floor(i / perRing);
      const k = (ring + Math.random() * 0.6) / rings;
      data[i * 4] = Math.min(0.98, 0.04 + k * 0.92);
      data[i * 4 + 1] = ((i % perRing) / perRing) * Math.PI * 2 + Math.random() * 0.05;
      data[i * 4 + 2] = (0.1 + Math.random() * 0.16) * (1 - k * 0.45);
      data[i * 4 + 3] = Math.random();
    }
    geometry.setAttribute("aTooth", new THREE.InstancedBufferAttribute(data, 4));
    const material = new THREE.ShaderMaterial({
      vertexShader: teethVertex,
      fragmentShader: teethFragment,
      uniforms: { ...atmo, ...headUniforms, uRadius: spineUniforms.uRadius, uAperture: spineUniforms.uAperture, uWormTime: spineUniforms.uWormTime },
    });
    return { geometry, material };
  }, [atmo, headUniforms, spineUniforms, profile.wormTeeth]);

  /* ───────────── sand cascades & dust ───────────── */
  const cascade = useMemo(() => {
    const count = profile.detail === 0 ? 700 : 2200;
    const geometry = new THREE.BufferGeometry();
    const seeds = new Float32Array(count * 4).map(() => Math.random());
    geometry.setAttribute("position", new THREE.BufferAttribute(new Float32Array(count * 3), 3));
    geometry.setAttribute("aSeed", new THREE.BufferAttribute(seeds, 4));
    const material = new THREE.ShaderMaterial({
      vertexShader: cascadeVertex,
      fragmentShader: cascadeFragment,
      uniforms: { ...spineUniforms, uEmergence: { value: 0 }, uPixelRatio: { value: 1 }, uSunColor: atmo.uSunColor, uFogColor: atmo.uFogColor },
      transparent: true,
      depthWrite: false,
    });
    return { geometry, material };
  }, [atmo, spineUniforms, profile.detail]);

  const dust = useMemo(() => {
    const count = profile.detail === 0 ? 18 : 46;
    const quad = new THREE.PlaneGeometry(1, 1);
    const geometry = new THREE.InstancedBufferGeometry().copy(quad as unknown as THREE.InstancedBufferGeometry);
    geometry.instanceCount = count;
    const puffs = new Float32Array(count * 4).map(() => Math.random());
    geometry.setAttribute("aPuff", new THREE.InstancedBufferAttribute(puffs, 4));
    const material = new THREE.ShaderMaterial({
      vertexShader: dustVertex,
      fragmentShader: dustFragment,
      uniforms: { ...atmo, uOrigin: { value: new THREE.Vector3(EMERGE.x, ground - 4, EMERGE.z) }, uAmount: { value: 0 } },
      transparent: true,
      depthWrite: false,
    });
    return { geometry, material };
  }, [atmo, ground, profile.detail]);

  /* ───────────── scale props: harvester + walkers ───────────── */
  const props = useMemo(() => {
    const harvester = buildHarvester().hull;
    const material = new THREE.ShaderMaterial({
      vertexShader: rockVertex,
      fragmentShader: rockFragment,
      uniforms: { ...atmo, uRockColor: { value: new THREE.Color("#4a3a2e") }, uAerialBoost: { value: 1 }, uStrata: { value: 0 } },
    });
    const harvesterPos = EMERGE.clone().addScaledVector(RIGHT, -260).addScaledVector(VIEW_DIR, 90);
    harvesterPos.y = field.heightAt(harvesterPos.x, harvesterPos.z) - 1.5;
    const figure = buildFigure();
    return { harvester, material, harvesterPos, figure };
  }, [atmo, field]);

  useEffect(
    () => () => {
      body.geometry.dispose();
      body.material.dispose();
      teeth.geometry.dispose();
      teeth.material.dispose();
      cascade.geometry.dispose();
      cascade.material.dispose();
      dust.geometry.dispose();
      dust.material.dispose();
      props.harvester.dispose();
      props.figure.dispose();
      props.material.dispose();
    },
    [body, teeth, cascade, dust, props],
  );

  const T = useMemo(() => new THREE.Vector3(), []);
  const N = useMemo(() => new THREE.Vector3(), []);
  const B = useMemo(() => new THREE.Vector3(), []);
  const head = useMemo(() => new THREE.Vector3(), []);
  const look = useMemo(() => new THREE.Vector3(), []);
  const mound = useMemo(() => new THREE.Vector3(), []);
  const camTarget = useMemo(() => new THREE.Vector3(), []);
  const lastIntensity = useRef(0);

  useFrame((state, dt) => {
    const active = useExperience.getState().activeScene === "worm";
    const prewarm = runtime.prewarming;
    if (group.current) group.current.visible = active || prewarm;
    if (!active) {
      if (!prewarm) {
        terrain.uniforms.uMound!.value.z = 0;
        terrain.uniforms.uCrater!.value.z = 0;
        terrain.uniforms.uTremor!.value = 0;
        runtime.wormIntensity = 0;
      }
      if (!prewarm) return;
    }

    const t = state.clock.elapsedTime;
    const p = runtime.progress.worm;
    const tremor = range(p, 0.16, 0.38);
    const approach = range(p, 0.36, 0.6);
    const emergence = easeInOut(range(p, 0.56, 0.84));
    const aperture = easeOut(range(p, 0.68, 0.86));
    const pullback = easeInOut(range(p, 0.84, 1));
    const thumpAge = (performance.now() - useExperience.getState().thumperAt) / 1000;
    const thump = thumpAge < 4 ? Math.exp(-thumpAge * 1.2) : 0;

    // Atmosphere darkens as the storm of sand rises.
    applyLook(atmo, LOOKS.wormDust, LOOKS.wormStorm, Math.max(approach * 0.35, emergence * 0.9) * (1 - pullback * 0.45));

    // Spine.
    spine.time = t;
    spine.sway = 3 + approach * 3;
    spine.update(EMERGE, emergence, ground);
    spineUniforms.uWormTime.value = t;
    spineUniforms.uSway.value = spine.sway;
    spineUniforms.uAperture.value = aperture;
    spine.at(1, head);
    spine.frame(1, T, N, B);
    headUniforms.uHeadPos.value.copy(head);
    headUniforms.uHeadT.value.copy(T);
    headUniforms.uHeadN.value.copy(N);
    headUniforms.uHeadB.value.copy(B);
    cascade.material.uniforms.uEmergence!.value = emergence * (1 - pullback * 0.5);
    cascade.material.uniforms.uPixelRatio!.value = state.gl.getPixelRatio();
    dust.material.uniforms.uAmount!.value = Math.min(1, emergence * 1.3 + approach * 0.25) * (1 - pullback * 0.35);

    // Terrain: tremor rings, travelling mound, emergence crater.
    const tremorU = terrain.uniforms.uTremor!;
    tremorU.value = tremor * (1 - emergence) * 1.4 + thump * 0.8;
    (terrain.uniforms.uTremorCenter!.value as THREE.Vector2).set(CAMERA_START.x, CAMERA_START.z);
    mound.copy(EMERGE).addScaledVector(VIEW_DIR, THREE.MathUtils.lerp(560, 0, approach));
    const moundU = terrain.uniforms.uMound!.value as THREE.Vector4;
    moundU.set(mound.x, mound.z, approach * 9 * (1 - range(emergence, 0, 0.3)), 26);
    (terrain.uniforms.uMoundDir!.value as THREE.Vector4).set(TOWARD_CAMERA.x, TOWARD_CAMERA.z, 4.5, 0);
    (terrain.uniforms.uCrater!.value as THREE.Vector4).set(EMERGE.x, EMERGE.z, emergence * 11, RADIUS * 2.1);

    // Airborne sand lifts with the vibrations.
    sand.uniforms.uLift!.value = tremor * 0.6 + approach * 0.8;
    sand.uniforms.uWindSpeed!.value = 6 + approach * 10 + emergence * 14;
    sand.uniforms.uOpacity!.value = 0.5 + emergence * 0.4;

    // Camera.
    const intensity = Math.min(1, tremor * 0.25 + approach * 0.55 + emergence * 0.9) * (1 - pullback * 0.85) + thump * 0.3;
    runtime.wormIntensity = intensity;
    lastIntensity.current = intensity;
    shake.current = damp(shake.current, intensity, 4, dt);
    const sx = noise(t * 7.1, 1.3) * 0.18 * shake.current;
    const sy = noise(t * 8.3, 7.9) * 0.14 * shake.current;

    const startGround = field.heightAt(CAMERA_START.x, CAMERA_START.z);
    camTarget.copy(CAMERA_START).addScaledVector(RIGHT, approach * 10 - emergence * 6).addScaledVector(VIEW_DIR, -approach * 12);
    camTarget.y = startGround + 1.7 + approach * 2.5 + emergence * 3;
    // Pull back to reveal the scale against the erg.
    const far = CAMERA_START.clone().addScaledVector(VIEW_DIR, -330).addScaledVector(RIGHT, -210);
    far.y = field.heightAt(far.x, far.z) + 90;
    camTarget.lerp(far, pullback);
    camera.position.set(camTarget.x + sx, camTarget.y + sy, camTarget.z);

    // Look: horizon → mound → head → whole body.
    look.copy(CAMERA_START).addScaledVector(VIEW_DIR, 400);
    look.y = startGround + 6 + Math.sin(t * 0.3) * 0.3;
    const lookMound = mound.clone().setY(ground + 4);
    look.lerp(lookMound, approach * 0.55 * (1 - emergence));
    const lookHead = head.clone().addScaledVector(T, -RADIUS * 0.6);
    look.lerp(lookHead, emergence * 0.85);
    const lookBody = EMERGE.clone().setY(ground + 55);
    look.lerp(lookBody, pullback);
    camera.lookAt(look);
    camera.fov = (size.width < size.height ? 70 : 46) + emergence * 6 - pullback * 8;
    camera.updateProjectionMatrix();

    publishAnchor(runtime.anchors, "worm-head", head, camera, size, emergence > 0.5);
  });

  return (
    <group ref={group}>
      <mesh geometry={body.geometry} material={body.material} frustumCulled={false} />
      <mesh geometry={teeth.geometry} material={teeth.material} frustumCulled={false} />
      <points geometry={cascade.geometry} material={cascade.material} frustumCulled={false} />
      <mesh geometry={dust.geometry} material={dust.material} frustumCulled={false} renderOrder={5} />
      <mesh geometry={props.harvester} material={props.material} position={props.harvesterPos} rotation={[0, 0.9, 0]} scale={0.9} />
      {[0, 1, 2].map((i) => {
        const x = EMERGE.x - 140 + i * 2.2;
        const z = EMERGE.z + 40 + i * 1.4;
        return <mesh key={i} geometry={props.figure} material={props.material} position={[x, field.heightAt(x, z) - 0.1, z]} scale={1.8} />;
      })}
    </group>
  );
}
