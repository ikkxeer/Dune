import { gsap, ScrollTrigger, SplitText } from "./gsap";

/**
 * Text reveal vocabulary shared by every section. Lines are clipped by masks and rise
 * into place — never a plain fade-in.
 */
export function revealLines(
  el: Element,
  { start = "top 85%", stagger = 0.09, duration = 1.35, delay = 0, scrub = false, trigger }: { start?: string; stagger?: number; duration?: number; delay?: number; scrub?: boolean; trigger?: Element } = {},
) {
  SplitText.create(el, {
    type: "lines",
    mask: "lines",
    autoSplit: true,
    linesClass: "split-line",
    onSplit: (self) =>
      gsap.from(self.lines, {
        yPercent: 112,
        duration,
        delay,
        stagger,
        ease: "cine",
        scrollTrigger: scrub ? { trigger: trigger ?? el, start, end: "bottom 45%", scrub: 0.6 } : { trigger: trigger ?? el, start, toggleActions: "play none none none" },
      }),
  });
}

/** Words light up one by one as the reader scrolls (used for large statements). */
export function scrubWords(el: Element, { start = "top 78%", end = "bottom 40%" }: { start?: string; end?: string } = {}) {
  SplitText.create(el, {
    type: "words",
    autoSplit: true,
    onSplit: (self) =>
      gsap.fromTo(
        self.words,
        { opacity: 0.12 },
        { opacity: 1, ease: "none", stagger: 0.1, scrollTrigger: { trigger: el, start, end, scrub: 0.5 } },
      ),
  });
}

/** Clip-path unveil used for photographs: they surface from below the baseline of their frame. */
export function revealImage(frame: Element, img: Element | null, { from = "bottom", start = "top 85%" }: { from?: "bottom" | "left" | "right" | "top"; start?: string } = {}) {
  const hidden = { bottom: "inset(100% 0% 0% 0%)", top: "inset(0% 0% 100% 0%)", left: "inset(0% 100% 0% 0%)", right: "inset(0% 0% 0% 100%)" }[from];
  gsap.fromTo(frame, { clipPath: hidden }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.8, ease: "veil", scrollTrigger: { trigger: frame, start, toggleActions: "play none none none" } });
  if (img) gsap.fromTo(img, { scale: 1.35 }, { scale: 1, duration: 2.4, ease: "cine", scrollTrigger: { trigger: frame, start, toggleActions: "play none none none" } });
}

/** Subtle depth: an element drifts against the scroll. */
export function parallax(el: Element, amount: number, trigger?: Element) {
  gsap.fromTo(el, { y: -amount }, { y: amount, ease: "none", scrollTrigger: { trigger: trigger ?? el, start: "top bottom", end: "bottom top", scrub: true } });
}

export { ScrollTrigger };
