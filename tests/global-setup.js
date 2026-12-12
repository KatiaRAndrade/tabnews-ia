import { spawn } from "node:child_process";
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

export default async function setup() {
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
