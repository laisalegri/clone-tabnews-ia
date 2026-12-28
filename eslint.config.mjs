import { defineConfig, globalIgnores } from "eslint/config";
import js from "@eslint/js";
import nextVitals from "eslint-config-next/core-web-vitals";
import prettier from "eslint-config-prettier/flat";
import vitest from "@vitest/eslint-plugin";

// Os testes acessam o servidor e o banco de verdade (veja o AGENTS.md).
const SEM_MOCKS =
  "Não use mocks: o teste deve acessar o servidor e o banco de verdade.";

const eslintConfig = defineConfig([
  {
    files: ["**/*.{js,jsx,mjs,cjs}"],
    plugins: { js },
    extends: ["js/recommended"],
  },
  ...nextVitals,
  {
    files: ["tests/**"],
    plugins: { vitest },
    extends: ["vitest/recommended"],
    rules: {
      "vitest/no-restricted-vi-methods": [
        "error",
        {
          mock: SEM_MOCKS,
          doMock: SEM_MOCKS,
          importMock: SEM_MOCKS,
          mockObject: SEM_MOCKS,
          fn: SEM_MOCKS,
          spyOn: SEM_MOCKS,
          stubGlobal: SEM_MOCKS,
        },
      ],
    },
  },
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
