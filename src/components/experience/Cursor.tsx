"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "@/animations/gsap";
import { useExperience } from "@/stores/experience";

/** Custom cursor: a dot plus a ring that grows over interactive elements and can carry a label. */
export function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState("");
  const reduced = useExperience((s) => s.reducedMotion);

  useEffect(() => {
    if (reduced || !window.matchMedia("(pointer: fine)").matches) return;
    const dx = gsap.quickTo(dot.current, "x", { duration: 0.08, ease: "power2.out" });
    const dy = gsap.quickTo(dot.current, "y", { duration: 0.08, ease: "power2.out" });
    const rx = gsap.quickTo(ring.current, "x", { duration: 0.5, ease: "power3.out" });
    const ry = gsap.quickTo(ring.current, "y", { duration: 0.5, ease: "power3.out" });
    const move = (e: PointerEvent) => {
      dx(e.clientX);
      dy(e.clientY);
      rx(e.clientX);
      ry(e.clientY);
      gsap.to([dot.current, ring.current], { opacity: 1, duration: 0.3, overwrite: "auto" });
    };
    const over = (e: PointerEvent) => {
      const target = (e.target as HTMLElement | null)?.closest<HTMLElement>("a, button, [role='button'], summary, input, [data-cursor]");
      const kind = target?.dataset.cursor;
      const interactive = !!target;
      setLabel(kind && kind !== "hover" ? kind : "");
      gsap.to(ring.current, { scale: kind && kind !== "hover" ? 3.2 : interactive ? 1.9 : 1, duration: 0.5, ease: "power3.out", overwrite: "auto" });
      gsap.to(dot.current, { scale: interactive ? 0.4 : 1, duration: 0.3, overwrite: "auto" });
    };
    const leave = () => gsap.to([dot.current, ring.current], { opacity: 0, duration: 0.3 });
    const down = () => gsap.to(ring.current, { scale: 0.7, duration: 0.2, overwrite: "auto" });
    const up = () => gsap.to(ring.current, { scale: 1, duration: 0.4, overwrite: "auto" });
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerover", over, { passive: true });
    window.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);
    document.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerover", over);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
      document.removeEventListener("pointerleave", leave);
    };
  }, [reduced]);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[150] hidden [@media(pointer:fine)]:block">
      <div ref={ring} className="absolute left-0 top-0 -ml-4 -mt-4 grid h-8 w-8 place-items-center rounded-full border border-bone/60 opacity-0 mix-blend-difference">
        {label ? <span className="t-micro whitespace-nowrap text-[0.5rem] text-bone">{label}</span> : null}
      </div>
      <div ref={dot} className="absolute left-0 top-0 -ml-[3px] -mt-[3px] h-[6px] w-[6px] rounded-full bg-spice opacity-0" />
    </div>
  );
}
