import { NOISE } from "./noise";

/* ───────────────────────────────── Terrain ───────────────────────────────── */

export const terrainVertex = /* glsl */ `
uniform sampler2D uHeightMap;
uniform vec3 uHeightBounds;
uniform vec3 uSunDir;
uniform vec4 uMound;
uniform vec4 uMoundDir;
uniform vec4 uCrater;
uniform float uTremor;
uniform vec2 uTremorCenter;
uniform float uTime;
varying vec3 vWorld;
varying vec3 vNormal;
varying float vShadow;
varying float vDisp;

float sampleHeight(vec2 xz) {
  vec2 uv = (xz - uHeightBounds.xy) / uHeightBounds.z;
  return texture2D(uHeightMap, uv).r;
}

float displacement(vec2 xz) {
  float d = 0.0;
  if (uMound.z > 0.0) {
    vec2 rel = xz - uMound.xy;
    float along = dot(rel, uMoundDir.xy);
    float across = dot(rel, vec2(-uMoundDir.y, uMoundDir.x));
    float r = uMound.w;
    float stretch = along < 0.0 ? uMoundDir.z : 1.0;
    float e = (along * along) / (r * r * stretch * stretch) + (across * across) / (r * r * 0.4);
    d += uMound.z * exp(-e * 2.0);
  }
  if (uCrater.z > 0.0) {
    float dist = length(xz - uCrater.xy);
    float r = uCrater.w;
    float rim = exp(-pow((dist - r) / (r * 0.5), 2.0));
    float pit = exp(-pow(dist / (r * 0.8), 2.0));
    d += uCrater.z * (rim * 0.7 - pit * 1.2);
  }
  if (uTremor > 0.0) {
    float dist = length(xz - uTremorCenter);
    d += uTremor * exp(-dist * 0.01) * 0.22 * sin(dist * 0.8 - uTime * 13.0);
  }
  return d;
}

void main() {
  vec3 p = position;
  vec3 n = normal;
  float d = displacement(p.xz);
  vDisp = d;
  if (abs(d) > 1e-4) {
    float e = 0.8;
    float dx = displacement(p.xz + vec2(e, 0.0)) - d;
    float dz = displacement(p.xz + vec2(0.0, e)) - d;
    n = normalize(n + vec3(-dx / e, 0.0, -dz / e));
    p.y += d;
  }

  float shadow = 1.0;
  #if SHADOW_STEPS > 0
  vec2 sdir = normalize(uSunDir.xz + vec2(1e-5));
  float slope = uSunDir.y / max(length(uSunDir.xz), 1e-3);
  float t = 8.0;
  for (int i = 0; i < SHADOW_STEPS; i++) {
    vec2 q = p.xz + sdir * t;
    float h = sampleHeight(q);
    float ray = p.y + 1.6 + t * slope;
    shadow = min(shadow, clamp(0.5 + 9.0 * (ray - h) / t, 0.0, 1.0));
    t *= STEP_GROWTH;
  }
  #endif
  vShadow = shadow;

  vec4 world = modelMatrix * vec4(p, 1.0);
  vWorld = world.xyz;
  vNormal = normalize(mat3(modelMatrix) * n);
  gl_Position = projectionMatrix * viewMatrix * world;
}
`;

export const ATMOSPHERE_UNIFORMS = /* glsl */ `
uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform vec3 uSkyZenith;
uniform vec3 uSkyHorizon;
uniform vec3 uFogColor;
uniform vec3 uGroundBounce;
uniform float uFogDensity;
uniform float uTime;
uniform float uNight;
uniform float uDust;
`;

export const FOG_FN = /* glsl */ `
vec3 applyAerial(vec3 col, vec3 world, float density) {
  vec3 toFrag = world - cameraPosition;
  float dist = length(toFrag);
  vec3 dir = toFrag / max(dist, 1e-4);
  float amount = 1.0 - exp(-dist * density);
  amount = clamp(pow(amount, 1.12), 0.0, 1.0);
  float sunAmt = pow(clamp(dot(dir, uSunDir), 0.0, 1.0), 6.0);
  vec3 fogCol = mix(uFogColor, uSunColor * 0.7 + uFogColor * 0.45, sunAmt * 0.6);
  return mix(col, fogCol, amount);
}
`;

export const terrainFragment = /* glsl */ `
${ATMOSPHERE_UNIFORMS}
uniform vec3 uSandLit;
uniform vec3 uSandShadow;
uniform vec3 uSandCrest;
uniform vec2 uWind;
uniform float uWindStrength;
varying vec3 vWorld;
varying vec3 vNormal;
varying float vShadow;
varying float vDisp;
${NOISE}
${FOG_FN}

void main() {
  vec3 N = normalize(vNormal);
  vec3 toCam = cameraPosition - vWorld;
  float dist = length(toCam);
  vec3 V = toCam / dist;

  // Wind ripples: asymmetric wave across the wind, absent on steep slip faces.
  #if DETAIL > 0
  float rippleFade = smoothstep(80.0, 5.0, dist) * smoothstep(0.6, 0.88, N.y);
  if (rippleFade > 0.001) {
    float along = dot(vWorld.xz, uWind);
    float warp = snoise(vWorld.xz * 0.11) * 1.3 + snoise(vWorld.xz * 0.41) * 0.35;
    float ph = (along + warp) * 7.0;
    float ds = cos(ph) + 0.7 * cos(2.0 * ph);
    vec3 T = vec3(uWind.x, 0.0, uWind.y);
    N = normalize(N - T * ds * 0.085 * rippleFade);
  }
  #endif

  // Albedo: broad variation, bleached crests, darker troughs.
  float large = fbm2(vWorld.xz * 0.0016, 3);
  vec3 albedo = mix(uSandLit, uSandShadow, clamp(0.45 + large * 0.7, 0.0, 1.0) * 0.4);
  albedo = mix(albedo, uSandCrest, smoothstep(8.0, 46.0, vWorld.y) * 0.35);
  albedo *= mix(0.84, 1.0, smoothstep(-12.0, 14.0, vWorld.y));
  // Disturbed sand (worm displacement) is darker and coarser.
  albedo *= 1.0 - clamp(abs(vDisp) * 0.03, 0.0, 0.28);

  float ndl = dot(N, uSunDir);
  float diff = smoothstep(-0.08, 0.3, ndl) * 0.22 + max(ndl, 0.0) * 0.9;
  diff *= mix(0.1, 1.0, vShadow);
  vec3 sky = mix(uGroundBounce, uSkyZenith, N.y * 0.5 + 0.5);
  vec3 ambient = sky * 0.5;

  float back = pow(clamp(dot(-V, uSunDir), 0.0, 1.0), 5.0);
  float rim = pow(1.0 - clamp(dot(N, V), 0.0, 1.0), 3.0) * back * vShadow;
  vec3 col = albedo * (uSunColor * diff + ambient);
  col += uSunColor * rim * 0.4 * albedo;

  #if DETAIL > 1
  float glintFade = smoothstep(45.0, 2.0, dist);
  if (glintFade > 0.0) {
    vec2 cell = floor(vWorld.xz * 24.0);
    float spark = step(0.982, hash12(cell));
    vec3 H = normalize(uSunDir + V);
    float spec = pow(max(dot(N, H), 0.0), 70.0);
    col += uSunColor * spark * spec * glintFade * 3.0 * vShadow;
  }
  #endif

  // Sand streaming over the surface.
  float drift = fbm2((vWorld.xz - uWind * uTime * 11.0) * 0.055, 3);
  drift = smoothstep(0.2, 0.75, drift) * smoothstep(160.0, 8.0, dist) * uWindStrength;
  col = mix(col, uSandCrest * (uSunColor * 0.55 + ambient), drift * 0.14);

  col = applyAerial(col, vWorld, uFogDensity);
  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;

/* ───────────────────────────────── Sky ───────────────────────────────── */

export const skyVertex = /* glsl */ `
varying vec3 vDir;
void main() {
  vDir = position;
  vec4 world = modelMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * viewMatrix * world;
  gl_Position.z = gl_Position.w;
}
`;

export const skyFragment = /* glsl */ `
${ATMOSPHERE_UNIFORMS}
uniform float uSunSize;
uniform float uSunVisible;
varying vec3 vDir;
${NOISE}

void main() {
  vec3 d = normalize(vDir);
  float h = d.y;
  float hh = max(h, 0.0);
  vec3 col = mix(uSkyHorizon, uSkyZenith, pow(hh, 0.45));
  float haze = exp(-hh * 8.0);
  col = mix(col, uFogColor, haze * 0.7);
  col = mix(col, uFogColor * 0.94, smoothstep(0.0, -0.06, h));

  float cosS = clamp(dot(d, uSunDir), -1.0, 1.0);
  float ang = acos(cosS);
  float glow = 0.07 * exp(-ang * 1.5) + 0.32 * exp(-ang * 6.5) + 0.7 * exp(-ang * 24.0);
  col += uSunColor * glow * (1.0 - uNight * 0.85);

  float disc = 1.0 - smoothstep(uSunSize * 0.965, uSunSize, ang);
  float limb = sqrt(max(1.0 - pow(ang / uSunSize, 2.0), 0.0));
  float extinction = mix(0.45, 1.0, smoothstep(-0.02, 0.16, uSunDir.y));
  vec3 discCol = uSunColor * (2.0 + limb * 1.8) * extinction;
  col = mix(col, discCol, disc * uSunVisible * smoothstep(-0.01, 0.004, h));

  float az = atan(d.z, d.x);
  float streak = fbm2(vec2(az * 7.0 + uTime * 0.005, h * 60.0), 3);
  col += uFogColor * streak * haze * (0.05 + uDust * 0.12);
  col = mix(col, uFogColor, uDust * 0.35 * haze);

  if (uNight > 0.001) {
    vec3 sd = d * 300.0;
    vec3 cell = floor(sd);
    float rnd = hash13(cell);
    vec3 f = fract(sd) - 0.5;
    float star = step(0.982, rnd) * smoothstep(0.2, 0.0, length(f));
    float tw = 0.55 + 0.45 * sin(uTime * (1.5 + rnd * 3.0) + rnd * 80.0);
    float band = exp(-pow(dot(d, normalize(vec3(0.3, 0.55, -0.78))) * 2.4, 2.0));
    float dust = fbm2(vec2(az * 3.0, h * 6.0) * 2.0, 4) * 0.5 + 0.5;
    vec3 stars = vec3(0.92, 0.9, 1.0) * star * tw * (1.2 + band * 1.5);
    stars += vec3(0.32, 0.3, 0.36) * band * dust * 0.09;
    col += stars * uNight * smoothstep(0.0, 0.18, h);
  }

  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;

/* ───────────────────────────────── Mountains / rocks ───────────────────────────────── */

export const rockVertex = /* glsl */ `
varying vec3 vWorld;
varying vec3 vNormal;
void main() {
  vec4 world = modelMatrix * vec4(position, 1.0);
  vWorld = world.xyz;
  vNormal = normalize(mat3(modelMatrix) * normal);
  gl_Position = projectionMatrix * viewMatrix * world;
}
`;

export const rockFragment = /* glsl */ `
${ATMOSPHERE_UNIFORMS}
uniform vec3 uRockColor;
uniform float uAerialBoost;
uniform float uStrata;
varying vec3 vWorld;
varying vec3 vNormal;
${NOISE}
${FOG_FN}

void main() {
  vec3 N = normalize(vNormal);
  // Horizontal sedimentary strata and erosion noise.
  float strata = sin(vWorld.y * uStrata + snoise(vWorld.xz * 0.02) * 2.0) * 0.5 + 0.5;
  float grit = snoise(vWorld * 0.08) * 0.5 + 0.5;
  vec3 albedo = uRockColor * mix(0.78, 1.08, strata) * mix(0.85, 1.05, grit);
  // Sand settling on upward faces.
  albedo = mix(albedo, uRockColor * 1.45, smoothstep(0.65, 0.95, N.y) * 0.6);
  float ndl = max(dot(N, uSunDir), 0.0);
  vec3 sky = mix(uGroundBounce, uSkyZenith, N.y * 0.5 + 0.5);
  vec3 col = albedo * (uSunColor * ndl * 0.9 + sky * 0.45);
  col = applyAerial(col, vWorld, uFogDensity * uAerialBoost);
  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;

/* ───────────────────────────────── Airborne sand ───────────────────────────────── */

export const sandParticlesVertex = /* glsl */ `
uniform float uTime;
uniform vec3 uBox;
uniform vec3 uCenter;
uniform vec2 uWind;
uniform float uWindSpeed;
uniform float uLift;
uniform float uPixelRatio;
uniform float uSize;
attribute vec4 aSeed;
varying float vAlpha;
varying float vSun;
uniform vec3 uSunDir;

void main() {
  vec3 seed = aSeed.xyz;
  float speed = uWindSpeed * (0.6 + aSeed.w * 0.8);
  vec3 drift = vec3(uWind.x, 0.0, uWind.y) * uTime * speed;
  drift.y = sin(uTime * (0.6 + aSeed.w) + aSeed.x * 30.0) * 0.6 + uLift * aSeed.w * 6.0;
  vec3 local = mod(seed * uBox + drift - uCenter + uBox * 0.5, uBox) - uBox * 0.5;
  vec3 world = uCenter + local;
  world.y = uCenter.y + local.y * 0.35 - uBox.y * 0.1;
  vec4 mv = viewMatrix * vec4(world, 1.0);
  gl_Position = projectionMatrix * mv;
  float depth = -mv.z;
  gl_PointSize = uSize * uPixelRatio * (0.6 + aSeed.w) * (30.0 / max(depth, 1.0));
  vec3 dir = normalize(world - cameraPosition);
  vSun = pow(clamp(dot(dir, uSunDir), 0.0, 1.0), 4.0);
  float edge = 1.0 - smoothstep(0.35, 0.5, max(abs(local.x / uBox.x), abs(local.z / uBox.z)));
  vAlpha = edge * smoothstep(0.5, 3.0, depth);
}
`;

export const sandParticlesFragment = /* glsl */ `
uniform vec3 uColor;
uniform vec3 uSunColor;
uniform float uOpacity;
varying float vAlpha;
varying float vSun;
void main() {
  vec2 c = gl_PointCoord - 0.5;
  float d = length(c);
  float a = smoothstep(0.5, 0.0, d);
  vec3 col = uColor * (0.6 + vSun * 2.5) + uSunColor * vSun * 0.6;
  gl_FragColor = vec4(col, a * vAlpha * uOpacity);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;
