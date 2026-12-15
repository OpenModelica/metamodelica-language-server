import { defineConfig } from "eslint/config";
import typescriptEslint from "@typescript-eslint/eslint-plugin";
import globals from "globals";
import tsParser from "@typescript-eslint/parser";
import js from "@eslint/js";

export default defineConfig([{
  extends: [
    js.configs.recommended,
    typescriptEslint.configs["flat/recommended"],
  ],

  languageOptions: {
    globals: {
      ...globals.node,
    },

    parser: tsParser,
  },

  rules: {
    "@typescript-eslint/naming-convention": "warn",
    semi: [2, "always"],
    curly: "warn",
    eqeqeq: "warn",
    "no-throw-literal": "warn",
    "@typescript-eslint/no-unused-vars": 0,
    "@typescript-eslint/no-explicit-any": 0,
    "@typescript-eslint/explicit-module-boundary-types": 0,
    "@typescript-eslint/no-non-null-assertion": 0,
  },

  ignores: [
    "node_modules",
    "out",
    "dist",
  ]
}]);
