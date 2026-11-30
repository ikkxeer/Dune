/**
 * Deterministic CPU noise used to build procedural geometry (terrain heights,
 * rock displacement). 2D simplex noise after Stefan Gustavson's public-domain
 * reference implementation, seeded with a small PRNG.
 */

export function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const GRAD = new Float32Array([1, 1, -1, 1, 1, -1, -1, -1, 1, 0, -1, 0, 0, 1, 0, -1]);
const F2 = 0.5 * (Math.sqrt(3) - 1);
const G2 = (3 - Math.sqrt(3)) / 6;

export function createNoise2D(seed = 1) {
  const random = mulberry32(seed);
  const p = new Uint8Array(256);
  for (let i = 0; i < 256; i++) p[i] = i;
  for (let i = 255; i > 0; i--) {
    const r = Math.floor(random() * (i + 1));
    const tmp = p[i]!;
    p[i] = p[r]!;
    p[r] = tmp;
  }
  const perm = new Uint8Array(512);
  const permMod8 = new Uint8Array(512);
  for (let i = 0; i < 512; i++) {
    perm[i] = p[i & 255]!;
    permMod8[i] = perm[i]! % 8;
  }

  return function noise2D(x: number, y: number): number {
    const s = (x + y) * F2;
    const i = Math.floor(x + s);
    const j = Math.floor(y + s);
    const t = (i + j) * G2;
    const x0 = x - (i - t);
    const y0 = y - (j - t);
    const i1 = x0 > y0 ? 1 : 0;
    const j1 = x0 > y0 ? 0 : 1;
    const x1 = x0 - i1 + G2;
    const y1 = y0 - j1 + G2;
    const x2 = x0 - 1 + 2 * G2;
    const y2 = y0 - 1 + 2 * G2;
    const ii = i & 255;
    const jj = j & 255;
    let n0 = 0;
    let n1 = 0;
    let n2 = 0;
    let t0 = 0.5 - x0 * x0 - y0 * y0;
    if (t0 >= 0) {
      const g = permMod8[ii + perm[jj]!]! * 2;
      t0 *= t0;
      n0 = t0 * t0 * (GRAD[g]! * x0 + GRAD[g + 1]! * y0);
    }
    let t1 = 0.5 - x1 * x1 - y1 * y1;
    if (t1 >= 0) {
      const g = permMod8[ii + i1 + perm[jj + j1]!]! * 2;
      t1 *= t1;
      n1 = t1 * t1 * (GRAD[g]! * x1 + GRAD[g + 1]! * y1);
    }
    let t2 = 0.5 - x2 * x2 - y2 * y2;
    if (t2 >= 0) {
      const g = permMod8[ii + 1 + perm[jj + 1]!]! * 2;
      t2 *= t2;
      n2 = t2 * t2 * (GRAD[g]! * x2 + GRAD[g + 1]! * y2);
    }
    return 70 * (n0 + n1 + n2);
  };
}

export type Noise2D = ReturnType<typeof createNoise2D>;

export function fbm(noise: Noise2D, x: number, y: number, octaves: number, lacunarity = 2.03, gain = 0.5) {
  let sum = 0;
  let amp = 0.5;
  let fx = x;
  let fy = y;
  for (let i = 0; i < octaves; i++) {
    sum += amp * noise(fx, fy);
    const nx = fx * 0.8 - fy * 0.6;
    fy = (fx * 0.6 + fy * 0.8) * lacunarity;
    fx = nx * lacunarity;
    amp *= gain;
  }
  return sum;
}

export const clamp = (v: number, min = 0, max = 1) => (v < min ? min : v > max ? max : v);
export const smoothstep = (a: number, b: number, v: number) => {
  const t = clamp((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const fract = (v: number) => v - Math.floor(v);
