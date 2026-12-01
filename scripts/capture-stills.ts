import { mkdir, writeFile } from "node:fs/promises";
import { chromium } from "@playwright/test";
import sharp from "sharp";
import { stillAssets } from "../src/content/generated/stills.ts";
import { galleryItems } from "../src/content/gallery.ts";
import type { StillAsset } from "../src/content/types.ts";

const frames = [
  { id: "still-hero", chapter: "home", progress: 0.04 },
  { id: "still-worm", chapter: "sandworm", progress: 0.82 },
  { id: "still-ornithopter", chapter: "technology", progress: 0.23, tech: "ornithopter" },
  { id: "still-arrakis", chapter: "arrakis", progress: 0, planet: "arrakis" },
  { id: "still-harvester", chapter: "technology", progress: 0.23, tech: "harvester" },
  { id: "still-caladan", chapter: "arrakis", progress: 0, planet: "caladan" },
  { id: "still-giedi", chapter: "arrakis", progress: 0, planet: "giedi-prime" },
  { id: "still-spice", chapter: "spice", progress: 0.72 },
  { id: "still-finale", chapter: "finale", progress: 0.89 },
];

const width = 1280;
const height = 800;
const widths = [640, width];
const requested = process.argv.slice(2);
const unknown = requested.filter((id) => !frames.some((frame) => frame.id === id));
if (unknown.length) throw new Error("Unknown still IDs: " + unknown.join(", "));
const selected = requested.length ? frames.filter((frame) => requested.includes(frame.id)) : frames;
const manifest: Record<string, StillAsset> = requested.length ? { ...stillAssets } : {};
const baseURL = process.env.DUNE_CAPTURE_URL ?? "http://localhost:3000";
const browser = await chromium.launch({
  executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE || undefined,
  args: process.env.DUNE_SOFTWARE_WEBGL === "1" ? ["--enable-unsafe-swiftshader", "--use-angle=swiftshader"] : [],
});

const graphicsProblems: string[] = [];
try {
  const page = await browser.newPage({ viewport: { width, height }, reducedMotion: "no-preference" });
  page.on("pageerror", (error) => graphicsProblems.push(error.message));
  page.on("console", (message) => {
    if (/THREE[. ](?:WebGLProgram|WebGLRenderer: Shader Error|Material)/.test(message.text())) graphicsProblems.push(message.text());
  });
  await page.addInitScript((software) => {
    if (software) Object.defineProperty(navigator, "hardwareConcurrency", { value: 2 });
    const getContext = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (this: HTMLCanvasElement, type: string, options?: object) {
      return Reflect.apply(getContext, this, [type, type === "webgl2" ? { ...options, preserveDrawingBuffer: true } : options]);
    } as typeof getContext;
  }, process.env.DUNE_SOFTWARE_WEBGL === "1");
  await page.goto(new URL("/en#home", baseURL).href, { waitUntil: "domcontentloaded" });

  await page.waitForFunction(() => {
    const app = Reflect.get(window, "__dune");
    return app?.useLoading.getState().tasks.shaders === 1 && app.useExperience.getState().introDone;
  }, undefined, { timeout: 90000 });
  const canvas = page.locator("canvas").first();
  await mkdir("public/images/stills", { recursive: true });
  for (const frame of selected) {
    await page.evaluate(({ chapter, progress, planet, tech }) => {
      const app = Reflect.get(window, "__dune");
      const exp = app.useExperience.getState();
      if (planet) exp.setPlanet(planet);
      if (tech) exp.setTech(tech);
      const section = document.getElementById(chapter)!;
      const track = section.querySelector("[data-scene-track]") ?? section;
      const rect = track.getBoundingClientRect();
      scrollTo({ top: scrollY + rect.top + Math.max(0, rect.height - innerHeight) * progress, behavior: "instant" });
      app.runtime.veilPulse = 0;
      app.runtime.veil = 0;
    }, frame);
    // Let the damped camera settle after changing scenes.
    await page.waitForTimeout(1800);
    const url = await canvas.evaluate((element: HTMLCanvasElement) => element.toDataURL("image/png"), { timeout: 30000 });
    if (graphicsProblems.length) throw new Error(graphicsProblems.join("\n"));
    const png = Buffer.from(url.split(",")[1] ?? "", "base64");
    const photo = sharp(png);
    const { width: sourceWidth, height: sourceHeight } = await photo.metadata();
    const imageHeight = Math.round(sourceHeight * width / sourceWidth);
    const stats = await photo.stats();
    if (stats.channels.slice(0, 3).every((channel) => channel.stdev < 2)) throw new Error("Blank frame " + frame.id);

    const base = "/images/stills/" + frame.id;
    await Promise.all(widths.flatMap((size) => {
      const image = photo.clone().resize(size);
      return [
        image.clone().avif({ quality: 49 }).toFile("public" + base + "-" + size + ".avif"),
        image.webp({ quality: 83 }).toFile("public" + base + "-" + size + ".webp"),
      ];
    }));
    const description = galleryItems.find((item) => item.asset.id === frame.id)!.caption;
    manifest[frame.id] = { id: frame.id, base, widths, width, height: imageHeight, description };
    console.log(frame.id);
  }
  await writeFile("src/content/generated/stills.ts", [
    "// Generated by scripts/capture-stills.ts.",
    'import type { StillAsset } from "../types";',
    "",
    "export const stillAssets: Record<string, StillAsset> = " + JSON.stringify(manifest, null, 2) + ";",
    "",
  ].join("\n"));
} finally {
  await browser.close();
}
