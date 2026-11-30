import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

/**
 * Procedural props for the technical archive: stillsuit mannequin, crysknife,
 * thumper and a Guild navigation diorama. All are original conceptual
 * interpretations. Units ≈ metres, forward −Z, up +Y.
 */

type Part = THREE.BufferGeometry;

function place(g: Part, position: [number, number, number], rotation: [number, number, number] = [0, 0, 0], scale: [number, number, number] = [1, 1, 1]) {
  const m = new THREE.Matrix4().compose(
    new THREE.Vector3(...position),
    new THREE.Quaternion().setFromEuler(new THREE.Euler(...rotation)),
    new THREE.Vector3(...scale),
  );
  const out = g.index ? g.toNonIndexed() : g;
  out.applyMatrix4(m);
  return out;
}

function merge(parts: Part[], smooth = false) {
  const geometry = mergeGeometries(parts.map((p) => (p.index ? p.toNonIndexed() : p)));
  parts.forEach((p) => p.dispose());
  if (!smooth) geometry.computeVertexNormals();
  geometry.computeBoundingSphere();
  return geometry;
}

function limb(a: THREE.Vector3, b: THREE.Vector3, r0: number, r1: number, sides = 10) {
  const dir = new THREE.Vector3().subVectors(b, a);
  const len = dir.length();
  const g = new THREE.CylinderGeometry(r1, r0, len, sides, 1);
  g.translate(0, len / 2, 0);
  g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize()));
  g.translate(a.x, a.y, a.z);
  return g.index ? g.toNonIndexed() : g;
}

/* ───────────────────────────────── Mannequin ───────────────────────────────── */

export function buildMannequin(): THREE.BufferGeometry {
  const parts: Part[] = [];
  const v = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
  // Torso: lathe, flattened front-to-back.
  const torso = new THREE.LatheGeometry(
    [
      [0.001, 0.92],
      [0.17, 0.94],
      [0.185, 1.08],
      [0.165, 1.22],
      [0.2, 1.38],
      [0.22, 1.45],
      [0.12, 1.52],
      [0.001, 1.53],
    ].map(([r, y]) => new THREE.Vector2(r!, y!)),
    18,
  );
  parts.push(place(torso, [0, 0, 0], [0, 0, 0], [1, 1, 0.68]));
  parts.push(place(new THREE.CylinderGeometry(0.055, 0.065, 0.12, 10), [0, 1.57, 0]));
  parts.push(place(new THREE.SphereGeometry(0.105, 16, 12), [0, 1.69, 0.0], [0, 0, 0], [0.92, 1.1, 1]));
  for (const s of [-1, 1]) {
    parts.push(limb(v(s * 0.22, 1.43, 0), v(s * 0.3, 1.15, -0.04), 0.05, 0.04));
    parts.push(limb(v(s * 0.3, 1.15, -0.04), v(s * 0.28, 0.92, -0.16), 0.04, 0.032));
    parts.push(place(new THREE.SphereGeometry(0.035, 8, 6), [s * 0.28, 0.88, -0.17]));
    parts.push(limb(v(s * 0.09, 0.95, 0), v(s * 0.1, 0.52, -0.02), 0.085, 0.06));
    parts.push(limb(v(s * 0.1, 0.52, -0.02), v(s * 0.1, 0.08, 0.0), 0.058, 0.04));
    parts.push(place(new THREE.BoxGeometry(0.09, 0.07, 0.24), [s * 0.1, 0.035, -0.05]));
    parts.push(place(new THREE.SphereGeometry(0.06, 8, 6), [s * 0.22, 1.44, 0]));
  }
  return merge(parts);
}

export interface StillsuitParts {
  tubes: THREE.BufferGeometry;
  fittings: THREE.BufferGeometry;
  paths: THREE.CatmullRomCurve3[];
  hotspots: Record<"skin-layer" | "exchange-layer" | "catchpockets" | "nose-plugs" | "mouth-filter" | "pumping", THREE.Vector3>;
}

/** Water-recovery circuit drawn over the mannequin. */
export function buildStillsuit(): StillsuitParts {
  const v = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
  const paths = [
    new THREE.CatmullRomCurve3([v(-0.09, 1.55, -0.07), v(-0.14, 1.42, -0.13), v(-0.1, 1.15, -0.13), v(-0.09, 0.98, -0.12), v(-0.11, 0.72, -0.06), v(-0.12, 0.34, -0.04)]),
    new THREE.CatmullRomCurve3([v(0.09, 1.55, -0.07), v(0.14, 1.42, -0.13), v(0.1, 1.15, -0.13), v(0.09, 0.98, -0.12), v(0.11, 0.72, -0.06), v(0.12, 0.34, -0.04)]),
    new THREE.CatmullRomCurve3([v(-0.2, 1.38, 0.0), v(-0.19, 1.15, 0.1), v(-0.1, 0.98, 0.13), v(0.1, 0.98, 0.13), v(0.19, 1.15, 0.1), v(0.2, 1.38, 0.0)]),
    new THREE.CatmullRomCurve3([v(0, 1.45, 0.12), v(0, 1.2, 0.15), v(0, 0.95, 0.14), v(0.0, 0.62, 0.08), v(-0.06, 0.3, 0.06)]),
  ];
  const tubes = merge(paths.map((c) => new THREE.TubeGeometry(c, 60, 0.0105, 6, false)));
  const fit: Part[] = [];
  for (const s of [-1, 1]) {
    fit.push(place(new THREE.CylinderGeometry(0.045, 0.05, 0.16, 12), [s * 0.12, 0.62, -0.1]));
    fit.push(place(new THREE.CylinderGeometry(0.035, 0.04, 0.11, 10), [s * 0.12, 0.3, -0.07]));
    fit.push(place(new THREE.CylinderGeometry(0.012, 0.012, 0.09, 6), [s * 0.025, 1.62, -0.1], [Math.PI / 2 - 0.2, 0, 0]));
  }
  fit.push(place(new THREE.BoxGeometry(0.12, 0.08, 0.04), [0, 1.57, -0.1]));
  fit.push(place(new THREE.CylinderGeometry(0.04, 0.05, 0.05, 10), [0, 0.12, 0.12], [Math.PI / 2, 0, 0]));
  fit.push(place(new THREE.BoxGeometry(0.26, 0.05, 0.06), [0, 0.98, -0.15]));
  return {
    tubes,
    fittings: merge(fit),
    paths,
    hotspots: {
      "skin-layer": v(0.2, 1.3, -0.1),
      "exchange-layer": v(-0.2, 1.1, 0.05),
      catchpockets: v(0.14, 0.62, -0.12),
      "nose-plugs": v(0.04, 1.64, -0.12),
      "mouth-filter": v(0.0, 1.58, -0.12),
      pumping: v(0, 0.14, 0.14),
    },
  };
}

/* ───────────────────────────────── Crysknife ───────────────────────────────── */

export interface CrysknifeGeometry {
  blade: THREE.BufferGeometry;
  hilt: THREE.BufferGeometry;
  hotspots: Record<"blade" | "fixed-unfixed" | "rite", THREE.Vector3>;
}

export function buildCrysknife(): CrysknifeGeometry {
  const shape = new THREE.Shape();
  shape.moveTo(-0.034, 0);
  shape.bezierCurveTo(-0.045, 0.3, 0.0, 0.62, 0.115, 0.98);
  shape.bezierCurveTo(0.075, 0.7, 0.05, 0.3, 0.034, 0);
  shape.lineTo(-0.034, 0);
  const blade = new THREE.ExtrudeGeometry(shape, { depth: 0.018, bevelEnabled: true, bevelSize: 0.007, bevelThickness: 0.008, bevelSegments: 2, curveSegments: 22 });
  blade.translate(0, 0, -0.009);
  blade.computeVertexNormals();
  const parts: Part[] = [];
  parts.push(place(new THREE.CylinderGeometry(0.03, 0.026, 0.36, 12), [0, -0.18, 0]));
  for (let i = 0; i < 6; i++) parts.push(place(new THREE.TorusGeometry(0.03, 0.004, 5, 14), [0, -0.05 - i * 0.055, 0], [Math.PI / 2, 0, 0]));
  parts.push(place(new THREE.BoxGeometry(0.12, 0.022, 0.05), [0, 0.008, 0]));
  parts.push(place(new THREE.SphereGeometry(0.036, 12, 8), [0, -0.37, 0], [0, 0, 0], [1, 1.3, 1]));
  return {
    blade,
    hilt: merge(parts),
    hotspots: { blade: new THREE.Vector3(0.1, 0.9, 0), "fixed-unfixed": new THREE.Vector3(0.0, 0.0, 0.05), rite: new THREE.Vector3(0, -0.2, 0.05) },
  };
}

/* ───────────────────────────────── Thumper ───────────────────────────────── */

export interface ThumperGeometry {
  body: THREE.BufferGeometry;
  hammer: THREE.BufferGeometry;
  coil: THREE.BufferGeometry;
  hotspots: Record<"mechanism" | "call", THREE.Vector3>;
}

export function buildThumper(): ThumperGeometry {
  const parts: Part[] = [];
  parts.push(place(new THREE.ConeGeometry(0.05, 0.45, 8), [0, -0.1, 0], [Math.PI, 0, 0]));
  parts.push(place(new THREE.CylinderGeometry(0.06, 0.06, 0.6, 12), [0, 0.42, 0]));
  parts.push(place(new THREE.CylinderGeometry(0.1, 0.1, 0.05, 12), [0, 0.15, 0]));
  parts.push(place(new THREE.BoxGeometry(0.16, 0.12, 0.12), [0, 0.78, 0]));
  parts.push(place(new THREE.CylinderGeometry(0.012, 0.012, 0.3, 6), [0.075, 0.9, 0], [0, 0, -0.5]));
  const body = merge(parts);
  const points = Array.from({ length: 180 }, (_, i) => {
    const t = i / 179;
    return new THREE.Vector3(Math.cos(t * Math.PI * 14) * 0.095, 0.2 + t * 0.52, Math.sin(t * Math.PI * 14) * 0.095);
  });
  const coil = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points), 360, 0.008, 6, false);
  const hammer = merge([place(new THREE.CylinderGeometry(0.014, 0.014, 0.28, 8), [0.14, 0.88, 0], [0, 0, Math.PI / 2]), place(new THREE.SphereGeometry(0.05, 12, 8), [0.29, 0.88, 0])]);
  return { body, hammer, coil, hotspots: { mechanism: new THREE.Vector3(0.1, 0.5, 0), call: new THREE.Vector3(0.3, 0.9, 0) } };
}

/* ───────────────────────────────── Navigation diorama ───────────────────────────────── */

export interface NavigationGeometry {
  hull: THREE.BufferGeometry;
  tank: THREE.BufferGeometry;
  hotspots: Record<"spice-trance" | "fold-space" | "navigator", THREE.Vector3>;
}

export function buildNavigation(): NavigationGeometry {
  const parts: Part[] = [];
  parts.push(place(new THREE.CylinderGeometry(7, 8.5, 64, 10, 1), [0, 0, 6], [Math.PI / 2, 0, 0]));
  for (let i = 0; i < 9; i++) parts.push(place(new THREE.TorusGeometry(8.6 - Math.abs(i - 4) * 0.12, 0.35, 5, 10), [0, 0, -22 + i * 7.2], [0, 0, 0]));
  for (let a = 0; a < 10; a++) {
    const r = 8.9;
    const ang = (a / 10) * Math.PI * 2;
    parts.push(place(new THREE.BoxGeometry(0.5, 0.5, 64), [Math.cos(ang) * r, Math.sin(ang) * r, 6]));
  }
  parts.push(place(new THREE.ConeGeometry(6, 8, 10), [0, 0, -30], [-Math.PI / 2, 0, 0]));
  const tank = new THREE.CylinderGeometry(1.1, 1.1, 3.2, 20, 1, true);
  tank.translate(14, -1, -4);
  return {
    hull: merge(parts),
    tank,
    hotspots: { "spice-trance": new THREE.Vector3(14, 0.8, -4), "fold-space": new THREE.Vector3(0, 0, -34), navigator: new THREE.Vector3(14, -2.4, -4) },
  };
}
