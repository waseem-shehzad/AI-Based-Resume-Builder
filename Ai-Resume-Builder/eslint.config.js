import js from "@eslint/js";
import globals from "globals";
import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";
import tseslint from "typescript-eslint";
import { defineConfig } from "eslint/config";

export default defineConfig([
  {
    files: ["**/*.{ts,tsx}"],
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
      reactHooks.configs["recommended-latest"],
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
    },
    rules: {
      "no-unused-vars": "off",
      "no-unused-imports": "off",
      "no-undef": "off",
      "no-undef-init": "off",
    },
    globals: {
      __DEV__: true,
      __TEST__: true,
      __BROWSER__: true,
      __CI__: false,
      __SERVER__: false,
      __PRODUCTION__: false,
      __DEV_SERVER__: false,
      __E2E__: false,
      __E2E_PREVIEW__: false,
      __E2E_BUILD__: false,
      __E2E_DEBUG__: false,
    },
  },
]);
