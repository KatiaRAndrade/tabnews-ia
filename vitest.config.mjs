import { defineConfig } from "vitest/config";

// O `next start` só lê o `.env.production`. Carregamos o `.env.development`
// aqui para que os testes e o servidor (que herda este ambiente) usem o
// banco local.
process.loadEnvFile(".env.development");

export default defineConfig({
  test: {
    include: ["tests/**/*.test.js"],
    // Falha o teste que termina sem executar nenhum `expect`.
    expect: { requireAssertions: true },
    // Espera o banco, sobe o `next start` antes dos testes e o desliga no final.
    globalSetup: ["./tests/global-setup.js"],
  },
});
