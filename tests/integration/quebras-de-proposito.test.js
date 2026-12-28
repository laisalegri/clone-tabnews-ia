import { expect, test, vi } from "vitest";

// Quebra 1 (ESLint): mock do banco.
vi.mock("pg");

// Quebra 2 (ESLint): variável não usada.
const variavelNaoUsada = "quebra de propósito";

// Quebra 3 (Vitest): a lista está vazia, então o expect nunca é executado.
test("passa sem executar nenhum expect", () => {
  const itens = [];

  itens.forEach((item) => {
    expect(item).toBe(true);
  });
});
