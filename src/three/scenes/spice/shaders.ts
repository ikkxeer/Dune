import { NOISE } from "@/shaders/noise";

export const spiceVertex = /* glsl */ `
attribute vec4 aSeed;
uniform float uTime;
uniform float uGather;
uniform float uRing;
uniform float uBlue;
uniform float uFocus;
uniform float uPixelRatio;
uniform float uSize;
uniform vec3 uMouse;
uniform float uMouseForce;
varying vec3 vColor;
varying float vAlpha;
varying float vSparkle;
${NOISE}

void main() {
  vec3 s = aSeed.xyz * 2.0 - 1.0;
  float t = uTime;

  // Free state: a slow, turbulent cloud of suspended grains.
  vec3 base = s * vec3(70.0, 38.0, 60.0);
  vec3 flow = vec3(
    snoise(base * 0.022 + vec3(t * 0.045, 0.0, 3.0)),
    snoise(base * 0.022 + vec3(7.0, t * 0.04, 1.0)),
    snoise(base * 0.022 + vec3(2.0, 5.0, t * 0.05))
  );
  base += flow * 9.0;

  // Gathered state: the grains compose a luminous sphere — the known universe held in one substance.
  vec3 dir = normalize(s + 0.001);
  float rad = 21.0 + aSeed.w * 3.4 + snoise(dir * 3.0 + t * 0.1) * 1.4;
  float spin = t * 0.08;
  vec3 sphere = vec3(dir.x * cos(spin) - dir.z * sin(spin), dir.y, dir.x * sin(spin) + dir.z * cos(spin)) * rad;

  // The Guild's ring: a thin band of particles around the sphere.
  float ringAngle = aSeed.x * 6.2831853 + t * 0.12;
  vec3 ring = vec3(cos(ringAngle) * 36.0, snoise(vec2(aSeed.y * 9.0, t * 0.2)) * 0.8, sin(ringAngle) * 36.0);
  ring = vec3(ring.x, ring.y + ring.x * 0.18, ring.z);

  float inRing = step(0.9, aSeed.w);
  vec3 target = mix(sphere, ring, inRing * uRing);
  vec3 p = mix(base, target, uGather);

  // Pointer interaction: grains part around the cursor and curl.
  vec3 d = p - uMouse;
  float dist = length(d);
  float k = exp(-dist * dist / 120.0) * uMouseForce;
  vec3 tangent = normalize(cross(d, vec3(0.0, 0.0, 1.0)) + 0.001);
  p += (normalize(d + 0.001) * 7.0 + tangent * 5.0) * k;

  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  float depth = -mv.z;
  float coc = abs(depth - uFocus) * 0.028;

  float tw = pow(sin(t * (1.0 + aSeed.z * 3.0) + aSeed.y * 60.0) * 0.5 + 0.5, 10.0);
  vSparkle = tw * step(0.55, aSeed.z);

  float blueMix = smoothstep(1.0 - uBlue, 1.0 - uBlue + 0.2, aSeed.y);
  vec3 orange = mix(vec3(0.95, 0.34, 0.07), vec3(1.0, 0.56, 0.18), aSeed.x);
  vec3 blue = mix(vec3(0.3, 0.52, 0.85), vec3(0.62, 0.8, 1.0), aSeed.x);
  vColor = mix(orange, blue, clamp(blueMix, 0.0, 1.0));
  vColor *= 0.42 + 0.5 * aSeed.w + vSparkle * 1.5 + k * 1.0;

  vAlpha = (0.3 + aSeed.x * 0.34) / (1.0 + coc * coc * 1.4);
  gl_PointSize = uSize * uPixelRatio * (1.0 + coc * 1.9 + vSparkle * 2.5) * (150.0 / max(depth, 1.0)) * (0.5 + aSeed.w * 0.7);
  gl_Position = projectionMatrix * mv;
}
`;

export const spiceFragment = /* glsl */ `
varying vec3 vColor;
varying float vAlpha;
varying float vSparkle;
void main() {
  vec2 c = gl_PointCoord - 0.5;
  float r = length(c);
  float disc = smoothstep(0.5, 0.05, r);
  float core = exp(-r * r * 18.0);
  float star = (exp(-abs(c.x) * 40.0) + exp(-abs(c.y) * 40.0)) * smoothstep(0.5, 0.0, r) * vSparkle;
  float a = (disc * 0.55 + core * 0.6 + star) * vAlpha;
  if (a < 0.003) discard;
  gl_FragColor = vec4(vColor * a, a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;

export const shaftVertex = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

export const shaftFragment = /* glsl */ `
uniform float uTime;
uniform float uBlue;
uniform float uIntensity;
varying vec2 vUv;
${NOISE}
void main() {
  vec2 uv = vUv - 0.5;
  float ang = atan(uv.y + 0.55, uv.x - 0.15);
  float shafts = snoise(vec2(ang * 9.0, uTime * 0.05)) * 0.5 + 0.5;
  shafts = pow(shafts, 2.4);
  float fall = smoothstep(1.1, 0.0, length(uv - vec2(0.15, 0.55)));
  float haze = fbm2(uv * 3.0 + uTime * 0.02, 4) * 0.5 + 0.5;
  vec3 col = mix(vec3(0.95, 0.42, 0.13), vec3(0.34, 0.55, 0.88), uBlue);
  float a = shafts * fall * (0.35 + haze * 0.5) * uIntensity;
  gl_FragColor = vec4(col * a, a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;
