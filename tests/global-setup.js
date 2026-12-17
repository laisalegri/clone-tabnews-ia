import { spawn } from "node:child_process";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { parseEnv } from "node:util";

const require = createRequire(import.meta.url);

const PORTA = 3100;
const ENDERECO = `http://localhost:${PORTA}`;
const TEMPO_LIMITE_MS = 30_000;

async function aguardarServidor() {
  const limite = Date.now() + TEMPO_LIMITE_MS;

  while (Date.now() < limite) {
    try {
      await fetch(ENDERECO);
      return;
    } catch {
      await new Promise((resolver) => setTimeout(resolver, 250));
    }
  }

  throw new Error(`O servidor não respondeu em ${TEMPO_LIMITE_MS / 1000}s.`);
}

// Sobe o build de produção antes dos testes e desliga o servidor no fim.
export default async function setup({ provide }) {
  const servidor = spawn(
    process.execPath,
    [require.resolve("next/dist/bin/next"), "start", "-p", String(PORTA)],
    {
      stdio: "inherit",
      // O `next start` roda em modo produção e não lê o .env.development.
      env: {
        ...parseEnv(readFileSync(".env.development", "utf8")),
        ...process.env,
      },
    },
  );

  const falhaAoIniciar = new Promise((_, rejeitar) => {
    servidor.once("exit", (codigo) =>
      rejeitar(new Error(`O servidor encerrou com código ${codigo}.`)),
    );
  });

  try {
    await Promise.race([aguardarServidor(), falhaAoIniciar]);
  } catch (erro) {
    servidor.kill();
    throw erro;
  }

  provide("endereco", ENDERECO);

  return async function teardown() {
    if (servidor.exitCode !== null) return;

    const encerrado = new Promise((resolver) =>
      servidor.once("exit", resolver),
    );
    servidor.kill("SIGTERM");
    await encerrado;
  };
}
