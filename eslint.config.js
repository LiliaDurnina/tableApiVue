import js from "@eslint/js";
import importNext from "eslint-plugin-import-next";
import prettier from "eslint-plugin-prettier";
import unusedImports from "eslint-plugin-unused-imports";
import vue from "eslint-plugin-vue";
import { defineConfig, globalIgnores } from "eslint/config";
import globals from "globals";
import tseslint from "typescript-eslint";

export default defineConfig([
  globalIgnores(["dist", "node_modules"]),

  {
    files: ["**/*.{js,mjs,cjs}"],
    extends: [js.configs.recommended],
    languageOptions: {
      globals: globals.browser,
    },
  },

  {
    files: ["**/*.{ts,tsx}"],
    extends: [js.configs.recommended, ...tseslint.configs.recommended],
    languageOptions: {
      globals: globals.browser,
    },
  },

  ...vue.configs["flat/recommended"],

  {
    files: ["**/*.{js,mjs,cjs,ts,tsx,vue}"],
    plugins: {
      prettier,
      "import-next": importNext,
      "unused-imports": unusedImports,
    },
    rules: {
      "prettier/prettier": [
        "error",
        {
          singleQuote: false,
          printWidth: 130,
          tabWidth: 2,
          endOfLine: "auto",
        },
      ],

      "import-next/no-empty-named-blocks": "error",
      "import-next/newline-after-import": "error",
      "unused-imports/no-unused-imports": "error",
    },
  },
]);
