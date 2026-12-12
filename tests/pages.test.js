import { describe, expect, test } from "vitest";
import { BASE_URL } from "./server.js";

describe("GET /", () => {
  test("retorna 200 e mostra a página Em Construção", async () => {
    const response = await fetch(BASE_URL);
    const html = await response.text();

    expect(response.status).toBe(200);
    expect(html).toContain("Em Construção");
  });
});

describe("GET em um endereço que não existe", () => {
  test("retorna 404", async () => {
    const response = await fetch(`${BASE_URL}/pagina-que-nao-existe`);

    expect(response.status).toBe(404);
  });
});
