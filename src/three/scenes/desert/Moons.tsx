"use client";

import { useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame, useThree } from "@react-three/fiber";
import type { Atmosphere } from "./atmosphere";
import { NOISE } from "@/shaders/noise";
import { runtime } from "@/stores/runtime";
import { useExperience } from "@/stores/experience";
import { publishAnchor } from "@/three/utils";

/**
 * Arrakis' two moons. The Fremen see the shape of the muad'dib — the desert
 * kangaroo mouse — on the second moon; it is drawn here with a few signed
 * distance primitives (visual interpretation).
 */
const moonVertex = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = uv * 2.0 - 1.0;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const moonFragment = /* glsl */ `
uniform float uNight;
uniform float uFigure;
uniform vec3 uLightDir;
uniform vec3 uTint;
varying vec2 vUv;
${NOISE}

float sdEllipse(vec2 p, vec2 c, vec2 r, float a) {
  p -= c;
  float s = sin(a), co = cos(a);
  p = mat2(co, -s, s, co) * p;
  return (length(p / r) - 1.0) * min(r.x, r.y);
}
float sdSegment(vec2 p, vec2 a, vec2 b) {
  vec2 pa = p - a, ba = b - a;
  float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0);
  return length(pa - ba * h);
}

void main() {
  float r = length(vUv);
  if (r > 1.0) discard;
  vec3 n = vec3(vUv, sqrt(1.0 - r * r));
  float light = clamp(dot(n, normalize(uLightDir)) * 1.1 + 0.08, 0.0, 1.0);
  float craters = snoise(vUv * 4.0) * 0.5 + snoise(vUv * 11.0) * 0.25;
  vec3 col = uTint * (0.82 + craters * 0.12);

  if (uFigure > 0.5) {
    vec2 p = vUv * 1.15;
    float d = sdEllipse(p, vec2(0.05, -0.05), vec2(0.34, 0.2), -0.35);
    d = min(d, sdEllipse(p, vec2(-0.3, 0.14), vec2(0.14, 0.11), 0.2));
    d = min(d, sdEllipse(p, vec2(-0.33, 0.33), vec2(0.045, 0.13), -0.25));
    d = min(d, sdEllipse(p, vec2(0.24, -0.22), vec2(0.12, 0.22), 0.55));
    d = min(d, sdSegment(p, vec2(0.3, -0.42), vec2(0.0, -0.46)) - 0.035);
    d = min(d, sdSegment(p, vec2(0.33, -0.05), vec2(0.58, 0.12)) - 0.022);
    d = min(d, sdSegment(p, vec2(0.58, 0.12), vec2(0.7, 0.38)) - 0.018);
    d = min(d, length(p - vec2(0.71, 0.42)) - 0.055);
    float mask = smoothstep(0.03, -0.01, d);
    col *= 1.0 - mask * 0.38;
  }

  col *= light;
  float limb = smoothstep(1.0, 0.94, r);
  gl_FragColor = vec4(col * 1.6, limb * uNight);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;

export function Moons({ atmo }: { atmo: Atmosphere }) {
  const camera = useThree((s) => s.camera);
  const size = useThree((s) => s.size);
  const first = useRef<THREE.Mesh>(null);
  const second = useRef<THREE.Mesh>(null);
  const dirs = useMemo(
    () => [new THREE.Vector3(-0.55, 0.32, -0.77).normalize(), new THREE.Vector3(0.3, 0.2, -0.93).normalize()],
    [],
  );
  const materials = useMemo(
    () =>
      [false, true].map(
        (figure) =>
          new THREE.ShaderMaterial({
            vertexShader: moonVertex,
            fragmentShader: moonFragment,
            uniforms: {
              uNight: atmo.uNight,
              uFigure: { value: figure ? 1 : 0 },
              uLightDir: { value: new THREE.Vector3(figure ? -0.6 : 0.7, 0.3, 0.75) },
              uTint: { value: new THREE.Color(figure ? "#d9d2c4" : "#c9bba4") },
            },
            transparent: true,
            depthWrite: false,
          }),
      ),
    [atmo],
  );
  const tmp = useMemo(() => new THREE.Vector3(), []);

  useFrame(() => {
    const finale = useExperience.getState().activeScene === "finale";
    [first.current, second.current].forEach((mesh, i) => {
      if (!mesh) return;
      mesh.visible = atmo.uNight.value > 0.01;
      mesh.position.copy(camera.position).addScaledVector(dirs[i]!, 6000);
      mesh.quaternion.copy(camera.quaternion);
    });
    if (second.current) {
      publishAnchor(runtime.anchors, "moon-2", tmp.copy(second.current.position), camera, size, finale && atmo.uNight.value > 0.6);
    }
  });

  return (
    <>
      <mesh ref={first} material={materials[0]} scale={170} renderOrder={-9} frustumCulled={false}>
        <planeGeometry args={[2, 2]} />
      </mesh>
      <mesh ref={second} material={materials[1]} scale={110} renderOrder={-9} frustumCulled={false}>
        <planeGeometry args={[2, 2]} />
      </mesh>
    </>
  );
}
