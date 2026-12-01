import { Color, ShaderMaterial, Vector3 } from "three";
import { NOISE } from "@/shaders/noise";

const ARRAKIS_MOONS = [
  { seed: 2.3, tint: "#b9a787", terrain: 0.52, figure: 0 },
  { seed: 11.7, tint: "#adbac9", terrain: 0.86, figure: 1 },
] as const;

const vertexShader = /* glsl */ `
varying vec3 vSurface;
varying vec3 vWorld;
varying vec3 vNormal;

void main() {
  vSurface = normalize(position);
  vec4 world = modelMatrix * vec4(position, 1.0);
  vWorld = world.xyz;
  vNormal = normalize(mat3(modelMatrix) * normal);
  gl_Position = projectionMatrix * viewMatrix * world;
}
`;

const fragmentShader = /* glsl */ `
uniform vec3 uLight;
uniform vec3 uTint;
uniform float uSeed;
uniform float uTerrain;
uniform float uFigure;
uniform float uFade;
varying vec3 vSurface;
varying vec3 vWorld;
varying vec3 vNormal;

${NOISE}

vec3 craterSeed(vec3 cell) {
  vec3 q = vec3(dot(cell, vec3(127.1, 311.7, 74.7)), dot(cell, vec3(269.5, 183.3, 246.1)), dot(cell, vec3(113.5, 271.9, 124.6)));
  return fract(sin(q + uSeed) * 43758.5453);
}

// A depressed bowl, raised ejecta rim and shallow apron. Sample in 3D to avoid seams at the poles.
vec3 impactField(vec3 point) {
  vec3 cell = floor(point);
  vec3 local = fract(point);
  float height = 0.0;
  float ejecta = 0.0;
  float basin = 0.0;
  for (int z = -1; z <= 1; z++) {
    for (int y = -1; y <= 1; y++) {
      for (int x = -1; x <= 1; x++) {
        vec3 offset = vec3(float(x), float(y), float(z));
        vec3 random = craterSeed(cell + offset);
        float radius = mix(0.16, 0.56, random.z * random.z);
        vec3 delta = local - (offset + 0.18 + random * 0.64);
        float d = length(delta) / radius;
        float depression = 1.0 - smoothstep(0.35, 0.92, d);
        float ring = exp(-24.0 * (d - 0.94) * (d - 0.94));
        float apron = 1.0 - smoothstep(0.9, 1.65, d);
        height += radius * (ring * 0.39 - depression * 0.8);
        ejecta = max(ejecta, apron * random.x);
        basin = max(basin, depression);
      }
    }
  }
  return vec3(height, ejecta, basin);
}

float ellipse(vec2 p, vec2 center, vec2 radii) {
  return 1.0 - smoothstep(0.55, 1.6, length((p - center) / radii));
}

void main() {
  vec3 surface = normalize(vSurface);
  vec3 N = normalize(vNormal);
  vec3 V = normalize(cameraPosition - vWorld);
  float continents = snoise(surface * 3.2 + uSeed) * 0.62 + snoise(surface * 9.5 - uSeed) * 0.38;
  float regolith = snoise(surface * 37.0 + uSeed) * 0.5 + snoise(surface * 92.0) * 0.22;
  vec3 impacts = impactField(surface * 6.5 + vec3(2.1, 4.7, 8.3));
  vec3 small = impactField(surface * 17.0 + vec3(5.2, 0.4, 3.1));
  float relief = impacts.x + small.x * 0.32 + regolith * 0.09;

  vec3 dx = dFdx(surface);
  vec3 dy = dFdy(surface);
  // Surface gradients are measured in object space and lifted into the visible tangent frame.
  vec3 wx = normalize(dFdx(vWorld)) * length(dx);
  vec3 wy = normalize(dFdy(vWorld)) * length(dy);
  vec3 r1 = cross(wy, N);
  vec3 r2 = cross(N, wx);
  float det = dot(wx, r1);
  if (abs(det) > 0.0000001) {
    vec3 slope = (dFdx(relief) * r1 + dFdy(relief) * r2) / det;
    N = normalize(N - slope * 0.095);
  }

  float maria = smoothstep(-0.2, 0.48, continents);
  // The Fremen read the muad'dib in a chain of darker basins on the second moon.
  vec2 p = surface.xy + vec2(regolith * 0.09, continents * 0.09);
  float markings = max(ellipse(p, vec2(0.04, -0.13), vec2(0.30, 0.17)), ellipse(p, vec2(-0.24, 0.04), vec2(0.14, 0.10)));
  markings = max(markings, ellipse(p, vec2(-0.29, 0.19), vec2(0.06, 0.16)));
  markings = max(markings, ellipse(p, vec2(0.29, -0.02), vec2(0.18, 0.055)));
  maria = max(maria, markings * smoothstep(0.25, 0.8, surface.z) * uFigure);
  float textureTone = 0.88 - maria * uTerrain * 0.49 - impacts.z * 0.10 + impacts.y * 0.25 + small.y * 0.11 + regolith * 0.26;
  float incident = dot(N, normalize(uLight));
  float phase = smoothstep(-0.075, 0.075, incident);
  float lunarScatter = max(incident, 0.0) / max(max(incident, 0.0) + max(dot(N, V), 0.0), 0.02);
  vec3 direct = uTint * textureTone * phase * (0.25 + lunarScatter * 1.24);
  vec3 reflected = uTint * textureTone * vec3(0.07, 0.09, 0.13);
  gl_FragColor = vec4(direct + reflected, uFade);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;

export function createArrakisMoonMaterial(index: 0 | 1, light: Vector3, fade?: { value: number }) {
  const look = ARRAKIS_MOONS[index];
  return new ShaderMaterial({
    vertexShader,
    fragmentShader,
    uniforms: {
      uLight: { value: light },
      uTint: { value: new Color(look.tint) },
      uSeed: { value: look.seed },
      uTerrain: { value: look.terrain },
      uFigure: { value: look.figure },
      uFade: fade ?? { value: 1 },
    },
    transparent: fade !== undefined,
    depthWrite: fade === undefined,
  });
}
