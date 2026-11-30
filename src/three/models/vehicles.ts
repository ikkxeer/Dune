import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

/**
 * Procedural vehicles inspired by the films' designs (original interpretations,
 * not replicas). Units ≈ metres. Forward is −Z, up is +Y.
 */

type Part = THREE.BufferGeometry;

function place(geometry: Part, position: [number, number, number], rotation: [number, number, number] = [0, 0, 0], scale: [number, number, number] = [1, 1, 1]) {
  const m = new THREE.Matrix4().compose(
    new THREE.Vector3(...position),
    new THREE.Quaternion().setFromEuler(new THREE.Euler(...rotation)),
    new THREE.Vector3(...scale),
  );
  const g = geometry.index ? geometry.toNonIndexed() : geometry;
  g.applyMatrix4(m);
  return g;
}

function merge(parts: Part[]) {
  const geometry = mergeGeometries(parts.map((p) => (p.index ? p.toNonIndexed() : p)));
  parts.forEach((p) => p.dispose());
  geometry.computeVertexNormals();
  geometry.computeBoundingSphere();
  return geometry;
}

/** Tube between two points. */
function strut(a: THREE.Vector3, b: THREE.Vector3, radius: number, sides = 8) {
  const dir = new THREE.Vector3().subVectors(b, a);
  const len = dir.length();
  const g = new THREE.CylinderGeometry(radius, radius, len, sides, 1);
  g.translate(0, len / 2, 0);
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
  g.applyQuaternion(q);
  g.translate(a.x, a.y, a.z);
  return g.toNonIndexed();
}

/* ───────────────────────────────── Ornithopter ───────────────────────────────── */

export interface OrnithopterGeometry {
  hull: THREE.BufferGeometry;
  glass: THREE.BufferGeometry;
  wing: THREE.BufferGeometry;
  /** Wing pivots: [x, y, z, side(−1|1)] — front pair then rear pair. */
  pivots: [number, number, number, number][];
  /** Hotspot anchor positions (local space). */
  hotspots: Record<"cockpit" | "wings" | "engines" | "landing-gear" | "fuselage", THREE.Vector3>;
}

export function buildOrnithopter(detail = 1): OrnithopterGeometry {
  const seg = detail === 0 ? 14 : 28;
  const parts: Part[] = [];

  // Fuselage: lathe profile along Z, flattened.
  const profile = [
    [0.0, 0],
    [0.55, 0.15],
    [1.05, 0.7],
    [1.32, 1.8],
    [1.38, 3.2],
    [1.25, 5.0],
    [1.0, 6.8],
    [0.72, 8.8],
    [0.5, 10.8],
    [0.34, 12.4],
    [0.0, 12.9],
  ].map(([r, y]) => new THREE.Vector2(r!, y!));
  const body = new THREE.LatheGeometry(profile, seg);
  body.rotateX(Math.PI / 2);
  body.translate(0, 0, -3.2);
  body.scale(1.18, 0.92, 1);
  parts.push(body);

  // Panel ribs.
  for (const z of [-0.6, 1.4, 3.6, 5.8, 7.6]) {
    const t = (z + 3.2) / 12.9;
    const r = 1.38 * Math.sin(Math.PI * Math.min(1, t * 1.15)) + 0.05;
    const rib = new THREE.TorusGeometry(Math.max(0.35, r), 0.045, 6, seg);
    parts.push(place(rib, [0, 0, z], [0, 0, 0], [1.18, 0.92, 1]));
  }

  // Dorsal wing shoulder.
  const shoulder = new THREE.BoxGeometry(3.6, 0.55, 3.8, 2, 1, 2);
  parts.push(place(shoulder, [0, 1.25, 1.2]));
  const spineRidge = new THREE.BoxGeometry(0.45, 0.4, 7.5);
  parts.push(place(spineRidge, [0, 1.15, 4.2], [0.05, 0, 0]));

  // Engine pods.
  for (const side of [-1, 1]) {
    const pod = new THREE.CylinderGeometry(0.42, 0.55, 3.6, seg / 2, 1);
    parts.push(place(pod, [side * 1.55, -0.15, 6.4], [Math.PI / 2, 0, 0]));
    const nozzle = new THREE.CylinderGeometry(0.6, 0.45, 0.6, seg / 2, 1, true);
    parts.push(place(nozzle, [side * 1.55, -0.15, 8.4], [Math.PI / 2, 0, 0]));
    const pylon = new THREE.BoxGeometry(0.9, 0.18, 2.4);
    parts.push(place(pylon, [side * 1.0, -0.1, 6.2]));
  }

  // Insect-like landing legs.
  const knee = new THREE.Vector3();
  for (const [x, z] of [
    [-1, -0.8],
    [1, -0.8],
    [-1, 5.2],
    [1, 5.2],
  ] as const) {
    const hip = new THREE.Vector3(x * 0.95, -0.7, z);
    knee.set(x * 2.3, -1.2, z + 0.5);
    const foot = new THREE.Vector3(x * 2.0, -2.6, z + 0.8);
    parts.push(strut(hip, knee, 0.11));
    parts.push(strut(knee, foot, 0.08));
    const pad = new THREE.CylinderGeometry(0.32, 0.38, 0.08, 10);
    parts.push(place(pad, [foot.x, foot.y, foot.z]));
  }

  // Tail fins.
  const fin = new THREE.BoxGeometry(0.08, 1.1, 1.8);
  parts.push(place(fin, [0, 0.75, 8.9], [0.4, 0, 0]));

  const hull = merge(parts);

  // Cockpit glazing: upper-front sphere segment.
  const glass = new THREE.SphereGeometry(1.0, seg, seg / 2, Math.PI * 0.12, Math.PI * 0.76, Math.PI * 0.12, Math.PI * 0.42);
  glass.rotateX(-Math.PI / 2);
  glass.scale(1.22, 1.0, 1.7);
  glass.translate(0, 0.12, -1.6);

  // Dragonfly wing: tapered membrane with a leading-edge spar.
  const shape = new THREE.Shape();
  shape.moveTo(0, -0.35);
  shape.bezierCurveTo(2.5, -0.55, 6.5, -0.75, 9.4, -0.25);
  shape.bezierCurveTo(9.8, -0.05, 9.7, 0.3, 9.2, 0.45);
  shape.bezierCurveTo(6.0, 0.95, 2.5, 0.85, 0, 0.35);
  shape.lineTo(0, -0.35);
  const membrane = new THREE.ExtrudeGeometry(shape, { depth: 0.04, bevelEnabled: false, curveSegments: detail === 0 ? 6 : 14 });
  membrane.rotateX(-Math.PI / 2);
  const spar = new THREE.CylinderGeometry(0.07, 0.04, 9.2, 6);
  const sparG = place(spar, [4.6, 0.04, -0.3], [0, 0, Math.PI / 2]);
  const veins: Part[] = [membrane.toNonIndexed(), sparG];
  for (let i = 1; i < 6; i++) {
    const x = i * 1.55;
    veins.push(place(new THREE.BoxGeometry(0.035, 0.05, 1.1 - i * 0.08), [x, 0.05, 0.05]));
  }
  const wing = merge(veins);

  return {
    hull,
    glass,
    wing,
    pivots: [
      [-1.6, 1.5, 0.2, -1],
      [1.6, 1.5, 0.2, 1],
      [-1.6, 1.42, 2.2, -1],
      [1.6, 1.42, 2.2, 1],
    ],
    hotspots: {
      cockpit: new THREE.Vector3(0, 0.9, -2.2),
      wings: new THREE.Vector3(6.2, 1.6, 0.6),
      engines: new THREE.Vector3(1.6, -0.1, 7.8),
      "landing-gear": new THREE.Vector3(-2.1, -2.4, 0.0),
      fuselage: new THREE.Vector3(0, 1.3, 4.6),
    },
  };
}

/* ───────────────────────────────── Spice harvester ───────────────────────────────── */

export interface HarvesterGeometry {
  hull: THREE.BufferGeometry;
  hotspots: Record<"intake" | "tracks" | "processing" | "spotter", THREE.Vector3>;
}

export function buildHarvester(): HarvesterGeometry {
  const parts: Part[] = [];
  // Angular hull: hexagonal side profile extruded across the width.
  const side = new THREE.Shape();
  side.moveTo(-26, 0);
  side.lineTo(24, 0);
  side.lineTo(28, 7);
  side.lineTo(20, 15);
  side.lineTo(-16, 17);
  side.lineTo(-27, 9);
  side.lineTo(-26, 0);
  const hull = new THREE.ExtrudeGeometry(side, { depth: 20, bevelEnabled: true, bevelSize: 0.6, bevelThickness: 0.6, bevelSegments: 1 });
  hull.translate(0, 0, -10);
  hull.rotateY(Math.PI / 2);
  parts.push(place(hull, [0, 4.5, 0]));

  // Tracks with treads.
  for (const x of [-9.5, -4, 4, 9.5]) {
    parts.push(place(new THREE.BoxGeometry(4.2, 4.6, 52), [x, 2.3, 0]));
    for (let i = 0; i < 26; i++) parts.push(place(new THREE.BoxGeometry(4.5, 0.5, 0.7), [x, 4.65, -25 + i * 2]));
  }

  // Front intake scoop.
  const scoop = new THREE.CylinderGeometry(7, 9.5, 6, 6, 1, true);
  parts.push(place(scoop, [0, 6, -30.5], [Math.PI / 2, 0, 0], [1.3, 1, 0.7]));

  // Processing tower, stacks and spotter mast.
  parts.push(place(new THREE.BoxGeometry(12, 9, 16), [0, 24, 4], [0, 0, 0]));
  parts.push(place(new THREE.BoxGeometry(8, 5, 9), [0, 31, 2]));
  for (const [x, z] of [
    [-4, 10],
    [4, 10],
    [0, 14],
  ] as const) {
    parts.push(place(new THREE.CylinderGeometry(0.9, 1.2, 10, 10), [x, 30, z]));
  }
  parts.push(strut(new THREE.Vector3(5, 33, -2), new THREE.Vector3(7, 46, -4), 0.25));
  parts.push(place(new THREE.BoxGeometry(2.4, 1.2, 2.4), [7, 46.5, -4]));

  // Side panelling.
  for (let i = 0; i < 9; i++) {
    for (const s of [-1, 1]) parts.push(place(new THREE.BoxGeometry(0.3, 5, 4.2), [s * 10.6, 13, -18 + i * 4.6], [0, 0, s * -0.12]));
  }
  // Carryall lift points.
  for (const [x, z] of [
    [-8, -14],
    [8, -14],
    [-8, 16],
    [8, 16],
  ] as const) {
    parts.push(place(new THREE.BoxGeometry(2, 2, 2), [x, 21.5, z]));
  }

  return {
    hull: merge(parts),
    hotspots: {
      intake: new THREE.Vector3(0, 6, -32),
      tracks: new THREE.Vector3(-11.5, 3, 10),
      processing: new THREE.Vector3(0, 30, 6),
      spotter: new THREE.Vector3(7, 47, -4),
    },
  };
}

/* ───────────────────────────────── Carryall ───────────────────────────────── */

export interface CarryallGeometry {
  hull: THREE.BufferGeometry;
  hotspots: Record<"lift-engines" | "clamps", THREE.Vector3>;
}

export function buildCarryall(): CarryallGeometry {
  const parts: Part[] = [];
  parts.push(place(new THREE.BoxGeometry(10, 4, 64, 2, 1, 6), [0, 0, 0]));
  parts.push(place(new THREE.BoxGeometry(26, 2.2, 10), [0, 0.6, -18]));
  parts.push(place(new THREE.BoxGeometry(26, 2.2, 10), [0, 0.6, 18]));
  const cockpit = new THREE.SphereGeometry(4, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2);
  parts.push(place(cockpit, [0, 1.5, -32], [-Math.PI / 2, 0, 0], [1, 0.8, 1.3]));
  for (const [x, z] of [
    [-13, -18],
    [13, -18],
    [-13, 18],
    [13, 18],
  ] as const) {
    parts.push(place(new THREE.CylinderGeometry(3.4, 3.4, 4.5, 16, 1, true), [x, 0.6, z]));
    parts.push(place(new THREE.TorusGeometry(3.4, 0.35, 6, 16), [x, 2.8, z], [Math.PI / 2, 0, 0]));
    // Clamp arms.
    parts.push(strut(new THREE.Vector3(x * 0.6, -1, z * 0.85), new THREE.Vector3(x * 0.62, -15, z * 0.85), 0.55));
    parts.push(place(new THREE.BoxGeometry(2.6, 1, 2.6), [x * 0.62, -15.4, z * 0.85]));
  }
  return {
    hull: merge(parts),
    hotspots: {
      "lift-engines": new THREE.Vector3(13, 3, -18),
      clamps: new THREE.Vector3(-8, -15, 15),
    },
  };
}
