import { defineConfig } from "@playwright/test";

import dotenv from "dotenv";

import { BASE_URL } from "./framework/config/env.js";

dotenv.config({
  path: ".env",
});

export default defineConfig({
  testDir: "./tests",

  fullyParallel: true,

  forbidOnly: !!process.env.CI,

  retries: process.env.CI ? 2 : 1,

  workers: process.env.CI ? 2 : undefined,

  timeout: 30000,

  expect: {
    timeout: 10000,
  },

  globalSetup: "./framework/setup/globalSetup.ts",

  reporter: [
    [
      "html",
      {
        open: "never",
        outputFolder: "playwright-report",
      },
    ],

    ["list"],

    [
      "json",
      {
        outputFile: "test-results/results.json",
      },
    ],
  ],

  outputDir: "test-results/",

  use: {
    baseURL: BASE_URL,

    extraHTTPHeaders: {
      "Content-Type": "application/json",
    },

    ignoreHTTPSErrors: true,

    trace: "retain-on-failure",

    screenshot: "only-on-failure",

    video: "retain-on-failure",
  },
});
