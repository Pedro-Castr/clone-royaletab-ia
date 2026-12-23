import { defineConfig, globalIgnores } from "eslint/config";
import js from "@eslint/js";
import nextVitals from "eslint-config-next/core-web-vitals";
import prettier from "eslint-config-prettier/flat";
import vitest from "@vitest/eslint-plugin";

// Os testes usam o servidor e o banco de dados de verdade (veja o AGENTS.md).
const metodosDeMock = [
  "doMock",
  "fn",
  "hoisted",
  "importMock",
  "mock",
  "mocked",
  "mockObject",
  "setSystemTime",
  "spyOn",
  "stubEnv",
  "stubGlobal",
  "useFakeTimers",
];
const semMocks = Object.fromEntries(
  metodosDeMock.map((metodo) => [
    metodo,
    `vi.${metodo} não é permitido: os testes não usam mocks.`,
  ]),
);

const eslintConfig = defineConfig([
  ...nextVitals,
  // Regras recomendadas do JavaScript.
  {
    files: ["**/*.{js,jsx,mjs,cjs}"],
    plugins: { js },
    extends: ["js/recommended"],
  },
  // Regras recomendadas do Vitest, só nos arquivos de teste.
  {
    files: ["tests/**/*.test.{js,mjs}"],
    ...vitest.configs.recommended,
  },
  // Bloqueia mocks em toda a pasta de testes, inclusive nos arquivos auxiliares.
  {
    files: ["tests/**/*.{js,mjs}"],
    plugins: { vitest },
    rules: { "vitest/no-restricted-vi-methods": ["error", semMocks] },
  },
  // Desativa as regras do ESLint que conflitam com o Prettier.
  prettier,
  // Sobrescreve os ignores padrão do eslint-config-next.
  globalIgnores([
    // Ignores padrão do eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
