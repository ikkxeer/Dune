import { expect, test } from "@playwright/test";

const sections = [
  "home", "universe", "arrakis", "characters", "houses", "technology",
  "sandworm", "spice", "films", "timeline", "gallery", "finale",
];

test("locale negotiation, alternate URLs and localized 404", async ({ request }) => {
  const redirect = await request.get("/archive?ref=qa", {
    headers: { "Accept-Language": "es;q=0, en-GB;q=0.8" },
    maxRedirects: 0,
  });
  expect(redirect.status()).toBe(307);
  expect(redirect.headers().location).toContain("/en/archive?ref=qa");
  expect(redirect.headers().vary).toContain("Accept-Language");

  const archive = await request.get("/en/archive");
  const html = await archive.text();
  expect(html).toMatch(/rel="canonical"[^>]+\/en\/archive/);
  expect(html).toMatch(/hrefLang="es-ES"[^>]+\/es\/archive/i);
  expect(html).toMatch(/property="og:url"[^>]+\/en\/archive/);
  const card = await request.get("/images/dune-share.jpg");
  expect(card.headers()["content-type"]).toContain("image/jpeg");

  const missing = await request.get("/en/missing-chapter");
  expect(missing.status()).toBe(404);
  expect(await missing.text()).toContain('<html lang="en"');
  expect((await request.get("/fr")).status()).toBe(404);
});

test("the index restores focus and opens a shareable chapter", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/en");
  const open = page.getByRole("button", { name: "Open the index" });
  await open.click();
  const index = page.getByRole("dialog");
  await expect(index.getByRole("button", { name: "Close the index" })).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(index).toHaveCount(0);
  await expect(open).toBeFocused();
  await open.click();
  await index.locator('a[href="#technology"]').click();
  await expect(page).toHaveURL(/#technology$/);
  await expect(page.locator("#technology-title")).toBeFocused();
});

test("mobile reading mode keeps all twelve sections and technical records accessible", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/es");
  await expect(page.locator("html")).toHaveAttribute("data-effects", "reduced");
  await expect(page.locator("main > [data-section]")).toHaveCount(12);
  for (const id of sections) await expect(page.locator("#" + id)).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
  const steps = page.locator("#spice [data-step]");
  const first = await steps.first().boundingBox();
  const second = await steps.nth(1).boundingBox();
  expect(second!.y).toBeGreaterThanOrEqual(first!.y + first!.height);
  await expect(page.locator("#characters [data-poster]").last()).toBeVisible();
  await expect(page.locator("#films [data-film]").last()).toBeVisible();
  await page.locator("#technology").getByRole("button", { name: /cosechadora/i }).first().click();
  await expect(page.locator("#technology h3")).toContainText(/cosechadora/i);
});

test("opening and paging through the gallery keeps focus inside the lightbox", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/en#gallery");
  const thumbnail = page.locator("#gallery figure button").first();
  await thumbnail.click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  const initial = await dialog.getAttribute("aria-label");
  await page.keyboard.press("ArrowRight");
  await expect(dialog).not.toHaveAttribute("aria-label", initial!);
  await page.keyboard.press("Escape");
  await expect(thumbnail).toBeFocused();
});

test("discoveries survive language changes and corrupted storage is recoverable", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.addInitScript(() => {
    if (!localStorage.getItem("dune:secrets")) localStorage.setItem("dune:secrets", '{"unknown":true}');
  });
  await page.goto("/es");
  await expect(page.locator("html")).toHaveAttribute("data-effects", "reduced");
  await expect(page.locator("#main")).toHaveAttribute("data-intro-ready", "true");
  await page.keyboard.type("miedo");
  await expect.poll(() => page.evaluate(() => {
    const secrets: unknown = JSON.parse(localStorage.getItem("dune:secrets") ?? "[]");
    return Array.isArray(secrets) && secrets.includes("litany");
  })).toBe(true);
  await page.goto("/en/archive");
  await expect(page.getByRole("status")).toContainText("1 / 8");
  await page.getByRole("button", { name: "Break every seal" }).click();
  await expect(page.getByRole("status")).toContainText("8 / 8");
  await page.reload();
  await expect(page.getByRole("status")).toContainText("8 / 8");
});

test("skip releases the page while WebGL is unavailable", async ({ page }) => {
  await page.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (this: HTMLCanvasElement, type: string, ...args: unknown[]) {
      if (type === "webgl2") return null;
      return Reflect.apply(original, this, [type, ...args]);
    } as typeof original;
  });
  await page.goto("/en");
  await page.getByRole("button", { name: "Skip intro" }).click();
  await expect(page.getByRole("button", { name: "Skip intro" })).toHaveCount(0);
  await expect(page.locator("main h1")).toHaveText(/DUNE/);
  await expect(page.locator('picture img[src*="still-hero"]').first()).toBeVisible();
});

test("the scene canvas falls back after losing its WebGL context", async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "hardwareConcurrency", { value: 2 });
  });
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (/THREE[. ](?:Material|WebGLProgram)/.test(message.text())) errors.push(message.text());
  });
  await page.goto("/en#home");
  const canvas = page.locator("canvas").first();
  await expect(canvas).toBeVisible({ timeout: 35000 });
  await expect.poll(() => canvas.evaluate((element: HTMLCanvasElement) => Boolean(element.getContext("webgl2")))).toBe(true);
  await canvas.dispatchEvent("webglcontextlost");
  await expect(canvas).toHaveCount(0);
  await expect(page.locator('picture img[src*="still-hero"]').first()).toBeVisible();
  expect(errors).toEqual([]);
});

test("editorial content and deep links work before JavaScript", async ({ browser, baseURL }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, baseURL });
  try {
    const page = await context.newPage();
    await page.goto("/es");
    await expect(page.locator("main > section")).toHaveCount(12);
    await expect(page.getByRole("button", { name: "Saltar introducción" })).toHaveCount(0);
    await page.locator('a[data-hero-cue]').click();
    await expect(page).toHaveURL(/#universe$/);
    await expect(page.locator("#universe")).toBeInViewport();
  } finally {
    await context.close();
  }
});

test("sound stays off until requested and stops when leaving the experience", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/en");
  await expect(page.locator("#main")).toHaveAttribute("data-intro-ready", "true");
  const sound = page.getByRole("banner").getByRole("button", { name: "Sound", exact: true });
  await expect(sound).toHaveAttribute("aria-pressed", "false");
  await sound.click();
  await expect(sound).toHaveAttribute("aria-pressed", "true");
  await expect(page.getByRole("banner").getByRole("slider", { name: "Volume" })).toBeVisible();
  await page.getByRole("button", { name: "Open the index" }).click();
  await page.getByRole("dialog").getByRole("link", { name: /imperial archive/i }).click();
  await page.getByRole("link", { name: /return to arrakis/i }).click();
  await expect(sound).toHaveAttribute("aria-pressed", "false");
});

test("the supplied film images are available in the film chapters and Chani's portrait", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/es");
  const targets = [
    { section: "#films", name: /Paul Atreides camina de frente/ },
    { section: "#films", name: /Paul atraviesa una sucesión de dunas/ },
    { section: "#characters", name: /Chani aguarda entre las rocas/ },
  ];
  for (const { section, name } of targets) {
    const image = page.locator(section).getByRole("img", { name });
    await image.scrollIntoViewIfNeeded();
    await expect.poll(() => image.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
    expect(await image.evaluate((img: HTMLImageElement) => img.currentSrc)).toContain("/images/film/");
  }
});
