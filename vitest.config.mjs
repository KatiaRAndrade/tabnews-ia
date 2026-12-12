import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: ["tests/**/*.test.js"],
    // Sobe o `next start` antes dos testes e o desliga no final.
    globalSetup: ["./tests/global-setup.js"],
  },
});
