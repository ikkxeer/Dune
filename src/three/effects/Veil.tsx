"use client";

import { useMemo } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { runtime } from "@/stores/runtime";
import { NOISE } from "@/shaders/noise";

/**
 * Full-screen transition veil rendered on top of every scene. Its coverage is a
 * pure function of scroll position at scene boundaries (so it is perfectly
 * reversible) combined with short time-based pulses (intro reveal, fold-space).
 */
const veilVertex = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`;

const veilFragment = /* glsl */ `
uniform float uProgress;
uniform float uMode;
uniform float uTime;
uniform float uAspect;
varying vec2 vUv;
${NOISE}

void main() {
  float p = clamp(uProgress, 0.0, 1.0);
  if (p <= 0.001) discard;
  vec2 uv = vUv;
  vec2 q = vec2(uv.x * uAspect, uv.y);
  vec3 col;
  float alpha;

  if (uMode < 0.5) {
    // Sand dive: dunes of noise rising from the bottom and swallowing the frame.
    float n = fbm2(q * vec2(2.2, 4.0) + vec2(uTime * 0.15, 0.0), 5) * 0.5 + 0.5;
    float front = mix(-0.3, 1.35, p);
    float edge = front - uv.y * 0.85 - n * 0.45;
    alpha = smoothstep(-0.05, 0.12, edge);
    float lit = smoothstep(0.0, 0.25, edge) ;
    col = mix(vec3(0.78, 0.6, 0.4), vec3(0.18, 0.12, 0.08), lit);
    col += vec3(1.0, 0.75, 0.45) * (1.0 - smoothstep(0.0, 0.03, abs(edge - 0.01))) * 0.6;
  } else if (uMode < 1.5) {
    // Sandstorm: horizontal streaks thickening into a wall of dust.
    vec2 s = q * vec2(1.2, 9.0) + vec2(uTime * 1.6, 0.0);
    float n = fbm2(s, 5) * 0.5 + 0.5;
    float m = fbm2(q * 1.6 + vec2(uTime * 0.4, 0.0), 3) * 0.5 + 0.5;
    alpha = smoothstep(1.0 - p * 1.25, 1.18 - p * 1.25, n * 0.6 + m * 0.5);
    alpha = max(alpha, smoothstep(0.85, 1.0, p));
    col = mix(vec3(0.42, 0.3, 0.19), vec3(0.72, 0.55, 0.36), n);
  } else if (uMode < 2.5) {
    // Spice dissolve: burning orange edges eating the image.
    float n = fbm2(q * 3.0 + vec2(0.0, uTime * 0.1), 5) * 0.5 + 0.5;
    float e = n - (1.0 - p);
    alpha = smoothstep(0.0, 0.04, e);
    float ember = smoothstep(0.08, 0.0, abs(e - 0.02));
    col = mix(vec3(0.03, 0.02, 0.02), vec3(1.0, 0.45, 0.15) * 2.0, ember);
    alpha = max(alpha, ember);
  } else if (uMode < 3.5) {
    // Shadow: a dark mass sweeping diagonally with a ragged edge.
    float n = fbm2(q * 2.5 + vec2(uTime * 0.05), 4) * 0.5 + 0.5;
    float d = (uv.x * 0.7 + (1.0 - uv.y) * 0.3);
    alpha = smoothstep(d - 0.1, d + 0.05, p * 1.3 - 0.15 + n * 0.25);
    col = vec3(0.031, 0.031, 0.027);
  } else {
    // Fold-space: radial blue-spice bloom collapsing into darkness.
    vec2 c = (uv - 0.5) * vec2(uAspect, 1.0);
    float r = length(c);
    float a = atan(c.y, c.x);
    float swirl = fbm2(vec2(a * 2.0 + r * 4.0 - uTime * 2.0, r * 6.0), 4) * 0.5 + 0.5;
    float ring = smoothstep(0.0, 0.25, p) * smoothstep(1.0 - p, 1.4 - p, r * 1.4 + swirl * 0.3);
    alpha = max(ring, smoothstep(0.55, 0.9, p));
    col = mix(vec3(0.02, 0.03, 0.05), vec3(0.39, 0.56, 0.71) * 1.6, ring * (1.0 - smoothstep(0.6, 1.0, p)) * swirl);
  }

  gl_FragColor = vec4(col, alpha);
  #include <colorspace_fragment>
}
`;

export function Veil() {
  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: veilVertex,
        fragmentShader: veilFragment,
        uniforms: {
          uProgress: { value: 0 },
          uMode: { value: 0 },
          uTime: { value: 0 },
          uAspect: { value: 1 },
        },
        transparent: true,
        depthTest: false,
        depthWrite: false,
        toneMapped: false,
      }),
    [],
  );

  useFrame(({ clock, size }) => {
    material.uniforms.uProgress!.value = Math.max(runtime.veil, runtime.veilPulse);
    material.uniforms.uMode!.value = runtime.veilMode;
    material.uniforms.uTime!.value = clock.elapsedTime;
    material.uniforms.uAspect!.value = size.width / Math.max(size.height, 1);
  });

  return (
    <mesh frustumCulled={false} renderOrder={1000} material={material}>
      <planeGeometry args={[2, 2]} />
    </mesh>
  );
}
