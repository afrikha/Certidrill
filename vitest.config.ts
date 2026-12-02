import { defineConfig } from "vitest/config";
import path from "node:path";

export default defineConfig({
  resolve: {
    alias: { "@": path.resolve(__dirname), "server-only": path.resolve(__dirname, "tests/stubs/empty.ts") },
  },
  test: {
    include: ["tests/unit/**/*.test.ts"],
    environment: "node",
    // Some tests copy a whole certification folder (content/<code>) before
    // loading it: a few seconds on the Windows runners, whose file system is
    // much slower. The default 5 s stays everywhere else.
    testTimeout: process.platform === "win32" ? 30_000 : 5_000,
  },
});
