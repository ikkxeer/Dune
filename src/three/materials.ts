import * as THREE from "three";
import { mulberry32 } from "@/lib/noise";

/** Tileable greyscale grain used for roughness/bump so metals read as dusty and worn, never plastic. */
export function createWearTexture(seed = 5, size = 256): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext("2d")!;
  const img = ctx.createImageData(size, size);
  const rand = mulberry32(seed);
  const field = new Float32Array(size * size);
  for (let i = 0; i < field.length; i++) field[i] = rand();
  // Two box-blur octaves of white noise give a soft mottled grain.
  const blur = (src: Float32Array, r: number) => {
    const out = new Float32Array(src.length);
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        let acc = 0;
        let n = 0;
        for (let dy = -r; dy <= r; dy++) {
          for (let dx = -r; dx <= r; dx++) {
            acc += src[((y + dy + size) % size) * size + ((x + dx + size) % size)]!;
            n++;
          }
        }
        out[y * size + x] = acc / n;
      }
    }
    return out;
  };
  const low = blur(field, 4);
  const mid = blur(field, 1);
  for (let i = 0; i < field.length; i++) {
    const v = Math.max(0, Math.min(1, 0.5 + (low[i]! - 0.5) * 3.2 + (mid[i]! - 0.5) * 1.2 + (field[i]! - 0.5) * 0.25));
    const c = Math.round(v * 255);
    img.data[i * 4] = img.data[i * 4 + 1] = img.data[i * 4 + 2] = c;
    img.data[i * 4 + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.anisotropy = 4;
  return texture;
}
