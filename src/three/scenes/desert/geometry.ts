import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { createNoise2D, fbm, mulberry32 } from "@/lib/noise";

const n2 = createNoise2D(8128);

/**
 * Distant mountain range built as an arc of rows (base → ridge). Ridges use
 * ridged fractal noise for sharp, eroded silhouettes, like the rock walls that
 * frame the erg.
 */
export function buildMountainArc(options: {
  radius: number;
  from: number;
  to: number;
  height: number;
  segments: number;
  seed: number;
  center?: THREE.Vector2;
}) {
  const { radius, from, to, height, segments, seed, center = new THREE.Vector2() } = options;
  const rows = 7;
  const positions: number[] = [];
  const indices: number[] = [];
  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    const theta = from + (to - from) * t;
    let ridge = 0;
    let amp = 1;
    let freq = 1;
    for (let o = 0; o < 5; o++) {
      const v = 1 - Math.abs(n2(theta * 3.2 * freq + seed, seed * 0.37 + o * 11.1));
      ridge += v * v * amp;
      amp *= 0.5;
      freq *= 2.1;
    }
    const envelope = Math.sin(Math.PI * t) ** 0.6;
    const peak = height * (0.25 + 0.75 * ridge) * (0.35 + 0.65 * envelope);
    for (let r = 0; r <= rows; r++) {
      const k = r / rows;
      const h = -60 + (peak + 60) * Math.pow(k, 0.85);
      const inset = (1 - k) * radius * 0.06 + 14 * n2(theta * 40 + r, seed);
      const rad = radius + inset;
      positions.push(center.x + Math.sin(theta) * rad, h + (r === rows ? 0 : 6 * n2(theta * 60, r + seed)), center.y - Math.cos(theta) * rad);
    }
  }
  const stride = rows + 1;
  for (let i = 0; i < segments; i++) {
    for (let r = 0; r < rows; r++) {
      const a = i * stride + r;
      const b = a + stride;
      indices.push(a, b, a + 1, a + 1, b, b + 1);
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

/**
 * Eroded sandstone monolith (Wadi Rum-like): a superquadric with vertical fluting,
 * horizontal undercut and a rounded, melted crown.
 */
export function buildMonolith(seed: number, detail = 24) {
  const geometry = new THREE.SphereGeometry(1, detail * 2, detail);
  const pos = geometry.attributes.position as THREE.BufferAttribute;
  const v = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    const sx = Math.sign(v.x) * Math.pow(Math.abs(v.x), 0.55);
    const sz = Math.sign(v.z) * Math.pow(Math.abs(v.z), 0.55);
    let y = Math.sign(v.y) * Math.pow(Math.abs(v.y), 0.7);
    const angle = Math.atan2(v.z, v.x);
    const flute = 0.09 * n2(angle * 6 + seed, y * 1.2) + 0.05 * n2(angle * 17 - seed, y * 3.1);
    const undercut = 0.12 * Math.exp(-Math.pow((y + 0.55) * 3, 2));
    const crown = y > 0.55 ? (y - 0.55) * 0.5 : 0;
    const r = 1 + flute - undercut - crown;
    y += 0.06 * fbm(n2, angle * 2 + seed, v.y * 2, 3);
    pos.setXYZ(i, sx * r, y, sz * r);
  }
  geometry.computeVertexNormals();
  return geometry;
}

/** Small cloaked human silhouette, used to reveal the scale of the desert. */
export function buildFigure() {
  const robe = new THREE.LatheGeometry(
    [
      new THREE.Vector2(0.0, 0),
      new THREE.Vector2(0.34, 0.02),
      new THREE.Vector2(0.3, 0.55),
      new THREE.Vector2(0.24, 1.1),
      new THREE.Vector2(0.27, 1.38),
      new THREE.Vector2(0.16, 1.5),
      new THREE.Vector2(0.0, 1.52),
    ],
    10,
  );
  const head = new THREE.SphereGeometry(0.13, 10, 8);
  head.translate(0, 1.62, 0.02);
  const hood = new THREE.ConeGeometry(0.17, 0.32, 10, 1, true);
  hood.translate(0, 1.66, -0.02);
  const geometry = mergeGeometries([robe.toNonIndexed(), head.toNonIndexed(), hood.toNonIndexed()]);
  geometry.computeVertexNormals();
  return geometry;
}

/** Random but deterministic placement helper. */
export function scatter(seed: number, count: number, radius: [number, number], center: THREE.Vector2, sector?: [number, number]) {
  const rnd = mulberry32(seed);
  const out: THREE.Vector2[] = [];
  for (let i = 0; i < count; i++) {
    const a = sector ? sector[0] + (sector[1] - sector[0]) * rnd() : rnd() * Math.PI * 2;
    const r = radius[0] + (radius[1] - radius[0]) * rnd();
    out.push(new THREE.Vector2(center.x + Math.sin(a) * r, center.y - Math.cos(a) * r));
  }
  return out;
}
