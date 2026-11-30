"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { revealImage, revealLines } from "@/animations/reveal";
import { useBundle } from "@/components/experience/ContentContext";
import { ChapterMark } from "@/components/ui/ChapterMark";
import { Photo } from "@/components/ui/Photo";
import { useGsap } from "@/hooks/useGsap";
import { useIsDesktop } from "@/hooks/useMedia";
import { useI18n } from "@/i18n/I18nProvider";
import { getCommons, getStill } from "@/lib/assets";
import { gsap } from "@/animations/gsap";
import { startScroll, stopScroll } from "@/services/scroller";
import type { GalleryCategory } from "@/content/types";
import type { Bundle } from "@/content/bundle";

type Item = Bundle["gallery"][number];

/** Editorial rhythm: spans, aspect ratios and offsets repeat every eight frames so no two neighbours look alike. */
const LAYOUT = [
  { col: "lg:col-start-1 lg:col-span-7", aspect: "aspect-[16/10]", mt: "" },
  { col: "lg:col-start-9 lg:col-span-4", aspect: "aspect-[3/4]", mt: "lg:mt-[14vh]" },
  { col: "lg:col-start-3 lg:col-span-8", aspect: "aspect-[21/9]", mt: "lg:-mt-[4vh]" },
  { col: "lg:col-start-1 lg:col-span-4", aspect: "aspect-[4/5]", mt: "lg:mt-[6vh]" },
  { col: "lg:col-start-5 lg:col-span-8", aspect: "aspect-[16/9]", mt: "lg:-mt-[12vh]" },
  { col: "lg:col-start-2 lg:col-span-4", aspect: "aspect-square", mt: "lg:mt-[4vh]" },
  { col: "lg:col-start-7 lg:col-span-6", aspect: "aspect-[3/2]", mt: "lg:mt-[10vh]" },
  { col: "lg:col-start-1 lg:col-span-12", aspect: "aspect-[24/8]", mt: "lg:mt-[4vh]" },
] as const;

const CATEGORIES: GalleryCategory[] = ["characters", "planets", "architecture", "technology", "landscapes", "films"];

function resolve(item: Item) {
  if (item.asset.kind === "commons") {
    const a = getCommons(item.asset.id);
    return a ? { photoId: item.asset.id, asset: a, still: false as const } : null;
  }
  const a = getStill(item.asset.id);
  return a ? { photoId: `still:${item.asset.id}`, asset: a, still: true as const } : null;
}

export function Gallery() {
  const { gallery } = useBundle();
  const { dict, lang } = useI18n();
  const desktop = useIsDesktop();
  const [filter, setFilter] = useState<GalleryCategory | "all">("all");
  const [open, setOpen] = useState<number | null>(null);
  const opener = useRef<HTMLElement | null>(null);

  const items = useMemo(
    () => gallery.map((g) => ({ item: g, res: resolve(g) })).filter((x): x is { item: Item; res: NonNullable<ReturnType<typeof resolve>> } => !!x.res && (filter === "all" || x.item.categories.includes(filter))),
    [gallery, filter],
  );

  const root = useGsap<HTMLElement>(
    ({ gsap: g, reduced }, el) => {
      revealLines(el.querySelector("[data-ga-title]")!, { start: "top 90%" });
      if (reduced) return;
      el.querySelectorAll<HTMLElement>("[data-fig]").forEach((fig) => {
        const frame = fig.querySelector("[data-frame]")!;
        revealImage(frame, null, { from: (["bottom", "left", "right", "top"] as const)[Number(fig.dataset.fig) % 4]!, start: "top 88%" });
        const img = fig.querySelector("img");
        if (img) g.fromTo(img, { yPercent: -9, scale: 1.18 }, { yPercent: 9, ease: "none", scrollTrigger: { trigger: fig, start: "top bottom", end: "bottom top", scrub: true } });
        g.from(fig.querySelectorAll("figcaption > *"), { opacity: 0, y: 14, stagger: 0.06, duration: 1, scrollTrigger: { trigger: fig, start: "top 80%" } });
      });
    },
    [filter, desktop],
  );

  /* lightbox */
  useEffect(() => {
    if (open === null) return;
    opener.current = document.activeElement as HTMLElement | null;
    stopScroll();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") setOpen((i) => (i === null ? i : (i + 1) % items.length));
      if (e.key === "ArrowLeft") setOpen((i) => (i === null ? i : (i - 1 + items.length) % items.length));
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      startScroll();
      opener.current?.focus({ preventScroll: true });
    };
  }, [open === null, items.length]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (open === null) return;
    gsap.fromTo("[data-lb-img]", { opacity: 0, scale: 1.04 }, { opacity: 1, scale: 1, duration: 0.8, ease: "cine" });
  }, [open]);

  const current = open !== null ? items[open] : null;

  return (
    <section id="gallery" data-section="gallery" ref={root} aria-labelledby="gallery-title" className="relative z-10 bg-void px-[var(--gutter)] pb-[16vh] pt-[16vh]">
      <ChapterMark numeral="10" kicker={dict.gallery.kicker} coords="ARCHIVUM" className="text-bone/80" />
      <div className="mt-8 grid gap-8 lg:grid-cols-[1.3fr_1fr] lg:items-end">
        <h2 id="gallery-title" data-ga-title className="t-display">
          {dict.gallery.title}
        </h2>
        <p className="t-body max-w-[48ch]">{dict.gallery.intro}</p>
      </div>

      <div role="group" aria-label={dict.gallery.filters} className="sticky top-[var(--header-h)] z-20 -mx-[var(--gutter)] mt-14 flex flex-wrap gap-x-6 gap-y-3 border-y border-bone/10 bg-void/85 px-[var(--gutter)] py-4 backdrop-blur-sm">
        {(["all", ...CATEGORIES] as const).map((c) => (
          <button key={c} type="button" className="btn-ghost" aria-pressed={filter === c} onClick={() => setFilter(c)}>
            <span className={`h-[6px] w-[6px] rotate-45 border ${filter === c ? "border-spice bg-spice" : "border-current"}`} aria-hidden />
            {c === "all" ? dict.gallery.all : dict.gallery.categories[c]}
          </button>
        ))}
        <span className="t-micro ml-auto text-bone/40">
          {String(items.length).padStart(2, "0")} / {String(gallery.length).padStart(2, "0")}
        </span>
      </div>

      <div key={filter} className="mt-16 grid gap-x-6 gap-y-16 lg:grid-cols-12">
        {items.map(({ item, res }, i) => {
          const l = LAYOUT[i % LAYOUT.length]!;
          return (
            <figure key={item.id} data-fig={i} className={`${l.col} ${l.mt} relative`}>
              <button type="button" className="group relative block w-full text-left" onClick={() => setOpen(i)} aria-label={`${dict.gallery.open}: ${item.title}`} data-cursor="open">
                <div data-frame className={`relative w-full overflow-hidden bg-[#14100c] ${l.aspect}`}>
                  <div className={`absolute inset-0 ${res.still ? "" : "graded"}`}>
                    <Photo id={res.photoId} alt={item.caption} sizes={desktop ? "(min-width:1024px) 60vw, 100vw" : "100vw"} imgClassName="absolute inset-0 h-[118%] w-full -top-[9%] object-cover transition-transform duration-[1400ms] ease-[var(--ease-cine)] group-hover:scale-[1.04]" />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent opacity-80" aria-hidden />
                  <span className="t-micro absolute left-3 top-3 text-bone/80">{String(i + 1).padStart(2, "0")}</span>
                  {res.still ? <span className="t-micro absolute right-3 top-3 border border-spice/70 px-2 py-0.5 text-[0.5rem] text-spice">{dict.gallery.still}</span> : null}
                </div>
              </button>
              <figcaption className="mt-3 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                <span className="t-heading !text-[0.8rem]">{item.title}</span>
                <span className="t-micro text-bone/45">{item.categories.map((c) => dict.gallery.categories[c]).join(" · ")}</span>
                <span className="w-full max-w-[60ch] text-[0.8rem] leading-snug text-bone/55">{item.caption}</span>
              </figcaption>
            </figure>
          );
        })}
      </div>

      {current ? (
        <div role="dialog" aria-modal="true" aria-label={current.item.title} className="fixed inset-0 z-[90] flex flex-col bg-void/97" data-lenis-prevent>
          <div className="flex items-center justify-between px-[var(--gutter)] py-4">
            <p className="t-micro text-sand">
              {String(open! + 1).padStart(2, "0")} {dict.gallery.of} {String(items.length).padStart(2, "0")}
            </p>
            <div className="flex items-center gap-5">
              <button type="button" className="btn-ghost" onClick={() => setOpen((open! - 1 + items.length) % items.length)} aria-label={dict.a11y.previous}>
                ←
              </button>
              <button type="button" className="btn-ghost" onClick={() => setOpen((open! + 1) % items.length)} aria-label={dict.a11y.next}>
                →
              </button>
              <button type="button" className="btn-line !py-2" onClick={() => setOpen(null)} autoFocus>
                {dict.a11y.close} ✕
              </button>
            </div>
          </div>
          <div className="relative min-h-0 flex-1 px-[var(--gutter)]">
            <div data-lb-img className="relative mx-auto h-full w-full max-w-[1800px]">
              <Photo id={current.res.photoId} alt={current.item.caption} sizes="100vw" maxFallback={2400} className="block h-full w-full" imgClassName="h-full w-full object-contain" />
            </div>
          </div>
          <div className="grid gap-4 px-[var(--gutter)] py-5 md:grid-cols-[1fr_auto] md:items-end">
            <div>
              <h3 className="t-heading">{current.item.title}</h3>
              <p className="mt-1 max-w-[70ch] text-sm text-bone/65">{current.item.caption}</p>
            </div>
            <p className="t-micro text-bone/50 md:text-right">
              {"author" in current.res.asset ? (
                <>
                  {dict.gallery.photo}: {current.res.asset.author} ·{" "}
                  {current.res.asset.licenseUrl ? (
                    <a href={current.res.asset.licenseUrl} target="_blank" rel="noopener noreferrer" className="link-underline">
                      {current.res.asset.license}
                    </a>
                  ) : (
                    current.res.asset.license
                  )}{" "}
                  ·{" "}
                  <a href={current.res.asset.sourceUrl} target="_blank" rel="noopener noreferrer" className="link-underline">
                    Wikimedia Commons<span className="sr-only"> {dict.a11y.opensInNewTab}</span>
                  </a>
                </>
              ) : (
                dict.gallery.still
              )}
            </p>
          </div>
        </div>
      ) : null}
      <span className="sr-only">{lang}</span>
    </section>
  );
}
