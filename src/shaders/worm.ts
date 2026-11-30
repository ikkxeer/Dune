import { NOISE } from "./noise";
import { ATMOSPHERE_UNIFORMS, FOG_FN } from "./desert";

/**
 * Shared worm spine: a cubic Bézier (tail deep under the sand → head) with a
 * lateral undulation. The TypeScript twin lives in three/scenes/desert/wormSpine.ts
 * and MUST stay identical so that teeth and particles follow the body exactly.
 */
export const WORM_SPINE = /* glsl */ `
uniform vec3 uP0;
uniform vec3 uP1;
uniform vec3 uP2;
uniform vec3 uP3;
uniform vec3 uRight;
uniform float uSway;
uniform float uWormTime;
uniform float uRadius;
uniform float uAperture;

vec3 bez(float u) {
  float v = 1.0 - u;
  return v * v * v * uP0 + 3.0 * v * v * u * uP1 + 3.0 * v * u * u * uP2 + u * u * u * uP3;
}

vec3 spine(float u) {
  return bez(u) + uRight * sin(u * 5.0 - uWormTime * 0.5) * uSway * (1.0 - u);
}

void frameAt(float u, out vec3 T, out vec3 N, out vec3 B) {
  T = normalize(spine(u + 0.002) - spine(u - 0.002));
  N = normalize(cross(uRight, T));
  B = cross(T, N);
}

float bodyRadius(float u, float th) {
  float r = uRadius * (0.55 + 0.45 * smoothstep(0.0, 0.35, u)) * (1.0 + 0.08 * smoothstep(0.88, 1.0, u));
  float s = fract(u * 72.0);
  float plate = s * s * 0.075;
  float groove = -0.06 * exp(-s * 28.0);
  float crust = 0.035 * snoise(vec3(u * 55.0, cos(th) * 2.5, sin(th) * 2.5)) + 0.018 * snoise(vec3(u * 160.0, cos(th) * 7.0, sin(th) * 7.0));
  return r * (1.0 + plate + groove + crust);
}

// Mouth profile (local, in units of the head radius). Returns radial distance and forward offset.
// k ∈ [0, 0.3]: rolled lip; k ∈ (0.3, 1]: throat descending inside the body.
vec2 mouthProfile(float k, float th, float aperture) {
  float lobes = 1.0 + 0.06 * cos(th * 3.0);
  if (k <= 0.3) {
    float s = k / 0.3;
    float phi = s * 3.14159;
    vec2 open = vec2(0.93 + 0.14 * cos(phi), 0.18 * sin(phi));
    vec2 closed = vec2(mix(1.07, 0.2, s), 0.28 * s);
    vec2 m = mix(closed, open, aperture);
    return vec2(m.x * lobes, m.y);
  }
  float k2 = (k - 0.3) / 0.7;
  vec2 open = vec2(mix(0.79, 0.24, pow(k2, 0.7)), -k2 * 1.25);
  vec2 closed = vec2(0.2 * (1.0 - k2), 0.28 - k2 * 0.6);
  vec2 m = mix(closed, open, aperture);
  return vec2(m.x * lobes, m.y);
}

vec3 wormSurface(float u, float th, out float region) {
  float uc = min(u, 1.0);
  vec3 T, N, B;
  frameAt(uc, T, N, B);
  vec3 c = spine(uc);
  vec3 dir = cos(th) * B + sin(th) * N;
  if (u <= 1.0) {
    region = 0.0;
    return c + dir * bodyRadius(u, th);
  }
  float k = (u - 1.0) / 0.25;
  vec2 m = mouthProfile(k, th, uAperture);
  region = k < 0.3 ? 1.0 : 2.0;
  float headR = uRadius * 1.08;
  return c + dir * m.x * headR + T * m.y * headR;
}
`;

export const wormVertex = /* glsl */ `
attribute vec2 aParam;
varying vec3 vWorld;
varying vec3 vNormal;
varying float vRegion;
varying float vU;
${NOISE}
${WORM_SPINE}

void main() {
  float region;
  float u = aParam.x;
  float th = aParam.y;
  vec3 p = wormSurface(u, th, region);
  float r1, r2;
  float du = u > 1.0 ? 0.004 : 0.0025;
  vec3 pu = wormSurface(u + du, th, r1);
  vec3 pt = wormSurface(u, th + 0.02, r2);
  vec3 n = normalize(cross(pt - p, pu - p));
  vWorld = p;
  vNormal = n;
  vRegion = region;
  vU = u;
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
}
`;

export const wormFragment = /* glsl */ `
${ATMOSPHERE_UNIFORMS}
uniform float uSandLine;
varying vec3 vWorld;
varying vec3 vNormal;
varying float vRegion;
varying float vU;
${NOISE}
${FOG_FN}

void main() {
  vec3 N = normalize(vNormal);
  if (!gl_FrontFacing) N = -N;
  vec3 V = normalize(cameraPosition - vWorld);

  // Fine crust bump from screen-space derivatives.
  float h = snoise(vWorld * 0.55) * 0.6 + snoise(vWorld * 1.9) * 0.25;
  vec3 dpx = dFdx(vWorld);
  vec3 dpy = dFdy(vWorld);
  float dhx = dFdx(h);
  float dhy = dFdy(h);
  vec3 r1 = cross(dpy, N);
  vec3 r2 = cross(N, dpx);
  float det = dot(dpx, r1);
  if (abs(det) > 1e-6) N = normalize(N - 0.35 * (dhx * r1 + dhy * r2) / det);

  vec3 skin = vec3(0.27, 0.21, 0.16);
  vec3 dust = vec3(0.62, 0.48, 0.34);
  vec3 flesh = vec3(0.16, 0.085, 0.065);
  vec3 albedo = skin * (0.85 + h * 0.25);
  // Sand caught on upward faces and inside ring grooves.
  albedo = mix(albedo, dust, smoothstep(0.35, 0.85, N.y) * 0.65);
  albedo = mix(albedo, dust * 0.8, smoothstep(0.75, 0.98, fract(vU * 72.0)) * 0.35 * step(vRegion, 0.5));
  if (vRegion > 0.5) albedo = mix(flesh * 1.4, flesh * 0.45, clamp((vRegion - 1.0), 0.0, 1.0));
  // Wet-looking freshly emerged band just above the sand.
  albedo *= mix(0.75, 1.0, smoothstep(uSandLine, uSandLine + 18.0, vWorld.y));

  float ndl = max(dot(N, uSunDir), 0.0);
  float wrap = max(dot(N, uSunDir) * 0.5 + 0.5, 0.0);
  vec3 sky = mix(uGroundBounce, uSkyZenith, N.y * 0.5 + 0.5);
  vec3 col = albedo * (uSunColor * (ndl * 0.85 + wrap * 0.08) + sky * 0.55);
  float back = pow(clamp(dot(-V, uSunDir), 0.0, 1.0), 3.0);
  float rim = pow(1.0 - clamp(dot(N, V), 0.0, 1.0), 2.5);
  col += uSunColor * rim * back * 0.55 * dust;
  if (vRegion > 1.5) col *= 0.35;
  col = applyAerial(col, vWorld, uFogDensity);
  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;

/** Baleen-like filaments lining the throat, placed in the head frame. */
export const teethVertex = /* glsl */ `
uniform vec3 uHeadPos;
uniform vec3 uHeadT;
uniform vec3 uHeadN;
uniform vec3 uHeadB;
uniform float uRadius;
uniform float uAperture;
uniform float uWormTime;
attribute vec4 aTooth;
varying vec3 vWorld;
varying vec3 vNormal;
varying float vTip;

void main() {
  float k = aTooth.x;
  float th = aTooth.y;
  float len = aTooth.z * smoothstep(0.05, 0.55, uAperture);
  float headR = uRadius * 1.08;
  float lobes = 1.0 + 0.06 * cos(th * 3.0);
  float inner = mix(0.79, 0.24, pow(k, 0.7));
  inner = mix(0.18, inner, uAperture) * lobes;
  vec3 radial = cos(th) * uHeadB + sin(th) * uHeadN;
  vec3 base = uHeadPos + radial * inner * headR - uHeadT * k * 1.25 * headR;
  vec3 axis = normalize(-radial * 1.0 + uHeadT * (0.55 + aTooth.w * 0.5));
  vec3 side = normalize(cross(axis, uHeadT + vec3(0.0, 0.001, 0.0)));
  vec3 up = cross(side, axis);
  float sway = sin(uWormTime * 1.7 + aTooth.w * 20.0) * 0.06 * position.y;
  vec3 local = position;
  vec3 p = base + (side * (local.x + sway) + axis * local.y * len * headR + up * local.z);
  vWorld = p;
  vNormal = normalize(side * normal.x + axis * normal.y + up * normal.z);
  vTip = position.y;
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
}
`;

export const teethFragment = /* glsl */ `
${ATMOSPHERE_UNIFORMS}
varying vec3 vWorld;
varying vec3 vNormal;
varying float vTip;
${FOG_FN}

void main() {
  vec3 N = normalize(vNormal);
  vec3 V = normalize(cameraPosition - vWorld);
  vec3 bone = mix(vec3(0.32, 0.25, 0.2), vec3(0.86, 0.79, 0.68), vTip);
  float ndl = max(dot(N, uSunDir), 0.0);
  float trans = pow(clamp(dot(-V, uSunDir), 0.0, 1.0), 2.0) * vTip;
  vec3 col = bone * (uSunColor * (ndl * 0.6 + trans * 0.5) + uGroundBounce * 0.6);
  col = applyAerial(col, vWorld, uFogDensity);
  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;

/** Sand pouring off the rising body. */
export const cascadeVertex = /* glsl */ `
attribute vec4 aSeed;
uniform float uEmergence;
uniform float uPixelRatio;
varying float vAlpha;
${NOISE}
${WORM_SPINE}

void main() {
  float u = mix(0.62, 0.99, aSeed.x);
  float th = aSeed.y * 6.2831;
  vec3 T, N, B;
  frameAt(u, T, N, B);
  vec3 dir = cos(th) * B + sin(th) * N;
  vec3 start = spine(u) + dir * uRadius * 1.02;
  float life = fract(uWormTime * (0.18 + aSeed.z * 0.2) + aSeed.w);
  float t = life * 6.0;
  vec3 p = start + dir * t * (1.5 + aSeed.z * 2.0) + vec3(0.0, -4.9 * t * t, 0.0);
  vAlpha = (1.0 - life) * smoothstep(0.05, 0.25, uEmergence);
  vec4 mv = viewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = uPixelRatio * (40.0 + aSeed.z * 60.0) / max(-mv.z, 1.0);
}
`;

export const cascadeFragment = /* glsl */ `
uniform vec3 uSunColor;
uniform vec3 uFogColor;
varying float vAlpha;
void main() {
  float d = length(gl_PointCoord - 0.5);
  float a = smoothstep(0.5, 0.1, d) * vAlpha;
  gl_FragColor = vec4(mix(uFogColor, uSunColor * 0.4, 0.4), a * 0.7);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;

/** Billowing dust: camera-facing puffs with animated noise. */
export const dustVertex = /* glsl */ `
attribute vec4 aPuff;
uniform vec3 uOrigin;
uniform float uAmount;
uniform float uTime;
varying vec2 vUv;
varying float vSeed;
varying vec3 vWorld;

void main() {
  vUv = uv;
  vSeed = aPuff.w;
  float grow = smoothstep(0.0, 1.0, uAmount);
  float ang = aPuff.x * 6.2831 + uTime * 0.02 * (aPuff.w - 0.5);
  float rad = aPuff.y * (20.0 + 70.0 * grow);
  vec3 center = uOrigin + vec3(cos(ang) * rad, aPuff.z * (8.0 + 90.0 * grow) + uTime * 0.6 * aPuff.w, sin(ang) * rad);
  float size = (18.0 + 42.0 * aPuff.w) * (0.4 + grow);
  vec3 right = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]);
  vec3 up = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
  vec3 p = center + (right * position.x + up * position.y) * size;
  vWorld = p;
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
}
`;

export const dustFragment = /* glsl */ `
${ATMOSPHERE_UNIFORMS}
uniform float uAmount;
varying vec2 vUv;
varying float vSeed;
varying vec3 vWorld;
${NOISE}

void main() {
  vec2 c = vUv - 0.5;
  float r = length(c);
  float n = fbm2(c * 3.0 + vec2(vSeed * 17.0, uTime * 0.05), 4) * 0.5 + 0.5;
  float a = smoothstep(0.5, 0.05, r) * smoothstep(0.25, 0.8, n) * uAmount * 0.55;
  vec3 dir = normalize(vWorld - cameraPosition);
  float sun = pow(clamp(dot(dir, uSunDir), 0.0, 1.0), 4.0);
  vec3 col = mix(uFogColor * 0.85, uSunColor * 0.55, sun * 0.7 + n * 0.15);
  gl_FragColor = vec4(col, a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;
