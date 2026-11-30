import { gsap } from "./gsap";
import { runtime } from "@/stores/runtime";

interface VeilOptions {
  /** 0 sand dive, 1 sandstorm, 2 spice dissolve, 3 shadow, 4 fold-space. */
  mode: number;
  /** Veil coverage at the peak (0..1). */
  peak?: number;
  upDuration?: number;
  downDuration?: number;
  /** Runs while the scene is fully covered: swap content here. */
  onPeak: () => void;
  onComplete?: () => void;
}

/** Closes the WebGL veil, swaps the content under it, opens it again. */
export function veilTransition({ mode, peak = 1, upDuration = 0.85, downDuration = 1.5, onPeak, onComplete }: VeilOptions) {
  runtime.veilMode = mode;
  return gsap
    .timeline({ onComplete })
    .to(runtime, { veilPulse: peak, duration: upDuration, ease: "power2.in" })
    .add(onPeak)
    .to(runtime, { veilPulse: 0, duration: downDuration, ease: "power2.out" }, "+=0.12");
}
