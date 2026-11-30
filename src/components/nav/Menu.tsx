"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { gsap } from "@/animations/gsap";
import { NAV_SECTIONS } from "@/config/sections";
import { useI18n } from "@/i18n/I18nProvider";
import { useExperience } from "@/stores/experience";
import { useSettings } from "@/stores/settings";
import { scrollToTarget, startScroll, stopScroll } from "@/services/scroller";
import { SoundControl } from "./SoundControl";
import { SpoilerSelector } from "@/components/ui/SpoilerSelector";

/**
 * Full-screen index. Opening it drags a curtain of dust across the screen from the right;
 * the entries then rise out of masks, one by one.
 */
export function Menu() {
  const { lang, dict } = useI18n();
  const open = useExperience((s) => s.menuOpen);
  const setOpen = useExperience((s) => s.setMenuOpen);
  const active = useExperience((s) => s.activeSection);
  const reduced = useSettings((s) => s.reducedEffects);
  const setReduced = useSettings((s) => s.setReducedEffects);
  const root = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const edge = useRef<HTMLDivElement>(null);
  const last = useRef<HTMLElement | null>(null);
  const first = useRef(true);

  useEffect(() => {
    const el = root.current;
    const pan = panel.current;
    if (!el || !pan) return;
    if (first.current) {
      first.current = false;
      gsap.set(pan, { clipPath: "inset(0 0 0 100%)" });
      gsap.set(edge.current, { xPercent: 100 });
      return;
    }
    const items = el.querySelectorAll<HTMLElement>("[data-menu-item]");
    const tl = gsap.timeline();
    if (open) {
      last.current = document.activeElement as HTMLElement | null;
      stopScroll();
      el.removeAttribute("inert");
      tl.set(el, { visibility: "visible" })
        .fromTo(pan, { clipPath: "inset(0 0 0 100%)" }, { clipPath: "inset(0 0 0 0%)", duration: 1.15, ease: "veil" })
        .fromTo(edge.current, { xPercent: 100 }, { xPercent: -8, duration: 1.15, ease: "veil" }, 0)
        .to(edge.current, { opacity: 0, duration: 0.5 }, 0.9)
        .fromTo(items, { yPercent: 110, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 1.1, stagger: 0.045, ease: "cine" }, 0.5)
        .fromTo("[data-menu-aside]", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 1, stagger: 0.08 }, 0.8)
        .add(() => el.querySelector<HTMLElement>("[data-menu-item] a, [data-menu-item] button")?.focus({ preventScroll: true }));
    } else {
      startScroll();
      el.setAttribute("inert", "");
      tl.to(items, { opacity: 0, duration: 0.35, stagger: 0.015 })
        .fromTo(edge.current, { xPercent: -8, opacity: 1 }, { xPercent: -110, duration: 0.9, ease: "veil" }, 0)
        .to(pan, { clipPath: "inset(0 100% 0 0%)", duration: 0.9, ease: "veil" }, 0.05)
        .set(el, { visibility: "hidden" })
        .add(() => last.current?.focus({ preventScroll: true }));
    }
    return () => void tl.kill();
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
      if (e.key === "Tab" && root.current) {
        const focusables = root.current.querySelectorAll<HTMLElement>("a[href], button, input, [tabindex]:not([tabindex='-1'])");
        const list = Array.from(focusables).filter((n) => !n.hasAttribute("disabled"));
        const firstEl = list[0];
        const lastEl = list[list.length - 1];
        if (e.shiftKey && document.activeElement === firstEl) {
          e.preventDefault();
          lastEl?.focus();
        } else if (!e.shiftKey && document.activeElement === lastEl) {
          e.preventDefault();
          firstEl?.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, setOpen]);

  const go = (id: string) => {
    setOpen(false);
    window.setTimeout(() => scrollToTarget(`[data-section="${id}"]`, { duration: 2.6 }), 700);
  };

  return (
    <div
      ref={root}
      id="site-menu"
      role="dialog"
      aria-modal="true"
      aria-label={dict.nav.index}
      inert
      className="fixed inset-0 z-[80] invisible"
    >
      <div ref={panel} className="absolute inset-0 overflow-y-auto bg-[#0b0908] text-bone" data-lenis-prevent>
        <div className="pointer-events-none absolute inset-0 tech-grid opacity-[0.35]" aria-hidden />
        <div className="relative mx-auto grid min-h-full max-w-[1800px] gap-10 px-[var(--gutter)] pb-10 pt-[calc(var(--header-h)+1.5rem)] lg:grid-cols-[1.6fr_1fr]">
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
                        go(section.id);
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
      <div ref={edge} className="sand-edge pointer-events-none absolute inset-y-0 left-0 w-[34vw] -translate-x-full" aria-hidden style={{ left: "0" }} />
      <button type="button" className="sr-only" onClick={() => setOpen(false)}>
        {dict.nav.closeMenu}
      </button>
    </div>
  );
}
