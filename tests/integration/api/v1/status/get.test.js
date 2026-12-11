import { describe, expect, inject, test } from "vitest";

const endereco = inject("endereco");

describe("GET /api/v1/status", () => {
  test("retorna 200 com a data atual e os dados do banco", async () => {
    const resposta = await fetch(`${endereco}/api/v1/status`);
    const corpo = await resposta.json();

    expect(resposta.status).toBe(200);

    const dataAtualizacao = new Date(corpo.updated_at).toISOString();
    expect(corpo.updated_at).toBe(dataAtualizacao);

    expect(corpo.dependencies.database.version).toBe("19.0");
    expect(corpo.dependencies.database.max_connections).toBe(100);
    expect(corpo.dependencies.database.opened_connections).toBe(1);
  });
});

describe("GET /api/v1/status sem expect", () => {
  test("acessa a rota sem verificar nada", async () => {
    await fetch(`${endereco}/api/v1/status`);
  });
});
