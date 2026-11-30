/**
 * Creative Commons image pipeline.
 *
 *   node scripts/fetch-commons.ts [--force] [--verbose]
 *
 * 1. Reads the curated list in `scripts/commons-manifest.ts`.
 * 2. Queries the Wikimedia Commons API for every file and verifies the license
 *    (only Public domain, CC0, CC BY and CC BY-SA are accepted; anything else is skipped).
 * 3. Downloads a large thumbnail into `scripts/.cache/` (re-used on later runs).
 * 4. Crops (portraits 3:4 around the focal point, landscapes 16:9…21:9) and encodes AVIF + WebP
 *    variants into `public/images/commons/` without metadata or colour grading.
 * 5. Writes `src/content/generated/commons.ts`.
 *
 * Re-runnable and idempotent: unchanged assets are not re-encoded, stale outputs are removed.
 */
import { createHash } from "node:crypto";
import { existsSync } from "node:fs";
import { mkdir, readdir, readFile, rename, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import type { CommonsAsset } from "../src/content/types.ts";
import { manifest, type ManifestEntry } from "./commons-manifest.ts";

const ROOT = path.resolve(import.meta.dirname, "..");
const CACHE_DIR = path.join(ROOT, "scripts", ".cache");
const OUT_DIR = path.join(ROOT, "public", "images", "commons");
const GENERATED_FILE = path.join(ROOT, "src", "content", "generated", "commons.ts");
const STATE_FILE = path.join(CACHE_DIR, "state.json");
const PUBLIC_BASE = "/images/commons";

const API = "https://commons.wikimedia.org/w/api.php";
const USER_AGENT = "DuneFanExperience/1.0 (non-commercial fan project; contact: local)";
const REQUEST_GAP_MS = 1200;
const MAX_RETRIES = 5;

const PORTRAIT_ASPECT = 3 / 4;
const PORTRAIT_WIDTHS = [480, 960, 1440];
const LANDSCAPE_WIDTHS = [960, 1600, 2400];
const LANDSCAPE_MIN_ASPECT = 16 / 9;
const LANDSCAPE_MAX_ASPECT = 21 / 9;
/** Portraits keep the face slightly above the vertical centre so head and shoulders fit. */
const PORTRAIT_FOCAL_Y = 0.42;
/** Wikimedia's standard thumbnail steps (other sizes are rounded up by the server and rate-limited harder). */
const STANDARD_THUMB_WIDTHS = [960, 1280, 1920, 3840];
const AVIF_OPTIONS = { quality: 50, effort: 4 } as const;
const WEBP_OPTIONS = { quality: 78, effort: 5 } as const;
/** Bump to force re-encoding when the processing logic changes. */
const PIPELINE_VERSION = 1;

const args = new Set(process.argv.slice(2));
const FORCE = args.has("--force");
const VERBOSE = args.has("--verbose");

/* ───────────────────────────── HTTP ───────────────────────────── */

let lastRequestAt = 0;
const sleep = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

async function politeFetch(url: string): Promise<Response> {
  for (let attempt = 0; ; attempt++) {
    const wait = lastRequestAt + REQUEST_GAP_MS - Date.now();
    if (wait > 0) await sleep(wait);
    lastRequestAt = Date.now();
    const res = await fetch(url, { headers: { "User-Agent": USER_AGENT, "Api-User-Agent": USER_AGENT } });
    if (res.ok) return res;
    if ((res.status === 429 || res.status >= 500) && attempt < MAX_RETRIES) {
      const retryAfter = Number(res.headers.get("retry-after")) || 0;
      const backoff = Math.max(retryAfter * 1000, 3000 * 2 ** attempt);
      console.warn(`  … HTTP ${res.status}, retrying in ${Math.round(backoff / 1000)} s`);
      await res.body?.cancel();
      await sleep(backoff);
      continue;
    }
    throw new Error(`HTTP ${res.status} ${res.statusText} for ${url}`);
  }
}

interface ExtMetadataField {
  value?: unknown;
}

interface ImageInfo {
  url: string;
  descriptionurl?: string;
  width: number;
  height: number;
  mime: string;
  thumburl?: string;
  thumbwidth?: number;
  thumbheight?: number;
  extmetadata?: Record<string, ExtMetadataField | undefined>;
}

interface ApiPage {
  title: string;
  missing?: boolean;
  invalid?: boolean;
  imageinfo?: ImageInfo[];
}

interface ApiResponse {
  query?: {
    pages?: ApiPage[];
    normalized?: { from: string; to: string }[];
    redirects?: { from: string; to: string }[];
  };
  error?: { code: string; info: string };
}

async function apiQuery(params: Record<string, string>): Promise<ApiResponse> {
  const search = new URLSearchParams({
    action: "query",
    format: "json",
    formatversion: "2",
    maxlag: "5",
    ...params,
  });
  for (let attempt = 0; ; attempt++) {
    const res = await politeFetch(`${API}?${search}`);
    const json = (await res.json()) as ApiResponse;
    if (json.error?.code === "maxlag" && attempt < MAX_RETRIES) {
      await sleep(5000);
      continue;
    }
    if (json.error) throw new Error(`Commons API error: ${json.error.code} – ${json.error.info}`);
    return json;
  }
}

/** Fetches image info for many titles (batched by 50), keyed by the requested title. */
async function fetchImageInfo(titles: string[], extra: Record<string, string> = {}): Promise<Map<string, ApiPage>> {
  const result = new Map<string, ApiPage>();
  for (let i = 0; i < titles.length; i += 50) {
    const batch = titles.slice(i, i + 50);
    const json = await apiQuery({
      titles: batch.join("|"),
      redirects: "1",
      prop: "imageinfo",
      iiprop: "url|size|extmetadata|mime",
      iiextmetadatalanguage: "en",
      ...extra,
    });
    const pages = new Map((json.query?.pages ?? []).map((p) => [p.title, p]));
    const normalized = new Map((json.query?.normalized ?? []).map((n) => [n.from, n.to]));
    const redirects = new Map((json.query?.redirects ?? []).map((r) => [r.from, r.to]));
    for (const title of batch) {
      let resolved = normalized.get(title) ?? title;
      resolved = redirects.get(resolved) ?? resolved;
      const page = pages.get(resolved);
      if (page) result.set(title, page);
    }
  }
  return result;
}

/* ───────────────────────────── Metadata helpers ───────────────────────────── */

const NAMED_ENTITIES: Record<string, string> = {
  amp: "&",
  lt: "<",
  gt: ">",
  quot: '"',
  apos: "'",
  nbsp: " ",
  ndash: "–",
  mdash: "—",
  hellip: "…",
};

function decodeEntities(text: string): string {
  return text.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (match, entity: string) => {
    if (entity.startsWith("#")) {
      const hex = entity[1] === "x" || entity[1] === "X";
      const code = Number.parseInt(entity.slice(hex ? 2 : 1), hex ? 16 : 10);
      return Number.isFinite(code) ? String.fromCodePoint(code) : match;
    }
    return NAMED_ENTITIES[entity.toLowerCase()] ?? match;
  });
}

function htmlToText(html: string): string {
  return decodeEntities(html.replace(/<br\s*\/?>/gi, " ").replace(/<[^>]*>/g, ""))
    .replace(/\s+/g, " ")
    .trim();
}

function metaText(info: ImageInfo, key: string): string {
  const value = info.extmetadata?.[key]?.value;
  return value === undefined || value === null ? "" : htmlToText(String(value));
}

function toHttps(url: string): string {
  return url.replace(/^\/\//, "https://").replace(/^http:\/\//, "https://");
}

interface License {
  name: string;
  url: string | null;
}

function evaluateLicense(info: ImageInfo): License | { rejected: string } {
  const shortName = metaText(info, "LicenseShortName");
  const code = metaText(info, "License").toLowerCase();
  const usage = metaText(info, "UsageTerms");
  const licenseUrl = metaText(info, "LicenseUrl");
  const haystack = `${shortName} ${code} ${usage}`.toLowerCase();

  if (!shortName && !code) return { rejected: "missing license" };
  if (metaText(info, "NonFree").toLowerCase() === "true") return { rejected: "marked as non-free" };
  if (/(\bnc\b|non-?commercial|\bnd\b|no-?deriv|fair[ -]?use|non-?free)/.test(haystack)) {
    return { rejected: `restrictive license "${shortName || code}"` };
  }
  if (/\bcc0\b|cc-zero/.test(haystack)) {
    return { name: "CC0", url: licenseUrl ? toHttps(licenseUrl) : "https://creativecommons.org/publicdomain/zero/1.0/" };
  }
  if (/^public domain$/i.test(shortName) || /^pd\b|^pd-/.test(code)) {
    return { name: "Public domain", url: null };
  }
  const cc = /^cc[ -]by(-sa)?[ -](\d\.\d)(?:[ -]([a-z]{2,}))?$/i.exec(shortName);
  if (cc) {
    const sa = Boolean(cc[1]);
    const version = cc[2] ?? "";
    const port = cc[3]?.toLowerCase();
    const name = `CC BY${sa ? "-SA" : ""} ${version}${port ? ` ${port}` : ""}`;
    const url = licenseUrl
      ? toHttps(licenseUrl)
      : `https://creativecommons.org/licenses/${sa ? "by-sa" : "by"}/${version}/${port ? `${port}/` : ""}`;
    return { name, url };
  }
  return { rejected: `unsupported license "${shortName || code}"` };
}

/* ───────────────────────────── Image processing ───────────────────────────── */

interface Box {
  left: number;
  top: number;
  width: number;
  height: number;
}

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

function targetAspect(entry: ManifestEntry, sourceAspect: number): number {
  if (entry.kind === "portrait") return PORTRAIT_ASPECT;
  if (entry.aspect) return entry.aspect;
  return clamp(sourceAspect, LANDSCAPE_MIN_ASPECT, LANDSCAPE_MAX_ASPECT);
}

/** Width of the thumbnail to download so that the crop can feed the largest output width (or the original if smaller). */
function thumbWidthFor(entry: ManifestEntry, original: { width: number; height: number }): number {
  const sourceAspect = original.width / original.height;
  const aspect = targetAspect(entry, sourceAspect);
  const maxOut = Math.max(...(entry.kind === "portrait" ? PORTRAIT_WIDTHS : LANDSCAPE_WIDTHS));
  const needed = Math.ceil(maxOut * Math.max(1, entry.zoom ?? 1) * Math.max(1, sourceAspect / aspect));
  const step = STANDARD_THUMB_WIDTHS.find((w) => w >= needed) ?? original.width;
  return Math.min(original.width, step);
}

function planCrop(entry: ManifestEntry, width: number, height: number): Box {
  const aspect = targetAspect(entry, width / height);
  const zoom = Math.max(1, entry.zoom ?? 1);
  const cropWidth = Math.floor(Math.min(width, height * aspect) / zoom);
  const cropHeight = Math.min(height, Math.round(cropWidth / aspect));
  const [fx, fy] = entry.focal;
  const anchorY = entry.kind === "portrait" ? PORTRAIT_FOCAL_Y : 0.5;
  return {
    left: clamp(Math.round(fx * width - cropWidth / 2), 0, width - cropWidth),
    top: clamp(Math.round(fy * height - cropHeight * anchorY), 0, height - cropHeight),
    width: cropWidth,
    height: cropHeight,
  };
}

function outputWidths(entry: ManifestEntry, cropWidth: number): number[] {
  const candidates = entry.kind === "portrait" ? PORTRAIT_WIDTHS : LANDSCAPE_WIDTHS;
  const fitting = candidates.filter((w) => w <= cropWidth);
  return fitting.length > 0 ? fitting : [cropWidth];
}

const round3 = (n: number) => Math.round(n * 1000) / 1000;

/* ───────────────────────────── Cache & state ───────────────────────────── */

type State = Record<string, { signature: string; width: number; height: number }>;

async function readState(): Promise<State> {
  try {
    return JSON.parse(await readFile(STATE_FILE, "utf8")) as State;
  } catch {
    return {};
  }
}

const EXTENSIONS: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/gif": "gif",
  "image/tiff": "jpg",
};

/** Returns the smallest cached download of `title` that is at least `minWidth` pixels wide. */
async function findCached(hash: string, minWidth: number): Promise<string | undefined> {
  const candidates: { file: string; width: number }[] = [];
  for (const name of await readdir(CACHE_DIR)) {
    if (!name.startsWith(`${hash}-`) || name.endsWith(".part")) continue;
    const file = path.join(CACHE_DIR, name);
    try {
      const meta = await sharp(file).metadata();
      const width = (meta.orientation ?? 1) >= 5 ? meta.height : meta.width;
      if (width !== undefined && width >= minWidth) candidates.push({ file, width });
    } catch {
      await rm(file, { force: true });
    }
  }
  return candidates.sort((a, b) => a.width - b.width)[0]?.file;
}

async function downloadSource(title: string, info: ImageInfo, thumbWidth: number): Promise<string> {
  const hash = createHash("sha1").update(title).digest("hex").slice(0, 12);
  const cached = await findCached(hash, thumbWidth);
  if (cached) return cached;

  let url = info.url;
  let mime = info.mime;
  if (thumbWidth < info.width) {
    const page = (await fetchImageInfo([title], { iiurlwidth: String(thumbWidth) })).get(title);
    const thumb = page?.imageinfo?.[0];
    if (!thumb?.thumburl) throw new Error("no thumbnail URL returned");
    url = thumb.thumburl;
    if (/\.png$/i.test(url)) mime = "image/png";
    else if (/\.jpe?g$/i.test(url)) mime = "image/jpeg";
  }
  const res = await politeFetch(toHttps(url));
  const file = path.join(CACHE_DIR, `${hash}-${thumbWidth}.${EXTENSIONS[mime] ?? "img"}`);
  await writeFile(`${file}.part`, Buffer.from(await res.arrayBuffer()));
  await rename(`${file}.part`, file);
  return file;
}

/* ───────────────────────────── Generated module ───────────────────────────── */

function tsLiteral(value: unknown, indent = ""): string {
  if (value === null) return "null";
  if (typeof value === "string") return JSON.stringify(value);
  if (typeof value === "number" || typeof value === "boolean") return String(value);
  if (Array.isArray(value)) {
    if (value.every((v) => v === null || typeof v !== "object")) return `[${value.map((v) => tsLiteral(v)).join(", ")}]`;
    const inner = indent + "  ";
    return `[\n${value.map((v) => `${inner}${tsLiteral(v, inner)},`).join("\n")}\n${indent}]`;
  }
  if (typeof value === "object") {
    const inner = indent + "  ";
    const lines = Object.entries(value as Record<string, unknown>).map(([key, v]) => {
      const safeKey = /^[A-Za-z_$][\w$]*$/.test(key) ? key : JSON.stringify(key);
      return `${inner}${safeKey}: ${tsLiteral(v, inner)},`;
    });
    return `{\n${lines.join("\n")}\n${indent}}`;
  }
  throw new Error(`Cannot serialise ${typeof value}`);
}

function renderModule(assets: CommonsAsset[]): string {
  const record = Object.fromEntries(assets.map((a) => [a.id, a]));
  return [
    "/**",
    " * AUTO-GENERATED by scripts/fetch-commons.ts — do not edit by hand.",
    " * Source images: Wikimedia Commons (see each entry for author, license and source page).",
    " */",
    'import type { CommonsAsset } from "../types";',
    "",
    `export const commonsAssets: Record<string, CommonsAsset> = ${tsLiteral(record)};`,
    "",
  ].join("\n");
}

/* ───────────────────────────── Main ───────────────────────────── */

async function main(): Promise<void> {
  await mkdir(CACHE_DIR, { recursive: true });
  await mkdir(OUT_DIR, { recursive: true });
  await mkdir(path.dirname(GENERATED_FILE), { recursive: true });

  const ids = new Set<string>();
  for (const entry of manifest) {
    if (ids.has(entry.id)) throw new Error(`Duplicate manifest id "${entry.id}"`);
    ids.add(entry.id);
  }

  const titleOf = (entry: ManifestEntry) => (entry.title.startsWith("File:") ? entry.title : `File:${entry.title}`);
  console.log(`Querying Commons for ${manifest.length} files…`);
  const pages = await fetchImageInfo(manifest.map(titleOf));

  const previousState = await readState();
  const state: State = {};
  const assets: CommonsAsset[] = [];
  const skipped: { id: string; reason: string }[] = [];
  const produced = new Set<string>();

  for (const entry of manifest) {
    const title = titleOf(entry);
    try {
      const page = pages.get(title);
      const info = page?.imageinfo?.[0];
      if (!page || page.missing || page.invalid || !info) throw new Error(`file not found on Commons (${title})`);

      const license = evaluateLicense(info);
      if ("rejected" in license) throw new Error(license.rejected);

      let author = metaText(info, "Artist") || metaText(info, "Credit");
      if (!author) {
        if (license.url !== null && license.name !== "CC0") throw new Error("missing author for an attribution license");
        author = "Unknown author";
      }

      const thumbWidth = thumbWidthFor(entry, info);
      const sourceFile = await downloadSource(page.title, info, thumbWidth);

      const { data, info: raw } = await sharp(sourceFile)
        .rotate()
        .toColourspace("srgb")
        .raw()
        .toBuffer({ resolveWithObject: true });
      const box = planCrop(entry, raw.width, raw.height);
      const widths = outputWidths(entry, box.width);
      const outputs = widths.flatMap((w) => [`${entry.id}-${w}.avif`, `${entry.id}-${w}.webp`]);

      const signature = createHash("sha1")
        .update(JSON.stringify([PIPELINE_VERSION, page.title, thumbWidth, raw.width, raw.height, box, widths, AVIF_OPTIONS, WEBP_OPTIONS]))
        .digest("hex");
      const previous = previousState[entry.id];
      let size: { width: number; height: number };

      if (!FORCE && previous?.signature === signature && outputs.every((f) => existsSync(path.join(OUT_DIR, f)))) {
        size = { width: previous.width, height: previous.height };
      } else {
        size = { width: 0, height: 0 };
        for (const w of widths) {
          const pipeline = sharp(data, { raw: { width: raw.width, height: raw.height, channels: raw.channels } })
            .extract(box)
            .resize({ width: w, kernel: "lanczos3" });
          await pipeline.clone().avif(AVIF_OPTIONS).toFile(path.join(OUT_DIR, `${entry.id}-${w}.avif`));
          const webp = await pipeline.clone().webp(WEBP_OPTIONS).toFile(path.join(OUT_DIR, `${entry.id}-${w}.webp`));
          size = { width: webp.width, height: webp.height };
        }
      }
      state[entry.id] = { signature, ...size };
      outputs.forEach((f) => produced.add(f));

      const [fx, fy] = entry.focal;
      assets.push({
        id: entry.id,
        file: page.title.replace(/^File:/, ""),
        base: `${PUBLIC_BASE}/${entry.id}`,
        widths,
        width: size.width,
        height: size.height,
        author,
        license: license.name,
        licenseUrl: license.url,
        sourceUrl: info.descriptionurl
          ? toHttps(info.descriptionurl)
          : `https://commons.wikimedia.org/wiki/${encodeURIComponent(page.title.replace(/ /g, "_"))}`,
        description: entry.description,
        focal: [
          round3(clamp((fx * raw.width - box.left) / box.width, 0, 1)),
          round3(clamp((fy * raw.height - box.top) / box.height, 0, 1)),
        ],
      });
      console.log(`✓ ${entry.id.padEnd(26)} ${`${size.width}×${size.height}`.padEnd(10)} ${license.name.padEnd(14)} ${author}`);
      if (VERBOSE) {
        console.log(`    source ${info.width}×${info.height}, thumb ${raw.width}×${raw.height}, crop ${JSON.stringify(box)}, widths ${widths.join("/")}`);
        console.log(`    date: ${metaText(info, "DateTimeOriginal")} | ${metaText(info, "ImageDescription").slice(0, 300)}`);
      }
    } catch (error) {
      const reason = error instanceof Error ? error.message : String(error);
      skipped.push({ id: entry.id, reason });
      console.warn(`✗ ${entry.id.padEnd(26)} skipped: ${reason}`);
    }
  }

  // Remove outputs that no longer belong to any asset (renamed ids, dropped widths…).
  for (const file of await readdir(OUT_DIR)) {
    if (/\.(avif|webp)$/.test(file) && !produced.has(file)) await rm(path.join(OUT_DIR, file));
  }

  await writeFile(STATE_FILE, JSON.stringify(state, null, 2));
  const moduleSource = renderModule(assets);
  const current = existsSync(GENERATED_FILE) ? await readFile(GENERATED_FILE, "utf8") : "";
  if (current !== moduleSource) await writeFile(GENERATED_FILE, moduleSource);

  let totalBytes = 0;
  for (const file of await readdir(OUT_DIR)) {
    const buffer = await readFile(path.join(OUT_DIR, file));
    totalBytes += buffer.byteLength;
  }
  console.log(
    `\n${assets.length} assets written, ${skipped.length} skipped. ` +
      `public/images/commons: ${(totalBytes / 1024 / 1024).toFixed(2)} MB.`,
  );
  if (skipped.length > 0) console.log(`Skipped: ${skipped.map((s) => `${s.id} (${s.reason})`).join("; ")}`);
}

await main();
