import { NOISE } from "@/shaders/noise";

export const floorVertex = /* glsl */ `
varying vec3 vW;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  vW = w.xyz;
  gl_Position = projectionMatrix * viewMatrix * w;
}
`;

/** Museum plinth (rings + grid) blended with a moving sand sheet for the flight / landing views. */
export const floorFragment = /* glsl */ `
uniform float uTime;
uniform float uSand;
uniform float uSpeed;
uniform float uScale;
uniform vec3 uHaze;
varying vec3 vW;
${NOISE}
float lineAt(float x, float w) {
  float d = abs(fract(x) - 0.5);
  return smoothstep(0.5 - w, 0.5, d);
}
void main() {
  float r = length(vW.xz);
  float fade = smoothstep(260.0, 20.0, r);
  // plinth
  float sc = uScale;
  float rings = lineAt(r / (5.0 * sc), 0.012) * 0.5;
  vec2 g = abs(fract(vW.xz / (2.5 * sc)) - 0.5);
  float grid = smoothstep(0.494, 0.5, max(g.x, g.y)) * 0.26;
  float ang = atan(vW.z, vW.x);
  float ticks = lineAt(ang * 36.0 / 6.2831853, 0.03) * smoothstep(12.0 * sc, 14.0 * sc, r) * smoothstep(20.0 * sc, 18.0 * sc, r);
  vec3 plinth = vec3(0.022, 0.018, 0.015) + vec3(0.76, 0.64, 0.47) * (rings + grid + ticks) * smoothstep(60.0 * sc, 8.0 * sc, r);
  // sand
  vec2 q = vW.xz * 0.045 + vec2(0.0, uTime * uSpeed * 0.02);
  float d = fbm2(q * vec2(0.6, 1.6), 5) * 0.5 + 0.5;
  float ripples = sin((vW.x * 0.35 + d * 8.0) + uTime * 0.0) * 0.5 + 0.5;
  vec3 sand = mix(vec3(0.28, 0.18, 0.1), vec3(0.78, 0.58, 0.36), smoothstep(0.2, 0.9, d * 0.7 + ripples * 0.3));
  sand = mix(sand, uHaze, smoothstep(40.0, 420.0, r));
  vec3 col = mix(plinth, sand, uSand);
  float a = mix(fade, 1.0, uSand);
  gl_FragColor = vec4(col, a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;

export const skyVertex = /* glsl */ `
varying vec3 vDir;
void main() {
  vDir = normalize(position);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

export const skyFragment = /* glsl */ `
uniform float uSand;
uniform vec3 uHaze;
varying vec3 vDir;
void main() {
  vec3 d = normalize(vDir);
  vec3 dark = mix(vec3(0.026, 0.021, 0.017), vec3(0.005, 0.005, 0.004), smoothstep(-0.2, 0.9, d.y));
  float h = smoothstep(-0.05, 0.5, d.y);
  vec3 day = mix(uHaze, vec3(0.42, 0.4, 0.38), h);
  vec3 col = mix(dark, day, uSand);
  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;

export const shieldVertex = /* glsl */ `
varying vec3 vObj;
varying vec3 vN;
varying vec3 vV;
void main() {
  vObj = normalize(position);
  vN = normalize(normalMatrix * normal);
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vV = normalize(-mv.xyz);
  gl_Position = projectionMatrix * mv;
}
`;

/** Faint hexagonal lattice with expanding ripples where the field is struck. */
export const shieldFragment = /* glsl */ `
uniform float uTime;
uniform float uHitTime;
uniform vec3 uHit;
varying vec3 vObj;
varying vec3 vN;
varying vec3 vV;

vec2 hexCenter(vec2 p, out vec2 id) {
  const vec2 s = vec2(1.7320508, 1.0);
  vec4 hC = floor(vec4(p, p - vec2(1.0, 0.5)) / s.xyxy) + 0.5;
  vec4 h = vec4(p - hC.xy * s, p - (hC.zw + 0.5) * s);
  vec4 q = dot(h.xy, h.xy) < dot(h.zw, h.zw) ? vec4(h.xy, hC.xy) : vec4(h.zw, hC.zw + 0.5);
  id = q.zw;
  return q.xy;
}

void main() {
  float fres = pow(1.0 - max(dot(normalize(vN), normalize(vV)), 0.0), 2.4);
  vec2 uv = vec2(atan(vObj.z, vObj.x) * 3.2, vObj.y * 5.0);
  vec2 id;
  vec2 c = hexCenter(uv * 1.3, id);
  float edge = smoothstep(0.46, 0.5, max(abs(c.x) * 0.866 + abs(c.y) * 0.5, abs(c.y)));
  float dist = acos(clamp(dot(normalize(vObj), normalize(uHit)), -1.0, 1.0));
  float age = uTime - uHitTime;
  float wave = exp(-pow((dist - age * 1.6) * 5.0, 2.0)) * exp(-age * 1.4) * step(0.0, age);
  float cellFlash = wave * (0.5 + 0.5 * fract(sin(dot(id, vec2(12.9898, 78.233))) * 43758.5453));
  float a = fres * 0.4 + edge * (0.05 + fres * 0.25) + wave * 0.8 + cellFlash * 0.4;
  vec3 col = mix(vec3(0.39, 0.56, 0.71), vec3(0.85, 0.93, 1.0), clamp(wave * 1.4, 0.0, 1.0));
  gl_FragColor = vec4(col * a * 1.5, a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;

export const foldVertex = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

/** A ring of folded space: orange-to-blue swirl, a nod to the spice that makes navigation possible. */
export const foldFragment = /* glsl */ `
uniform float uTime;
varying vec2 vUv;
${NOISE}
void main() {
  float n = fbm2(vec2(vUv.x * 28.0 - uTime * 0.6, vUv.y * 4.0 + uTime * 0.3), 4) * 0.5 + 0.5;
  float s = fbm2(vec2(vUv.x * 14.0 + uTime * 0.4, vUv.y * 3.0), 3) * 0.5 + 0.5;
  vec3 spice = vec3(1.0, 0.45, 0.15);
  vec3 ibad = vec3(0.35, 0.58, 0.85);
  vec3 col = mix(spice, ibad, smoothstep(0.35, 0.7, s)) * (0.5 + n * 1.3);
  float a = 0.35 + n * 0.65;
  gl_FragColor = vec4(col, a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;

export const mistVertex = /* glsl */ `
varying vec2 vUv;
varying vec3 vN;
void main() {
  vUv = uv;
  vN = normalize(normalMatrix * normal);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

export const mistFragment = /* glsl */ `
uniform float uTime;
varying vec2 vUv;
varying vec3 vN;
${NOISE}
void main() {
  float n = fbm2(vec2(vUv.x * 6.0 + uTime * 0.12, vUv.y * 4.0 - uTime * 0.25), 4) * 0.5 + 0.5;
  float rim = pow(1.0 - abs(vN.z), 1.5);
  vec3 col = mix(vec3(0.8, 0.32, 0.1), vec3(1.0, 0.6, 0.25), n) * (0.4 + n);
  gl_FragColor = vec4(col, 0.25 + n * 0.45 + rim * 0.3);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;
