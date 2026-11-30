import * as THREE from "three";
import { BlendFunction, Effect } from "postprocessing";

/**
 * Cinematic grade applied after tone mapping:
 * lift/gamma/gain, warm-highlight / cool-shadow split toning, saturation,
 * plus two narrative modes — "spice vision" (blue-within-blue) and a sandstorm tint.
 */
const gradeFragment = /* glsl */ `
uniform float uContrast;
uniform float uSaturation;
uniform vec3 uLift;
uniform vec3 uGain;
uniform vec3 uShadowTint;
uniform vec3 uHighlightTint;
uniform float uVision;
uniform float uStorm;
uniform float uExposure;
uniform float uTime;

float lumaOf(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }

void mainImage(const in vec4 inputColor, const in vec2 uv, out vec4 outputColor) {
  vec3 c = inputColor.rgb * uExposure;
  c = c * uGain + uLift * (1.0 - c);
  float l = lumaOf(c);
  c = mix(vec3(l), c, uSaturation);
  c = (c - 0.5) * uContrast + 0.5;
  float lw = smoothstep(0.0, 1.0, l);
  c *= mix(uShadowTint, uHighlightTint, lw);

  if (uVision > 0.0) {
    vec3 ibad = vec3(0.32, 0.52, 0.78);
    vec3 v = mix(vec3(l) * vec3(0.55, 0.72, 1.0), ibad * (0.35 + l * 1.3), 0.55);
    float pulse = 0.5 + 0.5 * sin(uTime * 1.3 + uv.y * 6.0);
    c = mix(c, v, uVision * (0.75 + 0.1 * pulse));
  }

  if (uStorm > 0.0) {
    vec3 dust = vec3(0.62, 0.46, 0.3);
    c = mix(c, dust * (0.45 + l * 0.7), uStorm * 0.55);
  }

  outputColor = vec4(clamp(c, 0.0, 1.0), inputColor.a);
}
`;

export class GradeEffect extends Effect {
  constructor() {
    super("GradeEffect", gradeFragment, {
      blendFunction: BlendFunction.NORMAL,
      uniforms: new Map<string, THREE.Uniform>([
        ["uContrast", new THREE.Uniform(1.06)],
        ["uSaturation", new THREE.Uniform(0.88)],
        ["uLift", new THREE.Uniform(new THREE.Vector3(0.018, 0.014, 0.012))],
        ["uGain", new THREE.Uniform(new THREE.Vector3(1.0, 0.985, 0.96))],
        ["uShadowTint", new THREE.Uniform(new THREE.Vector3(0.96, 0.98, 1.02))],
        ["uHighlightTint", new THREE.Uniform(new THREE.Vector3(1.03, 1.0, 0.95))],
        ["uVision", new THREE.Uniform(0)],
        ["uStorm", new THREE.Uniform(0)],
        ["uExposure", new THREE.Uniform(1)],
        ["uTime", new THREE.Uniform(0)],
      ]),
    });
  }

  override update(_renderer: THREE.WebGLRenderer, _input: THREE.WebGLRenderTarget, deltaTime?: number) {
    const time = this.uniforms.get("uTime")!;
    time.value += deltaTime ?? 0.016;
  }

  set(name: string, value: number | THREE.Vector3) {
    const uniform = this.uniforms.get(name);
    if (!uniform) return;
    if (value instanceof THREE.Vector3) (uniform.value as THREE.Vector3).copy(value);
    else uniform.value = value;
  }
}

/**
 * Heat shimmer: a screen-space UV distortion concentrated around the horizon line,
 * strongest when looking towards the sun.
 */
const hazeFragment = /* glsl */ `
uniform float uTime;
uniform float uStrength;
uniform float uHorizon;

void mainUv(inout vec2 uv) {
  if (uStrength <= 0.0) return;
  float band = exp(-pow((uv.y - uHorizon) * 9.0, 2.0));
  float w1 = sin(uv.y * 340.0 + uTime * 5.3) * sin(uv.x * 41.0 - uTime * 1.7);
  float w2 = sin(uv.y * 190.0 - uTime * 3.1 + uv.x * 23.0);
  uv.x += (w1 * 0.6 + w2 * 0.4) * 0.0011 * band * uStrength;
  uv.y += w2 * 0.0006 * band * uStrength;
}
`;

export class HeatHazeEffect extends Effect {
  constructor() {
    super("HeatHazeEffect", hazeFragment, {
      blendFunction: BlendFunction.NORMAL,
      uniforms: new Map<string, THREE.Uniform>([
        ["uTime", new THREE.Uniform(0)],
        ["uStrength", new THREE.Uniform(0)],
        ["uHorizon", new THREE.Uniform(0.45)],
      ]),
    });
  }

  override update(_renderer: THREE.WebGLRenderer, _input: THREE.WebGLRenderTarget, deltaTime?: number) {
    this.uniforms.get("uTime")!.value += deltaTime ?? 0.016;
  }
}
