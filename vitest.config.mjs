import { readFileSync } from "node:fs";
import { parseEnv } from "node:util";
import { defineConfig } from "vitest/config";

// O `next start` só carrega o .env.development no modo dev. Aqui as credenciais do banco
// local entram no ambiente, que é herdado pelo servidor de teste e pelos próprios testes.
const variaveis = parseEnv(readFileSync(".env.development", "utf8"));
Object.assign(process.env, variaveis);

export default defineConfig({
  resolve: {
    alias: { "@": import.meta.dirname },
  },
  test: {
    env: variaveis,
    globalSetup: "./tests/servidor.mjs",
  },
});
