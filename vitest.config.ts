import marko from "@marko/vite";
import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    globals: true,
    testTimeout: 60_000,
    hookTimeout: 120_000,
    retry: 2,
    projects: [
      {
        extends: true,
        plugins: [marko()],
        test: {
          name: "browser",
          environment: "jsdom",
          include: ["tests/fixtures/*/test.ts"],
          globalSetup: ["./tests/test-setup.ts"],
        },
      },
      {
        extends: true,
        plugins: [marko()],
        test: {
          name: "server",
          environment: "node",
          include: ["tests/fixtures/*/test.server.ts"],
        },
      },
    ],
  },
});
