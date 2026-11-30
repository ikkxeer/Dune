"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { CustomEase } from "gsap/CustomEase";

let registered = false;

/**
 * Registers GSAP plugins and the cinematic easing vocabulary once.
 * - `cine`   : long, decelerating — the default for reveals.
 * - `veil`   : symmetric, heavy — curtains, masks and transitions.
 * - `drift`  : soft in-out for ambient motion.
 * - `shutter`: very sharp in, used for montage cuts.
 */
export function setupGsap() {
  if (registered || typeof window === "undefined") return gsap;
  gsap.registerPlugin(ScrollTrigger, SplitText, CustomEase);
  CustomEase.create("cine", "0.16, 1, 0.3, 1");
  CustomEase.create("veil", "0.76, 0, 0.24, 1");
  CustomEase.create("drift", "0.45, 0, 0.55, 1");
  CustomEase.create("shutter", "0.9, 0, 0.1, 1");
  gsap.defaults({ ease: "cine", duration: 1.2 });
  ScrollTrigger.config({ ignoreMobileResize: true });
  registered = true;
  return gsap;
}

export { gsap, ScrollTrigger, SplitText };
