import { NOISE, COLOR } from "@/shaders/noise";

export const planetVertex = /* glsl */ `
varying vec3 vObj;
varying vec3 vN;
varying vec3 vW;
void main() {
  vObj = position;
  vN = normalize(mat3(modelMatrix) * normal);
  vec4 w = modelMatrix * vec4(position, 1.0);
  vW = w.xyz;
  gl_Position = projectionMatrix * viewMatrix * w;
}
`;

export const planetFragment = /* glsl */ `
uniform float uType;
uniform float uTime;
uniform float uStorm;
uniform float uRimStrength;
uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform vec3 uRimColor;
varying vec3 vObj;
varying vec3 vN;
varying vec3 vW;
${NOISE}
${COLOR}

float gridLights(vec2 ll, float density, float seed) {
  vec2 g = ll * density;
  vec2 id = floor(g);
  vec2 f = fract(g) - 0.5;
  float h = hash12(id + seed);
  float on = step(0.58, h);
  float box = smoothstep(0.42, 0.18, max(abs(f.x), abs(f.y)));
  return on * box * (0.5 + 0.5 * hash12(id * 1.7 + 3.0));
}

void main() {
  vec3 p = normalize(vObj);
  vec3 n = normalize(vN);
  vec3 V = normalize(cameraPosition - vW);
  vec3 L = normalize(uSunDir);
  float ndl = dot(n, L);
  float lit = smoothstep(-0.14, 0.38, ndl);
  float lat = p.y;
  vec2 ll = vec2(atan(p.z, p.x), asin(clamp(p.y, -1.0, 1.0)));

  vec3 albedo = vec3(0.5);
  vec3 nightGlow = vec3(0.0);
  float spec = 0.0;
  float rimBoost = 1.0;

  if (uType < 0.5) {
    // ARRAKIS — dune seas, dark rock chains, white polar caps, restless dust.
    float large = fbm3(p * 1.7 + 1.0, 5) * 0.5 + 0.5;
    // Dune seas: fine ripples elongated along the wind, modulated by large-scale patches.
    float streak = fbm3(vec3(p.x * 2.2, p.y * 16.0, p.z * 2.2) + large * 1.4, 5) * 0.5 + 0.5;
    float fineRipple = fbm3(vec3(p.x * 6.0, p.y * 55.0, p.z * 6.0), 3) * 0.5 + 0.5;
    float massif = fbm3(p * 3.0 + 9.0, 5) * 0.5 + 0.5;
    vec3 sandA = srgbToLinear(vec3(0.80, 0.55, 0.32));
    vec3 sandB = srgbToLinear(vec3(0.52, 0.30, 0.16));
    vec3 pale = srgbToLinear(vec3(0.88, 0.7, 0.48));
    vec3 rock = srgbToLinear(vec3(0.24, 0.14, 0.1));
    albedo = mix(sandB, sandA, smoothstep(0.25, 0.8, streak));
    albedo = mix(albedo, pale, smoothstep(0.55, 0.85, large) * 0.45);
    albedo *= 0.86 + 0.28 * fineRipple;
    // Rock massifs and the Shield Wall: broad dark masses with soft edges.
    float rockMask = smoothstep(0.58, 0.7, massif) * smoothstep(0.3, 0.65, large + p.y * 0.25);
    albedo = mix(albedo, rock * (0.7 + 0.6 * fineRipple), rockMask * 0.88);
    float cap = smoothstep(0.86 + snoise(p * 6.0) * 0.035, 0.95, abs(lat));
    albedo = mix(albedo, srgbToLinear(vec3(0.93, 0.9, 0.84)), cap * 0.9);
    float storm = fbm3(vec3(p.x * 3.0 + uTime * 0.03, p.y * 8.0, p.z * 3.0 - uTime * 0.02), 5) * 0.5 + 0.5;
    float stormMask = smoothstep(0.66 - uStorm * 0.22, 0.88, storm) * (0.28 + uStorm * 0.6);
    albedo = mix(albedo, srgbToLinear(vec3(0.86, 0.66, 0.46)), stormMask);
    nightGlow = vec3(0.0);
  } else if (uType < 1.5) {
    // CALADAN — a cold green-blue ocean world under heavy cloud.
    float land = fbm3(p * 2.4 + 7.0, 5) * 0.5 + 0.5;
    float isLand = smoothstep(0.545, 0.565, land);
    float depth = smoothstep(0.25, 0.56, land);
    vec3 deep = srgbToLinear(vec3(0.02, 0.1, 0.16));
    vec3 shallow = srgbToLinear(vec3(0.08, 0.34, 0.4));
    vec3 ocean = mix(deep, shallow, depth);
    vec3 green = mix(srgbToLinear(vec3(0.1, 0.22, 0.13)), srgbToLinear(vec3(0.3, 0.35, 0.22)), fbm3(p * 9.0, 3) * 0.5 + 0.5);
    green = mix(green, srgbToLinear(vec3(0.55, 0.57, 0.56)), smoothstep(0.72, 0.9, land + abs(lat) * 0.18));
    albedo = mix(ocean, green, isLand);
    float cl = fbm3(p * 3.1 + vec3(uTime * 0.012, 0.0, uTime * 0.006), 5) * 0.5 + 0.5;
    float cloud = smoothstep(0.52, 0.8, cl + abs(lat) * 0.1);
    albedo = mix(albedo, srgbToLinear(vec3(0.88, 0.92, 0.95)), cloud * 0.88);
    vec3 R = reflect(-L, n);
    spec = (1.0 - isLand) * (1.0 - cloud) * pow(max(dot(R, V), 0.0), 70.0) * 1.4;
    float polar = smoothstep(0.84, 0.95, abs(lat));
    albedo = mix(albedo, vec3(0.8, 0.85, 0.9), polar * 0.8);
    nightGlow = vec3(1.0, 0.78, 0.45) * smoothstep(0.74, 0.8, fbm3(p * 38.0, 2) * 0.5 + 0.5) * isLand * (1.0 - cloud) * 0.22;
  } else if (uType < 2.5) {
    // GIEDI PRIME — near-monochrome soot, geometric industrial grid, smoke bands.
    float soot = fbm3(p * 3.0, 5) * 0.5 + 0.5;
    float smoke = fbm3(vec3(p.x * 2.0 + uTime * 0.01, p.y * 15.0, p.z * 2.0), 4) * 0.5 + 0.5;
    vec2 gp = ll * vec2(26.0, 52.0) / 6.2831;
    vec2 gf = abs(fract(gp) - 0.5);
    float lines = smoothstep(0.47, 0.5, max(gf.x, gf.y));
    float plate = fbm3(p * 14.0, 3) * 0.5 + 0.5;
    float g = mix(0.03, 0.28, soot * 0.7 + plate * 0.3);
    g += lines * 0.1;
    g = mix(g, 0.46, smoothstep(0.62, 0.9, smoke) * 0.55);
    albedo = vec3(g) * vec3(0.98, 1.0, 1.03);
    float city = gridLights(ll * vec2(26.0, 52.0) / 6.2831, 4.0, 11.0) + gridLights(ll * vec2(26.0, 52.0) / 6.2831, 9.0, 4.0) * 0.6;
    nightGlow = vec3(0.9, 0.95, 1.0) * city * 0.3;
    rimBoost = 0.8;
  } else if (uType < 3.5) {
    // KAITAIN — pearl and gold, an ecumenopolis of light.
    float land = fbm3(p * 2.0 + 3.0, 5) * 0.5 + 0.5;
    float isLand = smoothstep(0.48, 0.5, land);
    vec3 pearl = srgbToLinear(vec3(0.93, 0.89, 0.8));
    vec3 gold = srgbToLinear(vec3(0.88, 0.67, 0.32));
    vec3 sea = srgbToLinear(vec3(0.22, 0.42, 0.52));
    vec3 ground = mix(pearl, gold, fbm3(p * 6.0, 3) * 0.5 + 0.5);
    albedo = mix(sea, ground, isLand);
    float cl = fbm3(p * 4.0 + vec3(uTime * 0.01), 4) * 0.5 + 0.5;
    albedo = mix(albedo, vec3(0.95, 0.94, 0.92), smoothstep(0.6, 0.85, cl) * 0.5);
    vec3 R = reflect(-L, n);
    spec = (1.0 - isLand) * pow(max(dot(R, V), 0.0), 50.0) * 0.8;
    float city = gridLights(ll * vec2(50.0, 100.0) / 6.2831, 3.0, 2.0) + gridLights(ll * vec2(50.0, 100.0) / 6.2831, 7.0, 9.0) * 0.8;
    nightGlow = vec3(1.0, 0.8, 0.42) * city * isLand * 0.55;
  } else {
    // SALUSA SECUNDUS — a scoured, cratered, iron-red wasteland.
    float rock = fbm3(p * 3.0 + 5.0, 6) * 0.5 + 0.5;
    float ridge = ridged3(p * 6.0, 6);
    float pits = 1.0 - abs(snoise(p * 13.0));
    float pits2 = 1.0 - abs(snoise(p * 29.0 + 4.0));
    vec3 iron = srgbToLinear(vec3(0.42, 0.19, 0.12));
    vec3 ash = srgbToLinear(vec3(0.34, 0.31, 0.29));
    albedo = mix(iron, ash, smoothstep(0.35, 0.75, rock));
    albedo *= 0.55 + 0.7 * smoothstep(0.1, 0.9, ridge);
    albedo *= 1.0 - smoothstep(0.82, 0.96, pits) * 0.55 - smoothstep(0.86, 0.97, pits2) * 0.3;
    float haze = fbm3(vec3(p.x * 2.0 + uTime * 0.02, p.y * 9.0, p.z * 2.0), 4) * 0.5 + 0.5;
    albedo = mix(albedo, srgbToLinear(vec3(0.62, 0.3, 0.22)), smoothstep(0.6, 0.85, haze) * 0.3);
    nightGlow = vec3(0.95, 0.28, 0.07) * smoothstep(0.84, 0.97, ridge) * 0.22;
  }

  vec3 col = albedo * (uSunColor * lit + vec3(0.012, 0.014, 0.02));
  col += uSunColor * spec * lit;
  col += nightGlow * (1.0 - lit);

  float fres = pow(1.0 - max(dot(n, V), 0.0), 3.0);
  col += uRimColor * fres * (0.18 + 0.82 * lit) * uRimStrength * rimBoost;

  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;

export const shellVertex = /* glsl */ `
varying vec3 vNv;
varying vec3 vNw;
void main() {
  vNv = normalize(normalMatrix * normal);
  vNw = normalize(mat3(modelMatrix) * normal);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

export const shellFragment = /* glsl */ `
uniform vec3 uSunDir;
uniform vec3 uRimColor;
uniform float uStrength;
varying vec3 vNv;
varying vec3 vNw;
void main() {
  float d = -dot(normalize(vNv), vec3(0.0, 0.0, 1.0));
  float g = smoothstep(0.0, 0.5, d);
  g = pow(g, 2.2);
  float sun = smoothstep(-0.5, 0.6, dot(normalize(vNw), normalize(uSunDir)));
  float a = g * (0.12 + 0.88 * sun) * uStrength;
  gl_FragColor = vec4(uRimColor * a * 1.6, a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;

export const backdropVertex = /* glsl */ `
varying vec3 vDir;
void main() {
  vDir = normalize(position);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

export const backdropFragment = /* glsl */ `
uniform vec3 uBg;
uniform vec3 uGlow;
uniform vec3 uSunDir;
uniform float uTime;
varying vec3 vDir;
${NOISE}
void main() {
  vec3 d = normalize(vDir);
  float s = max(dot(d, normalize(uSunDir)), 0.0);
  float neb = fbm3(d * 2.2 + vec3(0.0, uTime * 0.004, 0.0), 4) * 0.5 + 0.5;
  vec3 col = uBg + uGlow * (pow(s, 3.0) * 0.55 + neb * 0.1 * (0.3 + s));
  float vignette = smoothstep(-0.6, 0.5, d.y) * 0.25;
  col += uGlow * vignette * 0.12;
  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;

export const starVertex = /* glsl */ `
attribute vec4 aStar;
uniform float uTime;
uniform float uPixelRatio;
varying float vA;
varying vec3 vC;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  float tw = 0.75 + 0.25 * sin(uTime * (0.6 + aStar.z * 2.0) + aStar.w * 40.0);
  vA = (0.35 + aStar.x * 0.65) * tw;
  vC = mix(vec3(1.0, 0.86, 0.7), vec3(0.78, 0.86, 1.0), aStar.y);
  gl_PointSize = (1.8 + aStar.x * 3.2) * uPixelRatio;
  gl_Position = projectionMatrix * mv;
}
`;

export const starFragment = /* glsl */ `
varying float vA;
varying vec3 vC;
void main() {
  float d = length(gl_PointCoord - 0.5);
  float a = smoothstep(0.5, 0.0, d) * vA;
  gl_FragColor = vec4(vC * a * 3.0, a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;
