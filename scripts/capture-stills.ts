/**
 * Original stills pipeline.
 *
 *   npm run build && npm start        (in another terminal)
 *   CHROMIUM_PATH=/path/to/chromium node scripts/capture-stills.ts [--url http://localhost:3000]
 *
 * Drives the site's own WebGL scenes in a headless browser, hides the UI, captures each framing
 * and encodes AVIF + WebP variants into `public/images/stills/`, then writes
 * `src/content/generated/stills.ts`. Nothing here uses frames from the films.
 */
import { mkdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { chromium } from "playwright";
import sharp from "sharp";
import type { StillAsset } from "../src/content/types.ts";

const ROOT = path.resolve(import.meta.dirname, "..");
const OUT_DIR = path.join(ROOT, "public", "images", "stills");
const GENERATED = path.join(ROOT, "src", "content", "generated", "stills.ts");
const BASE = process.argv.includes("--url") ? process.argv[process.argv.indexOf("--url") + 1]! : "http://localhost:3000";
const WIDTHS = [960, 1600, 1920];
const SIZE = { width: 1920, height: 1080 };

interface Target {
  id: string;
  description: { es: string; en: string };
  /** Section to scroll to and a vertical offset (px, or fraction of the scene track when < 1). */
  section: string;
  offset?: number;
  /** Optional store actions applied before capture. */
  setup?: string;
  wait?: number;
}

const targets: Target[] = [
  { id: "still-hero", section: "home", offset: 0, description: { es: "El erg al amanecer", en: "The erg at dawn" } },
  { id: "still-worm", section: "sandworm", offset: 0.74, description: { es: "Shai-Hulud emerge", en: "Shai-Hulud emerges" } },
  { id: "still-arrakis", section: "arrakis", offset: 0, description: { es: "Arrakis desde la órbita", en: "Arrakis from orbit" } },
  { id: "still-caladan", section: "arrakis", offset: 0, setup: "s.setPlanet('caladan')", description: { es: "Caladan", en: "Caladan" } },
  { id: "still-giedi", section: "arrakis", offset: 0, setup: "s.setPlanet('giedi-prime')", description: { es: "Giedi Prime", en: "Giedi Prime" } },
  { id: "still-ornithopter", section: "technology", offset: 100, setup: "s.setTech('ornithopter')", description: { es: "Ornitóptero", en: "Ornithopter" } },
  { id: "still-harvester", section: "technology", offset: 100, setup: "s.setTech('harvester')", description: { es: "Cosechadora de especia", en: "Spice harvester" } },
  { id: "still-spice", section: "spice", offset: 0.5, description: { es: "Melange", en: "Melange" } },
  { id: "still-finale", section: "finale", offset: 0.62, description: { es: "Noche sobre Arrakis", en: "Night over Arrakis" } },
];


async function main() {
  const executablePath = process.env.CHROMIUM_PATH;
  const browser = await chromium.launch({
    executablePath,
    args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"],
  });
  const page = await browser.newPage({ viewport: SIZE, deviceScaleFactor: 1 });
  await page.goto(`${BASE}/en?capture=1`);
  await page.waitForFunction(() => (window as unknown as { __dune?: { useExperience: { getState(): { introDone: boolean } } } }).__dune?.useExperience.getState().introDone, null, { timeout: 180000 });
  await page.waitForTimeout(4000);
  await rm(OUT_DIR, { recursive: true, force: true });
  await mkdir(OUT_DIR, { recursive: true });

  const assets: Record<string, StillAsset> = {};
  for (const t of targets) {
    await page.evaluate(
      ([section, offset, setup]) => {
        const w = window as unknown as { __dune: { useExperience: { getState(): Record<string, (...a: unknown[]) => void> } } };
        const s = w.__dune.useExperience.getState();
        void s;
        if (setup) new Function("s", setup)(w.__dune.useExperience.getState());
        const el = document.querySelector<HTMLElement>(`[data-section="${section}"]`)!;
        const track = el.querySelector<HTMLElement>("[data-scene-track]") ?? el;
        const top = track.getBoundingClientRect().top + window.scrollY;
        const y = offset! > 0 && offset! < 1 ? top + offset! * (track.clientHeight - innerHeight) : top + offset!;
        window.scrollTo(0, y);
      },
      [t.section, t.offset ?? 0, t.setup ?? ""] as const,
    );
    await page.waitForTimeout(t.wait ?? 9000);
    // Hide every piece of UI: only the WebGL canvas (and its wrapper) stays visible.
    const hide = await page.addStyleTag({ content: "body > *:not(:has(canvas)){visibility:hidden!important} main,main *,.grain,.vignette{visibility:hidden!important}" });
    await page.waitForTimeout(400);
    const buffer = await page.screenshot({ type: "png" });
    await hide.evaluate((n) => (n as Element).remove());
    for (const width of WIDTHS) {
      const img = sharp(buffer).resize({ width });
      await img.clone().avif({ quality: 55, effort: 4 }).toFile(path.join(OUT_DIR, `${t.id}-${width}.avif`));
      await img.clone().webp({ quality: 78 }).toFile(path.join(OUT_DIR, `${t.id}-${width}.webp`));
    }
    assets[t.id] = { id: t.id, base: `/images/stills/${t.id}`, widths: WIDTHS, width: SIZE.width, height: SIZE.height, description: t.description };
    console.log("captured", t.id);
  }
  await browser.close();

  const body = `/**\n * AUTO-GENERATED by scripts/capture-stills.ts — do not edit by hand.\n * Original frames rendered from this project's own procedural 3D scenes.\n */\nimport type { StillAsset } from "../types";\n\nexport const stillAssets: Record<string, StillAsset> = ${JSON.stringify(assets, null, 2)};\n`;
  await writeFile(GENERATED, body);
  console.log(`wrote ${Object.keys(assets).length} stills`);
}

await main();
