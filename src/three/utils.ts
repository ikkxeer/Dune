import * as THREE from "three";

/** Frame-rate independent exponential smoothing. */
export function damp(current: number, target: number, lambda: number, dt: number) {
  return THREE.MathUtils.lerp(current, target, 1 - Math.exp(-lambda * dt));
}

export function dampVec3(current: THREE.Vector3, target: THREE.Vector3, lambda: number, dt: number) {
  const t = 1 - Math.exp(-lambda * dt);
  current.x += (target.x - current.x) * t;
  current.y += (target.y - current.y) * t;
  current.z += (target.z - current.z) * t;
  return current;
}

export const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);

/** Remaps v from [a,b] to [0,1], clamped. */
export const range = (v: number, a: number, b: number) => clamp01((v - a) / (b - a));

export const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
export const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);
export const easeIn = (t: number) => t * t * t;

const projected = new THREE.Vector3();

/**
 * Projects a world-space point into CSS pixels and publishes it so that DOM
 * overlays (markers, hotspots, hidden buttons) can follow 3D objects.
 */
export function publishAnchor(
  map: Map<string, { x: number; y: number; visible: boolean }>,
  id: string,
  world: THREE.Vector3,
  camera: THREE.Camera,
  size: { width: number; height: number },
  visible = true,
) {
  projected.copy(world).project(camera);
  const onScreen = Math.abs(projected.z) <= 1 && Math.abs(projected.x) <= 1 && Math.abs(projected.y) <= 1;
  const entry = map.get(id) ?? { x: 0, y: 0, visible: false };
  entry.x = (projected.x * 0.5 + 0.5) * size.width;
  entry.y = (-projected.y * 0.5 + 0.5) * size.height;
  entry.visible = visible && onScreen;
  map.set(id, entry);
}

export function disposeObject(object: THREE.Object3D) {
  object.traverse((child) => {
    const mesh = child as THREE.Mesh;
    mesh.geometry?.dispose();
    const material = mesh.material;
    if (Array.isArray(material)) material.forEach((m) => m.dispose());
    else material?.dispose();
  });
}
