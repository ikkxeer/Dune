"use client";

import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame, useThree } from "@react-three/fiber";
import { ARRAKIS_MARKERS, PLANET_ORDER } from "@/config/arrakis-map";
import { LOOKS, PLANET_SPACING, planetX } from "./looks";
import { backdropFragment, backdropVertex, planetFragment, planetVertex, shellFragment, shellVertex, starFragment, starVertex } from "./shaders";
import { useExperience } from "@/stores/experience";
import { runtime } from "@/stores/runtime";
import { useSceneRegistry, useSceneVisible } from "@/three/registry";
import type { QualityProfile } from "@/services/quality";
import { damp, easeInOut, publishAnchor, range } from "@/three/utils";
import { mulberry32 } from "@/lib/noise";
import { createArrakisMoonMaterial } from "../shared/arrakisMoons";

const SHELL = 1.12;
const DEG = Math.PI / 180;

export function SpaceScene({ profile }: { profile: QualityProfile }) {
  const visible = useSceneVisible("space");
  const setReady = useSceneRegistry((s) => s.setReady);
  useEffect(() => {
    setReady("space");
    return () => setReady("space", false);
  }, [setReady]);
  return (
    <group visible={visible}>
      <SpaceWorld profile={profile} />
    </group>
  );
}

function SpaceWorld({ profile }: { profile: QualityProfile }) {
  const camera = useThree((s) => s.camera) as THREE.PerspectiveCamera;
  const size = useThree((s) => s.size);
  const planetGroups = useRef<(THREE.Group | null)[]>([]);
  const arrakisQuat = useRef(new THREE.Quaternion());
  const mapGroup = useRef<THREE.Group>(null);
  const ringRefs = useRef<(THREE.LineLoop | null)[]>([]);
  const moonRefs = useRef<(THREE.Mesh | null)[]>([]);
  const kaitainRing = useRef<THREE.Group>(null);
  const camPos = useMemo(() => new THREE.Vector3(0, 6, 150), []);
  const camLook = useMemo(() => new THREE.Vector3(), []);
  const wantPos = useMemo(() => new THREE.Vector3(), []);
  const wantLook = useMemo(() => new THREE.Vector3(), []);
  const tmp = useMemo(() => new THREE.Vector3(), []);
  const toCamera = useMemo(() => new THREE.Vector3(), []);
  const tmp2 = useMemo(() => new THREE.Vector3(), []);
  const qa = useMemo(() => new THREE.Quaternion(), []);
  const qb = useMemo(() => new THREE.Quaternion(), []);
  const euler = useMemo(() => new THREE.Euler(), []);
  const bgNow = useMemo(() => new THREE.Color(LOOKS.arrakis.bg), []);
  const glowNow = useMemo(() => new THREE.Color(LOOKS.arrakis.glow), []);
  const bgTarget = useMemo(() => new THREE.Color(), []);
  const glowTarget = useMemo(() => new THREE.Color(), []);
  const sunNow = useMemo(() => new THREE.Vector3(), []);
  const initialised = useRef(false);

  const sphere = useMemo(() => new THREE.SphereGeometry(1, 48 + profile.detail * 32, 32 + profile.detail * 20), [profile.detail]);
  useEffect(() => () => sphere.dispose(), [sphere]);

  const planetMaterials = useMemo(
    () =>
      PLANET_ORDER.map((id) => {
        const look = LOOKS[id];
        return new THREE.ShaderMaterial({
          vertexShader: planetVertex,
          fragmentShader: planetFragment,
          uniforms: {
            uType: { value: look.type },
            uTime: { value: 0 },
            uStorm: { value: 0 },
            uRimStrength: { value: look.rimStrength },
            uSunDir: { value: new THREE.Vector3(...look.light).normalize() },
            uSunColor: { value: new THREE.Color(look.sun).multiplyScalar(look.sunIntensity) },
            uRimColor: { value: new THREE.Color(look.rim) },
          },
        });
      }),
    [],
  );

  const shellMaterials = useMemo(
    () =>
      PLANET_ORDER.map((id) => {
        const look = LOOKS[id];
        return new THREE.ShaderMaterial({
          vertexShader: shellVertex,
          fragmentShader: shellFragment,
          uniforms: {
            uSunDir: { value: new THREE.Vector3(...look.light).normalize() },
            uRimColor: { value: new THREE.Color(look.rim) },
            uStrength: { value: look.rimStrength },
          },
          transparent: true,
          depthWrite: false,
          side: THREE.BackSide,
          blending: THREE.AdditiveBlending,
        });
      }),
    [],
  );

  const backdrop = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: backdropVertex,
        fragmentShader: backdropFragment,
        uniforms: {
          uBg: { value: new THREE.Color(LOOKS.arrakis.bg) },
          uGlow: { value: new THREE.Color(LOOKS.arrakis.glow) },
          uSunDir: { value: new THREE.Vector3(...LOOKS.arrakis.light).normalize() },
          uTime: { value: 0 },
        },
        side: THREE.BackSide,
        depthWrite: false,
      }),
    [],
  );

  const stars = useMemo(() => {
    const count = profile.detail === 0 ? 1800 : 5200;
    const rand = mulberry32(77);
    const positions = new Float32Array(count * 3);
    const attrs = new Float32Array(count * 4);
    for (let i = 0; i < count; i++) {
      const u = rand() * 2 - 1;
      const a = rand() * Math.PI * 2;
      const r = 4200 + rand() * 600;
      const s = Math.sqrt(1 - u * u);
      positions.set([Math.cos(a) * s * r, u * r, Math.sin(a) * s * r], i * 3);
      attrs.set([Math.pow(rand(), 3), rand(), rand(), rand()], i * 4);
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute("aStar", new THREE.BufferAttribute(attrs, 4));
    const material = new THREE.ShaderMaterial({
      vertexShader: starVertex,
      fragmentShader: starFragment,
      uniforms: { uTime: { value: 0 }, uPixelRatio: { value: 1 } },
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    return { geometry, material };
  }, [profile.detail]);

  useEffect(() => () => {
    stars.geometry.dispose();
    stars.material.dispose();
  }, [stars]);

  /* imperial map overlay: halo rings + arcs between the five worlds */
  const map = useMemo(() => {
    const ring = new THREE.BufferGeometry().setFromPoints(
      Array.from({ length: 97 }, (_, i) => new THREE.Vector3(Math.cos((i / 96) * Math.PI * 2), Math.sin((i / 96) * Math.PI * 2), 0)),
    );
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i < PLANET_ORDER.length - 1; i++) {
      const a = new THREE.Vector3(planetX(i), 0, 0);
      const b = new THREE.Vector3(planetX(i + 1), 0, 0);
      const mid = a.clone().add(b).multiplyScalar(0.5).add(new THREE.Vector3(0, 26 + i * 6, -10 * (i % 2 ? -1 : 1)));
      const curve = new THREE.QuadraticBezierCurve3(a, mid, b);
      const samples = curve.getPoints(40);
      for (let k = 0; k < samples.length - 1; k += 2) pts.push(samples[k]!, samples[k + 1]!);
    }
    const arcs = new THREE.BufferGeometry().setFromPoints(pts);
    const material = new THREE.LineBasicMaterial({ color: new THREE.Color("#c2a477"), transparent: true, opacity: 0.45, depthWrite: false });
    const ringMaterial = new THREE.LineBasicMaterial({ color: new THREE.Color("#c2a477"), transparent: true, opacity: 0.5, depthWrite: false });
    return { ring, arcs, material, ringMaterial };
  }, []);

  /* orbital hardware: Kaitain's ring of stations */
  const stationRing = useMemo(() => {
    const geometry = new THREE.TorusGeometry(1.7, 0.012, 6, 220);
    const box = new THREE.BoxGeometry(0.06, 0.03, 0.12);
    const material = new THREE.MeshBasicMaterial({ color: new THREE.Color("#e9c27a") });
    return { geometry, box, material };
  }, []);

  const moonMaterials = useMemo(() => {
    const light = new THREE.Vector3(...LOOKS.arrakis.light).normalize();
    return [createArrakisMoonMaterial(0, light), createArrakisMoonMaterial(1, light)];
  }, []);

  useEffect(
    () => () => {
      planetMaterials.forEach((m) => m.dispose());
      shellMaterials.forEach((m) => m.dispose());
      backdrop.dispose();
      map.ring.dispose();
      map.arcs.dispose();
      map.material.dispose();
      map.ringMaterial.dispose();
      stationRing.geometry.dispose();
      stationRing.box.dispose();
      stationRing.material.dispose();
      moonMaterials.forEach((material) => material.dispose());
    },
    [planetMaterials, shellMaterials, backdrop, map, stationRing, moonMaterials],
  );

  useFrame((state, dt) => {
    const exp = useExperience.getState();
    const scene = exp.activeScene;
    const inSpace = scene === "universe" || scene === "arrakis";
    if (!inSpace) return;
    const t = state.clock.elapsedTime;
    const universe = scene === "universe";
    const planetIndex = Math.max(0, PLANET_ORDER.indexOf(exp.planet));
    const look = LOOKS[exp.planet];
    const storming = exp.stormUntil > performance.now();

    stars.material.uniforms.uTime!.value = t;
    stars.material.uniforms.uPixelRatio!.value = state.gl.getPixelRatio();
    backdrop.uniforms.uTime!.value = t;

    /* backdrop regrade */
    if (!initialised.current) {
      bgNow.set(look.bg);
      glowNow.set(look.glow);
      initialised.current = true;
    }
    const lerpK = 1 - Math.exp(-2.2 * dt);
    bgNow.lerp(bgTarget.set(universe ? "#0a0806" : look.bg), lerpK);
    glowNow.lerp(glowTarget.set(universe ? "#4a3520" : look.glow), lerpK);
    (backdrop.uniforms.uBg!.value as THREE.Color).copy(bgNow);
    (backdrop.uniforms.uGlow!.value as THREE.Color).copy(glowNow);
    sunNow.lerp(tmp.set(...(universe ? LOOKS.arrakis.light : look.light)).normalize(), lerpK);
    (backdrop.uniforms.uSunDir!.value as THREE.Vector3).copy(sunNow);

    /* planets */
    PLANET_ORDER.forEach((id, i) => {
      const l = LOOKS[id];
      const group = planetGroups.current[i];
      if (!group) return;
      group.position.set(planetX(i), 0, 0);
      group.scale.setScalar(l.radius);
      planetMaterials[i]!.uniforms.uTime!.value = t;
      planetMaterials[i]!.uniforms.uStorm!.value = damp(planetMaterials[i]!.uniforms.uStorm!.value as number, id === "arrakis" && storming ? 1 : 0, 1.4, dt);
      if (id === "arrakis") {
        const free = euler.set(0, t * l.rotationSpeed + runtime.globeDrag.x, 0, "YXZ");
        qa.setFromEuler(free);
        qb.setFromEuler(euler.set(THREE.MathUtils.clamp(runtime.globeDrag.y, -0.9, 0.9), 0, l.tilt, "XYZ"));
        qa.premultiply(qb);
        if (exp.location && !universe) {
          const marker = ARRAKIS_MARKERS.find((m) => m.id === exp.location);
          if (marker) qa.setFromEuler(euler.set(marker.lat * DEG * 0.85, -marker.lon * DEG, 0, "XYZ"));
        }
        arrakisQuat.current.slerp(qa, 1 - Math.exp(-(exp.location ? 3.2 : 5) * dt));
        group.quaternion.copy(arrakisQuat.current);
      } else {
        group.rotation.set(0, t * l.rotationSpeed, l.tilt * 0.6);
      }
    });

    /* moons of Arrakis */
    moonRefs.current.forEach((moon, i) => {
      if (!moon) return;
      const a = t * (i === 0 ? 0.035 : 0.023) + (i === 0 ? 0.5 : 2.65);
      const orbit = i === 0 ? 28 : 37;
      moon.position.set(planetX(0) + Math.cos(a) * orbit, Math.sin(a + i) * 7 + i * 4, Math.sin(a) * orbit);
      moon.rotation.set(0, a * 0.5, i === 0 ? -0.14 : 0.28);
      moon.scale.setScalar(i === 0 ? 1.85 : 1.1);
    });
    if (kaitainRing.current) {
      kaitainRing.current.rotation.set(1.3, 0.2, t * 0.01);
    }

    /* map overlay */
    if (mapGroup.current) mapGroup.current.visible = universe;
    ringRefs.current.forEach((ring, i) => {
      if (!ring) return;
      ring.position.set(planetX(i), 0, 0);
      ring.scale.setScalar(LOOKS[PLANET_ORDER[i]!].radius * (1.55 + (i % 2) * 0.2));
      ring.quaternion.copy(camera.quaternion);
    });

    /* camera */
    const center = planetX(2);
    if (universe) {
      const p = runtime.progress.universe;
      const angle = -0.5 + t * 0.012 + p * 0.45;
      const radius = THREE.MathUtils.lerp(340, 150, easeInOut(range(p, 0.1, 1)));
      const height = THREE.MathUtils.lerp(140, 22, easeInOut(range(p, 0.05, 1)));
      wantPos.set(center + Math.sin(angle) * radius * (1 - range(p, 0.55, 1) * 0.9), height, Math.cos(angle) * radius);
      const toArrakis = easeInOut(range(p, 0.45, 1));
      wantLook.set(THREE.MathUtils.lerp(center, planetX(0), toArrakis), 0, 0);
      if (toArrakis > 0.5) wantPos.x = THREE.MathUtils.lerp(wantPos.x, planetX(0) + 8, range(p, 0.6, 1));
      camera.fov = size.width < size.height ? 62 : 40;
    } else {
      const x = planetX(planetIndex);
      const closeness = exp.location ? 0.82 : 1;
      const dist = (look.radius * 4.9 + (size.width < size.height ? 40 : 0)) * closeness;
      const sway = runtime.pointer.x * 3 + Math.sin(t * 0.07) * 1.5;
      wantPos.set(x + sway, 2.5 + runtime.pointer.y * 1.6, dist);
      wantLook.set(x, 0, 0);
      camera.fov = size.width < size.height ? 58 : 36;
    }
    const k = universe ? 1 - Math.exp(-6 * dt) : 1 - Math.exp(-2.4 * dt);
    camPos.lerp(wantPos, k);
    camLook.lerp(wantLook, k);
    camera.near = 0.5;
    camera.far = 12000;
    camera.position.copy(camPos);
    camera.lookAt(camLook);
    camera.updateProjectionMatrix();
    camera.updateMatrixWorld();

    /* DOM anchors */
    PLANET_ORDER.forEach((id, i) => {
      const r = LOOKS[id].radius;
      publishAnchor(runtime.anchors, `planet-${id}`, tmp.set(planetX(i), r * 1.45, 0), camera, size, universe && runtime.progress.universe < 0.08);
    });
    const arrakisGroup = planetGroups.current[0];
    const showMarkers = !universe && exp.planet === "arrakis";
    for (const marker of ARRAKIS_MARKERS) {
      if (!arrakisGroup) break;
      const lat = marker.lat * DEG;
      const lon = marker.lon * DEG;
      tmp.set(Math.cos(lat) * Math.sin(lon), Math.sin(lat), Math.cos(lat) * Math.cos(lon)).multiplyScalar(1.004);
      arrakisGroup.localToWorld(tmp);
      tmp2.copy(tmp).sub(arrakisGroup.position).normalize();
      toCamera.copy(camera.position).sub(tmp).normalize();
      const facing = tmp2.dot(toCamera) > 0.1;
      publishAnchor(runtime.anchors, `loc-${marker.id}`, tmp, camera, size, showMarkers && facing);
    }
  });

  return (
    <>
      <mesh material={backdrop} frustumCulled={false} renderOrder={-20}>
        <sphereGeometry args={[5400, 32, 16]} />
      </mesh>
      <points geometry={stars.geometry} material={stars.material} frustumCulled={false} renderOrder={-19} />

      {PLANET_ORDER.map((id, i) => (
        <group key={id} ref={(g) => void (planetGroups.current[i] = g)}>
          <mesh geometry={sphere} material={planetMaterials[i]} />
          <mesh geometry={sphere} material={shellMaterials[i]} scale={SHELL} renderOrder={2} />
          {id === "kaitain" ? (
            <group ref={kaitainRing}>
              <mesh geometry={stationRing.geometry} material={stationRing.material} />
              {Array.from({ length: 14 }, (_, k) => {
                const a = (k / 14) * Math.PI * 2;
                return <mesh key={k} geometry={stationRing.box} material={stationRing.material} position={[Math.cos(a) * 1.7, Math.sin(a) * 1.7, 0]} rotation={[0, 0, a]} />;
              })}
            </group>
          ) : null}
        </group>
      ))}

      {[0, 1].map((i) => (
        <mesh key={i} ref={(m) => void (moonRefs.current[i] = m)} geometry={sphere} material={moonMaterials[i]} />
      ))}

      <group ref={mapGroup} visible={false}>
        <lineSegments geometry={map.arcs} material={map.material} frustumCulled={false} />
        {PLANET_ORDER.map((id, i) => (
          <lineLoop key={id} ref={(l) => void (ringRefs.current[i] = l)} geometry={map.ring} material={map.ringMaterial} frustumCulled={false} />
        ))}
      </group>
    </>
  );
}

export { PLANET_SPACING };
