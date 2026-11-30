"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { gsap } from "@/animations/gsap";
import { NAV_SECTIONS } from "@/config/sections";
import { useI18n } from "@/i18n/I18nProvider";
import { useExperience } from "@/stores/experience";
import { useSettings } from "@/stores/settings";
import { goToChapter } from "@/services/scroller";
import { Modal } from "@/components/ui/Modal";
import { SoundControl } from "./SoundControl";
import { SpoilerSelector } from "@/components/ui/SpoilerSelector";

/** Full-screen chapter index and experience settings. */
export function Menu() {
  const { lang, dict } = useI18n();
  const open = useExperience((s) => s.menuOpen);
  const setOpen = useExperience((s) => s.setMenuOpen);
  const active = useExperience((s) => s.activeSection);
  const reduced = useSettings((s) => s.reducedEffects);
  const setReduced = useSettings((s) => s.setReducedEffects);
  const panel = useRef<HTMLDivElement>(null);
  const reducedMotion = useExperience((s) => s.reducedMotion);

  useEffect(() => {
    const element = panel.current;
    if (!open || !element || reduced || reducedMotion) return;
    const context = gsap.context(() => {
      gsap.from(element, { opacity: 0, duration: 0.26, ease: "power2.out" });
      gsap.from("[data-menu-item], [data-menu-aside]", {
        y: 12, opacity: 0, stagger: 0.025, duration: 0.36, ease: "cine",
      });
    }, element);
    return () => context.revert();
  }, [open, reduced, reducedMotion]);

  if (!open) return null;

  return (
    <Modal
      id="site-menu"
      aria-label={dict.nav.index}
      onDismiss={() => setOpen(false)}
      className="dune-modal bg-[#0b0908] text-bone"
    >
      <div ref={panel} className="relative min-h-full">
        <div className="pointer-events-none absolute inset-0 tech-grid opacity-[0.35]" aria-hidden />
        <div className="relative mx-auto grid min-h-full max-w-[1800px] gap-10 px-[var(--gutter)] pb-10 pt-[calc(var(--header-h)+1.5rem)] lg:grid-cols-[1.6fr_1fr]">
          <button
            type="button"
            autoFocus
            className="btn-ghost absolute right-[var(--gutter)] top-5 min-h-11 text-bone"
            onClick={() => setOpen(false)}
          >
            {dict.nav.closeMenu} <span aria-hidden>✕</span>
          </button>
          <nav aria-label={dict.nav.index}>
            <p className="t-kicker mb-6 text-sand/70">{dict.nav.index}</p>
            <ol className="group/list">
              {NAV_SECTIONS.map((section) => (
                <li key={section.id} className="mask-line">
                  <div data-menu-item className="will-change-transform">
                    <a
                      href={`#${section.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        setOpen(false);
                        requestAnimationFrame(() => goToChapter(section.id));
                      }}
                      aria-current={active === section.id ? "true" : undefined}
                      className="group/item flex items-baseline gap-4 border-b border-bone/10 py-[0.55vh] transition-opacity duration-500 group-hover/list:opacity-35 hover:!opacity-100 focus-visible:!opacity-100 sm:gap-8"
                      data-cursor="hover"
                    >
                      <span className="t-micro w-8 shrink-0 text-spice">{section.numeral}</span>
                      <span className={`font-display text-[clamp(1.35rem,4.1vh,3.4rem)] uppercase leading-[1.1] tracking-[0.07em] transition-transform duration-700 ease-[var(--ease-cine)] group-hover/item:translate-x-3 ${active === section.id ? "text-sand" : ""}`}>
                        {dict.nav.sections[section.id]}
                      </span>
                      <span className="t-micro ml-auto hidden text-bone/35 sm:inline">{section.coords}</span>
                    </a>
                  </div>
                </li>
              ))}
            </ol>
          </nav>

          <aside className="flex flex-col justify-between gap-10 lg:pt-10">
            <div className="space-y-10">
              <p data-menu-aside className="t-lead max-w-md text-sand">
                {dict.nav.menuQuote}
              </p>
              <div data-menu-aside>
                <SpoilerSelector />
              </div>
              <div data-menu-aside className="flex flex-wrap items-center gap-x-8 gap-y-4">
                <SoundControl />
                <button type="button" className="btn-ghost" aria-pressed={reduced} onClick={() => setReduced(!reduced)}>
                  {dict.nav.effects}: {reduced ? dict.nav.effectsReduced : dict.nav.effectsFull}
                </button>
              </div>
              <div data-menu-aside>
                <Link href={`/${lang}/archive`} className="btn-line" data-cursor="hover">
                  ◆ {dict.nav.archive}
                </Link>
              </div>
            </div>
            <p data-menu-aside className="t-micro max-w-sm text-bone/45">
              {dict.disclaimer.short} · {dict.disclaimer.long}
            </p>
          </aside>
        </div>
      </div>
    </Modal>
  );
}
