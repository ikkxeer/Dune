import { defineConfig, devices } from "@playwright/test";

/**
 * Smoke tests run against the production build. Set CHROMIUM_PATH to use a pre-installed Chromium.
 * SwiftShader gives headless runs a software WebGL 2 context.
 */
export default defineConfig({
  testDir: "./tests/e2e",
  timeout: 120_000,
  retries: 0,
  reporter: [["list"]],
  use: {
    baseURL: "http://localhost:3100",
    trace: "off",
    launchOptions: {
      executablePath: process.env.CHROMIUM_PATH || undefined,
      args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"],
    },
  },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"], viewport: { width: 1440, height: 900 } } },
    { name: "mobile", use: { ...devices["Pixel 7"] } },
  ],
  webServer: { command: "npm run build && npx next start -p 3100", url: "http://localhost:3100/en", reuseExistingServer: true, timeout: 240_000 },
});
