import * as THREE from "three";
import { createNoise2D, fbm, fract, smoothstep } from "@/lib/noise";

/**
 * Procedural erg (dune sea).
 *
 * Dunes are built from an asymmetric periodic profile (long windward slope, steep
 * slip face with a sharp brink) whose phase is domain-warped by noise, so crests
 * curve, split and merge like real transverse/barchanoid dune fields. A second,
 * oblique dune set and broad undulations break the regularity.
 */

const noise = createNoise2D(1965);
const noiseB = createNoise2D(10191);

/** Prevailing wind (unit vector on XZ). Slip faces form downwind. */
export const WIND = new THREE.Vector2(0.42, 0.91).normalize();
const WIND_PERP = new THREE.Vector2(-WIND.y, WIND.x);
const WIND2 = new THREE.Vector2(0.94, 0.34).normalize();
const WIND2_PERP = new THREE.Vector2(-WIND2.y, WIND2.x);

function duneProfile(t: number): number {
  const crest = 0.74;
  if (t < crest) {
    const s = t / crest;
    return s * s * (3 - 2 * s);
  }
  const s = (t - crest) / (1 - crest);
  return Math.pow(1 - s, 1.75);
}

export function duneHeight(x: number, z: number): number {
  // Domain warp: crests meander.
  const wx = x + 70 * noise(x * 0.0021, z * 0.0021);
  const wz = z + 70 * noise(x * 0.0021 + 31.7, z * 0.0021 - 12.3);

  // Main transverse dunes.
  const u = wx * WIND.x + wz * WIND.y;
  const v = wx * WIND_PERP.x + wz * WIND_PERP.y;
  const phase1 = u / 230 + 0.5 * noise(v * 0.0032, u * 0.0011) + 0.18 * noise(wx * 0.009, wz * 0.009);
  const ampField = smoothstep(-0.65, 0.75, noiseB(x * 0.0011, z * 0.0011));
  const a1 = 6 + 34 * ampField;
  const d1 = duneProfile(fract(phase1)) * a1;

  // Secondary oblique dunes, smaller.
  const u2 = wx * WIND2.x + wz * WIND2.y;
  const v2 = wx * WIND2_PERP.x + wz * WIND2_PERP.y;
  const phase2 = u2 / 88 + 0.42 * noise(v2 * 0.0085, u2 * 0.002);
  const a2 = 3 + 8 * smoothstep(-0.4, 0.8, noiseB(x * 0.0024 + 7, z * 0.0024 - 3));
  const d2 = duneProfile(fract(phase2)) * a2;

  // Linked crests: the secondary set rides on the flanks of the main one.
  const dunes = Math.max(d1, d1 * 0.45 + d2) + d2 * 0.25;

  // Broad erg undulation + low-amplitude detail.
  const broad = 22 * fbm(noiseB, x * 0.00055, z * 0.00055, 3);
  const detail = 0.55 * noise(x * 0.045, z * 0.045);

  return dunes + broad + detail;
}

export interface TerrainField {
  geometry: THREE.BufferGeometry;
  heightMap: THREE.DataTexture;
  /** (minX, minZ, size) of the height map in world units. */
  heightBounds: THREE.Vector3;
  heightAt: (x: number, z: number) => number;
}

export const TERRAIN_CENTER = new THREE.Vector2(0, -260);
export const TERRAIN_HALF = 3400;
const HEIGHTMAP_RES = 512;

const yieldFrame = () =>
  new Promise<void>((resolve) => {
    if (typeof requestAnimationFrame === "function") requestAnimationFrame(() => resolve());
    else setTimeout(resolve, 0);
  });

/**
 * Builds the terrain geometry (non-uniform grid: dense around the camera paths,
 * sparse towards the horizon) and a half-float height map used by the vertex
 * shader to ray-march soft dune shadows towards the sun.
 */
export async function buildTerrain(segments: number, onProgress?: (value: number) => void): Promise<TerrainField> {
  const n = segments + 1;
  const positions = new Float32Array(n * n * 3);
  const budgetMs = 10;

  // Remap [-1,1] → world with high density at the centre (cubic easing).
  const remap = (t: number) => {
    const a = 0.1;
    return TERRAIN_HALF * (a * t + (1 - a) * t * t * t);
  };

  const totalRows = n + HEIGHTMAP_RES;
  let row = 0;
  let last = performance.now();
  for (let j = 0; j < n; j++) {
    const tz = (j / segments) * 2 - 1;
    const z = TERRAIN_CENTER.y + remap(tz);
    for (let i = 0; i < n; i++) {
      const tx = (i / segments) * 2 - 1;
      const x = TERRAIN_CENTER.x + remap(tx);
      const k = (j * n + i) * 3;
      positions[k] = x;
      positions[k + 1] = duneHeight(x, z);
      positions[k + 2] = z;
    }
    row++;
    if (performance.now() - last > budgetMs) {
      onProgress?.(row / totalRows);
      await yieldFrame();
      last = performance.now();
    }
  }

  const indices = new Uint32Array(segments * segments * 6);
  let p = 0;
  for (let j = 0; j < segments; j++) {
    for (let i = 0; i < segments; i++) {
      const a = j * n + i;
      const b = a + 1;
      const c = a + n;
      const d = c + 1;
      indices[p++] = a;
      indices[p++] = c;
      indices[p++] = b;
      indices[p++] = b;
      indices[p++] = c;
      indices[p++] = d;
    }
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geometry.setIndex(new THREE.BufferAttribute(indices, 1));
  geometry.computeVertexNormals();
  geometry.computeBoundingSphere();

  // Height map for shadow ray-marching.
  const size = TERRAIN_HALF * 2;
  const minX = TERRAIN_CENTER.x - TERRAIN_HALF;
  const minZ = TERRAIN_CENTER.y - TERRAIN_HALF;
  const data = new Uint16Array(HEIGHTMAP_RES * HEIGHTMAP_RES);
  for (let j = 0; j < HEIGHTMAP_RES; j++) {
    const z = minZ + ((j + 0.5) / HEIGHTMAP_RES) * size;
    for (let i = 0; i < HEIGHTMAP_RES; i++) {
      const x = minX + ((i + 0.5) / HEIGHTMAP_RES) * size;
      data[j * HEIGHTMAP_RES + i] = THREE.DataUtils.toHalfFloat(duneHeight(x, z));
    }
    row++;
    if (performance.now() - last > budgetMs) {
      onProgress?.(row / totalRows);
      await yieldFrame();
      last = performance.now();
    }
  }
  const heightMap = new THREE.DataTexture(data, HEIGHTMAP_RES, HEIGHTMAP_RES, THREE.RedFormat, THREE.HalfFloatType);
  heightMap.minFilter = THREE.LinearFilter;
  heightMap.magFilter = THREE.LinearFilter;
  heightMap.wrapS = THREE.ClampToEdgeWrapping;
  heightMap.wrapT = THREE.ClampToEdgeWrapping;
  heightMap.generateMipmaps = false;
  heightMap.needsUpdate = true;

  onProgress?.(1);

  return {
    geometry,
    heightMap,
    heightBounds: new THREE.Vector3(minX, minZ, size),
    heightAt: duneHeight,
  };
}
