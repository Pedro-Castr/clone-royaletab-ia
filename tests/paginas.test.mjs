import { describe, expect, inject, test } from "vitest";

const url = inject("url");

describe("páginas", () => {
  test("a home retorna 200 e mostra que está em construção", async () => {
    const resposta = await fetch(url);

    expect(resposta.status).toBe(200);
    expect(await resposta.text()).toMatch(/em construção/i);
  });

  test("um endereço que não existe retorna 404", async () => {
    const resposta = await fetch(`${url}/endereco-que-nao-existe`);

    expect(resposta.status).toBe(404);
  });
});
