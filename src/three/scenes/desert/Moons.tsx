"use client";

import { useEffect, useMemo, useRef } from "react";
import { Mesh, Vector3 } from "three";
import { useFrame, useThree } from "@react-three/fiber";
import type { Atmosphere } from "./atmosphere";
import { createArrakisMoonMaterial } from "../shared/arrakisMoons";
import { runtime } from "@/stores/runtime";
import { useExperience } from "@/stores/experience";
import { publishAnchor } from "@/three/utils";

// Positions in the sky are world-relative so the moons drift with the shot.
const SKY_DISTANCE = 5800;
const SUNLIGHT = new Vector3(0.94, 0.16, 0.29).normalize();
const MOON_SIZES = [235, 132] as const;

export function Moons({ atmo }: { atmo: Atmosphere }) {
  const camera = useThree((s) => s.camera);
  const size = useThree((s) => s.size);
  const meshes = useRef<(Mesh | null)[]>([]);
  const directions = useMemo(() => [new Vector3(), new Vector3()], []);
  const fade = useMemo(() => ({ value: 0 }), []);
  const materials = useMemo(
    () => [createArrakisMoonMaterial(0, SUNLIGHT, fade), createArrakisMoonMaterial(1, SUNLIGHT, fade)],
    [fade],
  );

  useEffect(() => () => materials.forEach((material) => material.dispose()), [materials]);

  useFrame(() => {
    const finale = useExperience.getState().activeScene === "finale";
    const night = atmo.uNight.value;
    const portrait = size.width < size.height;
    fade.value = night * night;
    directions[0]!.set(portrait ? -0.32 : -0.57, 0.34, -1).normalize();
    directions[1]!.set(portrait ? 0.11 : 0.26, 0.28, -1).normalize();

    for (const [i, moon] of meshes.current.entries()) {
      if (!moon) continue;
      moon.visible = finale && night > 0.03;
      if (moon.visible) moon.position.copy(camera.position).addScaledVector(directions[i]!, SKY_DISTANCE);
      if (i === 1) publishAnchor(runtime.anchors, "moon-2", moon.position, camera, size, moon.visible && night > 0.6);
    }
  }, -0.05);

  return MOON_SIZES.map((scale, i) => (
    <mesh key={i} ref={(mesh) => { meshes.current[i] = mesh; }} material={materials[i]} scale={scale} visible={false} frustumCulled={false}>
      <sphereGeometry args={[1, 48, 32]} />
    </mesh>
  ));
}
