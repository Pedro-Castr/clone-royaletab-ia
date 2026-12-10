import { describe, expect, inject, test } from "vitest";
import { query } from "@/infra/database";

const url = inject("url");

describe("GET /api/v1/status", () => {
  test("retorna 200 com a data atual e o estado do banco de dados", async () => {
    const resposta = await fetch(`${url}/api/v1/status`);
    expect(resposta.status).toBe(200);

    const corpo = await resposta.json();

    const updatedAt = new Date(corpo.updated_at);
    expect(corpo.updated_at).toBe(updatedAt.toISOString());
    expect(Math.abs(Date.now() - updatedAt)).toBeLessThan(10_000);

    // Compara com o que o banco de verdade informa.
    const { rows } = await query(
      "SELECT current_setting('server_version') AS version, current_setting('max_connections')::int AS max_connections;",
    );

    expect(corpo.dependencies.database).toEqual({
      version: "19.0",
      max_connections: rows[0].max_connections,
      opened_connections: 1,
    });
    expect(rows[0].version).toBe("19.0");
  });

  // ERRO PROPOSITAL: teste sem nenhum expect.
  test("retorna o status sem verificar nada", async () => {
    await fetch(`${url}/api/v1/status`);
  });
});
