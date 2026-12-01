import { NOISE } from "./noise";
import { ATMOSPHERE_UNIFORMS, FOG_FN } from "./desert";

// Keep spine() aligned with the CPU head frame in WormSequence.tsx.
const ARMOR = /* glsl */ `
vec2 armor(float u, float angle) {
  float band = u * 41.0 + 0.13 * sin(angle * 6.0 + u * 12.0) + 0.09 * cos(angle * 3.0 - u * 9.0);
  float tooth = fract(band);
  float groove = sin(band * 3.14159265);
  float seam = exp(-65.0 * groove * groove);
  return vec2(tooth, seam);
}

`;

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

${ARMOR}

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


float lipLobes(float angle, float aperture) {
  return 1.0 + cos(angle * 3.0 + 0.32) * mix(0.035, 0.105, aperture);
}

float bodyRadius(float u, float th) {
  float r = uRadius * mix(0.47, 1.0, smoothstep(0.0, 0.76, u));
  float bell = smoothstep(0.78, 1.0, u);
  float shoulderDistance = (u - 0.81) * 11.0;
  float shoulder = exp(-shoulderDistance * shoulderDistance);
  r *= 1.0 + bell * 0.13 + shoulder * 0.15;
  vec2 band = armor(u, th);
  float plate = 0.055 * sin(band.x * 3.14159) - 0.032 * band.y;
  vec3 p = vec3(u * 21.0, cos(th) * 2.6, sin(th) * 2.6);
  float grain = snoise(p) * 0.042 + snoise(p * 2.8) * 0.018;
  return r * mix(1.0 + plate + grain, lipLobes(th, uAperture), smoothstep(0.965, 1.0, u));
}

// The lip rolls forward as the throat opens and then contracts to a dark throat cap.
vec2 mouthProfile(float k, float th, float aperture) {
  float roll = clamp(k / 0.31, 0.0, 1.0);
  float throat = clamp((k - 0.31) / 0.69, 0.0, 1.0);
  float radial = mix(1.0, mix(0.105, 0.83, aperture), smoothstep(0.0, 1.0, roll));
  float forward = sin(roll * 3.14159) * mix(0.07, 0.19, aperture) + roll * 0.09;
  if (k > 0.31) {
    radial *= pow(1.0 - throat, 0.64);
    forward -= pow(throat, 0.8) * 1.58;
    radial *= 1.0 + sin(throat * 72.0 + th * 3.0) * 0.035 * aperture;
  }
  return vec2(radial * lipLobes(th, aperture), forward);
}
vec3 wormSurface(float u, float th) {
  float uc = min(u, 1.0);
  vec3 T, N, B;
  frameAt(uc, T, N, B);
  vec3 c = spine(uc);
  vec3 dir = cos(th) * B + sin(th) * N;
  if (u <= 1.0) return c + dir * bodyRadius(u, th);
  float k = (u - 1.0) / 0.25;
  vec2 m = mouthProfile(k, th, uAperture);
  float headR = uRadius * 1.13;
  return c + dir * m.x * headR + T * m.y * headR;
}
`;

export const wormVertex = /* glsl */ `
attribute vec2 aParam;
varying vec3 vWorld;
varying vec3 vNormal;
varying float vU;
varying vec2 vAzimuth;
${NOISE}
${WORM_SPINE}

void main() {
  float u = aParam.x;
  float th = aParam.y;
  vec3 p = wormSurface(u, th);
  float du = u > 1.0 ? 0.004 : 0.0025;
  float stepU = u + du > 1.25 ? -du : du;
  vec3 pu = wormSurface(u + stepU, th);
  vec3 pt = wormSurface(u, th + 0.02);
  vec3 n = cross(pt - p, (pu - p) * sign(stepU));
  // The throat closes on the axis. Sample its neighbour for the singular final row.
  if (u > 1.249) {
    vec3 near = wormSurface(u - du, th + 0.02);
    n = cross(near - pu, p - pu);
  }
  vWorld = p;
  vNormal = normalize(n);
  vU = u;
  vAzimuth = vec2(cos(th), sin(th));
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
}
`;

export const wormFragment = /* glsl */ `
${ATMOSPHERE_UNIFORMS}
uniform float uSandLine;
varying vec3 vWorld;
varying vec3 vNormal;
varying float vU;
varying vec2 vAzimuth;
${NOISE}
${FOG_FN}

${ARMOR}

void main() {
  vec3 N = normalize(vNormal);
  if (!gl_FrontFacing) N = -N;
  vec3 V = normalize(cameraPosition - vWorld);

  float angle = atan(vAzimuth.y, vAzimuth.x);
  float throat = clamp((vU - 1.0775) / 0.1725, 0.0, 1.0);
  vec2 band = armor(vU, angle);
  vec3 skinUV = vec3(vU * 130.0, vAzimuth * 12.0);
  float pores = snoise(skinUV) * 0.55 + snoise(skinUV * 3.1) * 0.23;
  float ridges = sin(throat * 82.0 + angle * 3.0) * 0.17;
  float h = pores + mix(-band.y * 0.28, ridges, smoothstep(1.01, 1.1, vU));
  vec3 dpx = dFdx(vWorld);
  vec3 dpy = dFdy(vWorld);
  vec3 r1 = cross(dpy, N);
  vec3 r2 = cross(N, dpx);
  float det = dot(dpx, r1);
  if (abs(det) > 1e-6) N = normalize(N - 0.46 * (dFdx(h) * r1 + dFdy(h) * r2) / det);

  vec3 shell = mix(vec3(0.15, 0.084, 0.047), vec3(0.31, 0.205, 0.12), smoothstep(-0.3, 0.4, pores));
  vec3 dust = vec3(0.57, 0.34, 0.16);
  vec3 albedo = mix(shell, dust, smoothstep(0.2, 0.92, N.y) * 0.52);
  albedo *= 1.0 - band.y * 0.38;
  vec3 lip = mix(vec3(0.11, 0.044, 0.026), vec3(0.29, 0.14, 0.069), pores * 0.5 + 0.5);
  albedo = mix(albedo, lip * (0.85 + ridges), smoothstep(1.0, 1.058, vU));
  albedo *= mix(0.69, 1.0, smoothstep(uSandLine, uSandLine + 16.0, vWorld.y));

  float ndl = max(dot(N, uSunDir), 0.0);
  float back = pow(clamp(dot(-V, uSunDir), 0.0, 1.0), 2.0);
  float rim = pow(1.0 - clamp(dot(N, V), 0.0, 1.0), 3.0);
  vec3 sky = mix(uGroundBounce, uSkyZenith, N.y * 0.5 + 0.5);
  vec3 col = albedo * (uSunColor * (ndl * 0.83 + 0.09) + sky * 0.65);
  col += uSunColor * rim * (0.14 + back * 0.42) * dust * (1.0 - throat);
  col *= exp(-4.8 * throat);
  col = applyAerial(col, vWorld, uFogDensity * 0.53);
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
${NOISE}
${WORM_SPINE}
attribute vec4 aTooth;
varying vec3 vWorld;
varying vec3 vNormal;
varying float vTip;
varying float vDepth;

void main() {
  float k = aTooth.x;
  float th = aTooth.y;
  float len = aTooth.z * smoothstep(0.10, 0.72, uAperture);
  float headR = uRadius * 1.13;
  vec2 placement = mouthProfile(k, th, uAperture);
  vec3 radial = cos(th) * uHeadB + sin(th) * uHeadN;
  vec3 base = uHeadPos + (radial * (placement.x + 0.008) + uHeadT * placement.y) * headR;
  vec3 axis = normalize(-radial + uHeadT * (0.27 + aTooth.w * 0.46));
  vec3 side = normalize(cross(axis, uHeadT));
  vec3 up = cross(side, axis);
  float along = position.y;
  float bend = along * along * (0.13 + aTooth.w * 0.32);
  float sway = sin(uWormTime * 2.1 + th * 5.0 + k * 15.0) * 0.035 * along;
  float width = mix(0.24, 0.70, aTooth.w) * smoothstep(0.08, 0.55, uAperture);
  vec3 p = base + (side * (position.x * width + sway * len) + axis * along * len + up * (position.z * width + bend * len)) * headR;
  vWorld = p;
  vNormal = normalize(side * normal.x + axis * normal.y + up * normal.z);
  vTip = along;
  vDepth = clamp((k - 0.31) / 0.69, 0.0, 1.0);
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
}
`;

export const teethFragment = /* glsl */ `
${ATMOSPHERE_UNIFORMS}
varying vec3 vWorld;
varying vec3 vNormal;
varying float vTip;
varying float vDepth;
${FOG_FN}

void main() {
  vec3 N = normalize(vNormal);
  vec3 V = normalize(cameraPosition - vWorld);
  vec3 bone = mix(vec3(0.25, 0.12, 0.054), vec3(0.82, 0.66, 0.44), vTip);
  float ndl = max(dot(N, uSunDir), 0.0);
  float translucency = pow(clamp(dot(-V, uSunDir), 0.0, 1.0), 2.0) * vTip;
  vec3 col = bone * (uSunColor * (ndl * 0.64 + translucency * 0.25 + 0.11) + uGroundBounce * 0.5);
  col *= exp(-4.3 * vDepth);
  col = applyAerial(col, vWorld, uFogDensity * 0.53);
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
  float u = mix(0.72, 0.995, aSeed.x);
  float th = aSeed.y * 6.2831;
  vec3 T, N, B;
  frameAt(u, T, N, B);
  vec3 dir = cos(th) * B + sin(th) * N;
  vec3 start = spine(u) + dir * bodyRadius(u, th);
  float life = fract(uWormTime * (0.18 + aSeed.z * 0.2) + aSeed.w);
  float t = life * 4.3;
  vec3 p = start + dir * t * (1.5 + aSeed.z * 3.0) + vec3(-t * t * 0.95, -4.9 * t * t, t * 1.4);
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
  float a = (1.0 - smoothstep(0.1, 0.5, d)) * vAlpha;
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
  vec3 center = uOrigin + vec3(cos(ang) * rad, aPuff.z * (8.0 + 90.0 * grow) + sin(uTime * 0.4 + aPuff.w * 9.0) * 2.5 * grow, sin(ang) * rad);
  center.x -= grow * 30.0 * aPuff.z;
  center.y -= max(0.0, center.y - uOrigin.y) * 0.5;
  float size = (22.0 + 48.0 * aPuff.w) * (0.4 + grow);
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
  float a = (1.0 - smoothstep(0.05, 0.5, r)) * smoothstep(0.25, 0.8, n) * uAmount * 0.55;
  vec3 dir = normalize(vWorld - cameraPosition);
  float sun = pow(clamp(dot(dir, uSunDir), 0.0, 1.0), 4.0);
  vec3 col = mix(uFogColor * 0.85, uSunColor * 0.55, sun * 0.7 + n * 0.15);
  gl_FragColor = vec4(col, a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;
