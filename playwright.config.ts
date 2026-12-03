import {defineConfig} from "@playwright/test";

const baseURL = process.env.TEST_BASE_URL ?? "http://127.0.0.1:3100";

export default defineConfig({
  testDir: "./tests",
  timeout: 75_000,
  use: {baseURL, channel:"chrome", launchOptions:{args:["--no-sandbox"]}, reducedMotion:"reduce"},
  webServer: process.env.TEST_BASE_URL ? undefined : {
    command: "npm run dev -- --hostname 127.0.0.1 --port 3100",
    url: baseURL,
    reuseExistingServer: !process.env.CI,
  },
});
