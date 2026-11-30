"use client";

import { useEffect, useRef } from "react";
import { ScrollTrigger } from "@/animations/gsap";
import { NAV_SECTIONS } from "@/config/sections";
import { useI18n } from "@/i18n/I18nProvider";
import { useExperience } from "@/stores/experience";
import { scrollToTarget } from "@/services/scroller";

/** Vertical journey progress on desktop (with chapter ticks) and a hairline on mobile. */
export function ProgressRail() {
  const { dict } = useI18n();
  const fill = useRef<HTMLDivElement>(null);
  const top = useRef<HTMLDivElement>(null);
  const active = useExperience((s) => s.activeSection);
  const introDone = useExperience((s) => s.introDone);

  useEffect(() => {
    if (!introDone) return;
    const st = ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (self) => {
        if (fill.current) fill.current.style.transform = `scaleY(${self.progress})`;
        if (top.current) top.current.style.transform = `scaleX(${self.progress})`;
      },
    });
    return () => st.kill();
  }, [introDone]);

  return (
    <>
      <div className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-px bg-bone/10 md:hidden" aria-hidden>
        <div ref={top} className="h-full origin-left bg-spice" style={{ transform: "scaleX(0)" }} />
      </div>
      <nav aria-label={dict.nav.progress} className="fixed right-[calc(var(--gutter)*0.45)] top-1/2 z-[55] hidden -translate-y-1/2 md:block">
        <div className="relative flex flex-col items-end gap-[14px] py-2">
          <div className="absolute bottom-0 right-[3px] top-0 w-px bg-bone/15" aria-hidden>
            <div ref={fill} className="h-full origin-top bg-spice/80" style={{ transform: "scaleY(0)" }} />
          </div>
          {NAV_SECTIONS.map((section) => {
            const current = section.id === active;
            return (
              <button
                key={section.id}
                type="button"
                aria-label={`${dict.nav.goTo} ${dict.nav.sections[section.id]}`}
                aria-current={current ? "true" : undefined}
                onClick={() => scrollToTarget(`[data-section="${section.id}"]`, { duration: 2.4 })}
                className="group relative flex items-center gap-3 py-[1px]"
              >
                <span className={`t-micro pointer-events-none translate-x-2 whitespace-nowrap opacity-0 transition duration-500 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 ${current ? "text-bone" : "text-bone/70"}`}>
                  {section.numeral} {dict.nav.sections[section.id]}
                </span>
                <span className={`relative z-10 block h-[7px] w-[7px] rotate-45 border transition-all duration-500 ${current ? "scale-125 border-spice bg-spice" : "border-bone/50 bg-void group-hover:border-bone"}`} />
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
}
