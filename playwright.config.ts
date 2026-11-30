import { defineConfig, devices } from "@playwright/test";

const port = 3100;
const baseURL = process.env.DUNE_TEST_URL ?? "http://127.0.0.1:" + port;

export default defineConfig({
  testDir: "./tests",
  workers: 1,
  expect: { timeout: 12000 },
  use: {
    ...devices["Desktop Chrome"],
    baseURL,
    trace: "retain-on-failure",
    launchOptions: {
      executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE || undefined,
      args: ["--enable-unsafe-swiftshader", "--use-angle=swiftshader"],
    },
  },
  webServer: process.env.DUNE_TEST_URL ? undefined : {
    command: "npm run start -- --hostname 127.0.0.1 --port " + port,
    url: baseURL + "/es",
    reuseExistingServer: !process.env.CI,
  },
});
