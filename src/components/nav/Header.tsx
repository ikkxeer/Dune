"use client";

import { SunMark } from "@/components/ui/Wordmark";
import { Magnetic } from "@/components/ui/Magnetic";
import { SoundControl } from "./SoundControl";
import { useI18n } from "@/i18n/I18nProvider";
import { useExperience } from "@/stores/experience";
import { useSettings } from "@/stores/settings";
import { SECTIONS } from "@/config/sections";
import { LOCALES, LOCALE_TAGS } from "@/i18n/config";
import { goToChapter } from "@/services/scroller";

/** Discreet top bar: logo left; chapter indicator, sound, language, effects and the menu on the right. */
export function Header() {
  const { lang, dict } = useI18n();
  const section = useExperience((s) => s.activeSection);
  const ready = useExperience((s) => s.introDone);
  const menuOpen = useExperience((s) => s.menuOpen);
  const setMenuOpen = useExperience((s) => s.setMenuOpen);
  const reduced = useSettings((s) => s.reducedEffects);
  const setReduced = useSettings((s) => s.setReducedEffects);
  const config = SECTIONS.find((s) => s.id === section) ?? SECTIONS[0]!;
  const other = LOCALES.find((l) => l !== lang)!;

  const switchLanguage = () => {
    try {
      document.cookie = `dune:lang=${other}; path=/; max-age=31536000; samesite=lax`;
      sessionStorage.setItem("dune:resume", section);
    } catch {
      /* ignore */
    }
  };

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-[60] flex h-[var(--header-h)] items-center justify-between px-[var(--gutter)] before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:-z-10 before:h-[160%] before:bg-gradient-to-b before:from-void/70 before:via-void/25 before:to-transparent">
      <a
        href={`/${lang}`}
        onClick={(e) => {
          e.preventDefault();
          goToChapter("home");
        }}
        className="pointer-events-auto flex items-center gap-3 text-bone"
        aria-label={"DUNE — " + dict.nav.sections.home}
        data-cursor="hover"
      >
        <SunMark className="h-7 w-7 text-spice" />
        <span className="font-display text-[0.8rem] tracking-[0.5em]">DUNE</span>
      </a>

      <div className="pointer-events-auto hidden items-center gap-3 md:flex" aria-live="polite">
        <span className="t-micro text-spice">{config.numeral}</span>
        <span className="h-px w-8 bg-bone/30" aria-hidden />
        <span className="t-micro text-bone">{dict.nav.sections[section]}</span>
        <span className="t-micro hidden text-bone/40 xl:inline">· {config.coords}</span>
      </div>

      <div className="pointer-events-auto flex min-w-0 items-center gap-2 sm:gap-6">
        <SoundControl compact />
        <a
          href={`/${other}`}
          hrefLang={LOCALE_TAGS[other].html}
          lang={LOCALE_TAGS[other].html}
          onClick={switchLanguage}
          className="btn-ghost min-h-11 min-w-9"
          aria-label={dict.nav.switchTo}
          title={dict.nav.switchTo}
          data-cursor="hover"
        >
          {LOCALE_TAGS[other].short}
        </a>
        <button
          type="button"
          className="btn-ghost hidden lg:inline-flex"
          aria-pressed={reduced}
          onClick={() => setReduced(!reduced)}
          title={dict.nav.reduceEffects}
          aria-label={dict.nav.reduceEffects}
        >
          FX·{reduced ? dict.nav.effectsReduced : dict.nav.effectsFull}
        </button>
        <Magnetic>
          <button
            type="button"
            disabled={!ready}
            className="btn-ghost group min-h-11 min-w-9 justify-center gap-3"
            aria-expanded={menuOpen}
            aria-controls={menuOpen ? "site-menu" : undefined}
            aria-haspopup="dialog"
            aria-label={menuOpen ? dict.nav.closeMenu : dict.nav.openMenu}
            onClick={() => setMenuOpen(!menuOpen)}
            data-cursor="hover"
          >
            <span className="hidden sm:inline">{dict.nav.menu}</span>
            <span aria-hidden className="grid w-6 gap-[5px]">
              <span className={`h-px bg-current transition-transform duration-500 ${menuOpen ? "translate-y-[3px] rotate-45" : ""}`} />
              <span className={`h-px bg-current transition-transform duration-500 ${menuOpen ? "-translate-y-[3px] -rotate-45" : "w-2/3 justify-self-end"}`} />
            </span>
          </button>
        </Magnetic>
      </div>
    </header>
  );
}
