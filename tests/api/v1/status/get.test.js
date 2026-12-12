import { describe, expect, test } from "vitest";
import database from "../../../../infra/database.js";
import { BASE_URL } from "../../../server.js";

describe("GET /api/v1/status", () => {
  test("retorna 200 com a data atual e o estado do banco de dados", async () => {
    const response = await fetch(`${BASE_URL}/api/v1/status`);
    const body = await response.json();

    expect(response.status).toBe(200);

    const updatedAt = new Date(body.updated_at);
    expect(body.updated_at).toBe(updatedAt.toISOString());
    expect(Math.abs(Date.now() - updatedAt.getTime())).toBeLessThan(10_000);

    // Compara com o que o banco de verdade responde.
    const versionResult = await database.query("SHOW server_version;");
    const maxConnectionsResult = await database.query("SHOW max_connections;");

    const { version, max_connections, opened_connections } =
      body.dependencies.database;

    expect(version).toBe(versionResult.rows[0].server_version);
    expect(version).toMatch(/^19\./);
    expect(max_connections).toBe(
      Number(maxConnectionsResult.rows[0].max_connections),
    );
    expect(Number.isInteger(opened_connections)).toBe(true);
    expect(opened_connections).toBeGreaterThanOrEqual(1);
    expect(opened_connections).toBeLessThanOrEqual(max_connections);
  });
});

describe("GET /api/v1/status sem asserção", () => {
  test("acessa a rota mas não confere nada", async () => {
    await fetch(`${BASE_URL}/api/v1/status`);
  });
});
