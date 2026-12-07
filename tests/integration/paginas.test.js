import { describe, expect, inject, test } from "vitest";

const endereco = inject("endereco");

describe("GET /", () => {
  test("retorna 200 e mostra a página em construção", async () => {
    const resposta = await fetch(`${endereco}/`);
    const html = await resposta.text();

    expect(resposta.status).toBe(200);
    expect(html).toContain("Em construção");
  });
});

describe("GET em um endereço que não existe", () => {
  test("retorna 404", async () => {
    const resposta = await fetch(`${endereco}/pagina-que-nao-existe`);

    expect(resposta.status).toBe(404);
  });
});
