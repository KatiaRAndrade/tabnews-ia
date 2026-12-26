import { describe, expect, test, vi } from "vitest";

const variavelNaoUsada = 42;

describe("erros propositais para validar o CI", () => {
  test("usa um mock", () => {
    const funcaoFalsa = vi.fn(() => 1);

    expect(funcaoFalsa()).toBe(1);
  });

  test("tem um expect que nunca é executado", () => {
    [].forEach((item) => {
      expect(item).toBeDefined();
    });
  });
});
