import { spawn } from "node:child_process";
import database from "../infra/database.js";
import { BASE_URL, PORT } from "./server.js";

const STARTUP_TIMEOUT_MS = 30_000;

async function waitForServer(server) {
  const deadline = Date.now() + STARTUP_TIMEOUT_MS;

  while (Date.now() < deadline) {
    if (server.exitCode !== null) {
      throw new Error(
        `O servidor encerrou antes de ficar pronto (código ${server.exitCode}). Rodou o build antes?`,
      );
    }

    try {
      await fetch(BASE_URL);
      return;
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 250));
    }
  }

  throw new Error(`O servidor não respondeu em ${STARTUP_TIMEOUT_MS / 1000}s.`);
}

async function waitForDatabase() {
  const deadline = Date.now() + STARTUP_TIMEOUT_MS;

  while (true) {
    try {
      await database.query("SELECT 1;");
      return;
    } catch (error) {
      if (Date.now() >= deadline) {
        throw new Error(
          `O banco de dados não respondeu em ${STARTUP_TIMEOUT_MS / 1000}s. Rodou \`npm run services:up\`?`,
          { cause: error },
        );
      }
      await new Promise((resolve) => setTimeout(resolve, 250));
    }
  }
}

export default async function setup() {
  await waitForDatabase();

  // Chama o binário do Next direto (sem `npm run`), para que o sinal de
  // encerramento chegue ao servidor e não a um processo intermediário.
  const server = spawn(
    "node_modules/.bin/next",
    ["start", "-p", String(PORT)],
    {
      stdio: ["ignore", "inherit", "inherit"],
    },
  );

  const stop = () => {
    if (server.exitCode === null) server.kill("SIGTERM");
  };

  try {
    await waitForServer(server);
  } catch (error) {
    stop();
    throw error;
  }

  return async () => {
    if (server.exitCode !== null) return;
    const exited = new Promise((resolve) => server.once("exit", resolve));
    stop();
    await exited;
  };
}
