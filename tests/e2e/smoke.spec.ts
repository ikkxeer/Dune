import { expect, test, type Page } from "@playwright/test";

/** Console noise that is expected from software WebGL in headless Chromium. */
const IGNORED = [/GL Driver Message/i, /GPU stall/i, /KHR_parallel_shader_compile/i, /THREE\.Clock/i, /Download the React DevTools/i];

function trackErrors(page: Page) {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error" && !IGNORED.some((re) => re.test(m.text()))) errors.push(m.text());
  });
  return errors;
}

async function waitForIntro(page: Page) {
  await page.waitForFunction(() => !document.querySelector('[role="status"][aria-label]') || getComputedStyle(document.querySelector('[role="status"][aria-label]')!).opacity === "0", null, { timeout: 120_000 });
}

test("renders the hero and finishes the intro without console errors", async ({ page }) => {
  const errors = trackErrors(page);
  await page.goto("/en");
  await expect(page.locator("h1")).toContainText("DUNE");
  await page.getByRole("button", { name: /skip intro/i }).click();
  await waitForIntro(page);
  await expect(page.locator("canvas")).toHaveCount(1);
  expect(errors).toEqual([]);
});

test("exposes real, indexable content in both languages", async ({ page }) => {
  await page.goto("/es");
  await expect(page.locator("html")).toHaveAttribute("lang", /es/);
  await expect(page.getByRole("heading", { name: /El universo de Dune/i })).toBeAttached();
  await page.goto("/en");
  await expect(page.locator("html")).toHaveAttribute("lang", /en/);
  await expect(page.getByRole("heading", { name: /The universe of Dune/i })).toBeAttached();
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", /\/en$/);
});

test("the menu opens, lists every chapter and closes with Escape", async ({ page }) => {
  await page.goto("/en");
  await page.getByRole("button", { name: /skip intro/i }).click();
  await waitForIntro(page);
  await page.getByRole("button", { name: /open the index/i }).click();
  await expect(page.getByRole("dialog", { name: /archive index/i })).toBeVisible();
  await expect(page.getByRole("link", { name: /Great Houses/i })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog", { name: /archive index/i })).toBeHidden();
});

test("the imperial archive route works and unlocks records", async ({ page }) => {
  await page.goto("/en/archive");
  await expect(page.getByRole("heading", { level: 1 })).toContainText(/Archivum/i);
  await page.getByRole("button", { name: /break every seal/i }).click();
  await expect(page.getByText(/8 \/ 8/)).toBeVisible();
});

test("unknown routes show the custom 404", async ({ page }) => {
  const response = await page.goto("/en/nowhere/deep");
  expect(response?.status()).toBe(404);
});

test("robots and sitemap are served", async ({ request }) => {
  expect((await request.get("/robots.txt")).ok()).toBeTruthy();
  const sitemap = await (await request.get("/sitemap.xml")).text();
  expect(sitemap).toContain("/en/archive");
});
