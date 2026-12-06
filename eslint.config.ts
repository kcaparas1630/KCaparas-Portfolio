import { readFileSync } from "node:fs";
import path from "node:path";
import nextPlugin from "@next/eslint-plugin-next";
import prettierConfig from "eslint-config-prettier";
import { defineConfig, globalIgnores } from "eslint/config";
import unicorn from "eslint-plugin-unicorn";
import tseslint from "typescript-eslint";
import { avoidedTermsNotEnforcedYet } from "./eslint-rules/avoided-terms-not-enforced-yet";
import { portfolioPlugin } from "./eslint-rules/portfolio-plugin";
import { readAvoidedTerms } from "./eslint-rules/read-avoided-terms";

const glossary = readFileSync(
  path.join(import.meta.dirname, "GLOSSARY.md"),
  "utf8",
);
const enforcedAvoidedTerms = readAvoidedTerms(glossary).filter(
  (term) => !avoidedTermsNotEnforcedYet.includes(term),
);

const nextCoreWebVitals = nextPlugin.configs["core-web-vitals"];
const nextRulesAsErrors = Object.fromEntries(
  Object.keys(nextCoreWebVitals.rules ?? {}).map((name) => [
    name,
    "error" as const,
  ]),
);

export default defineConfig(
  globalIgnores([".next/", "next-env.d.ts", "drizzle/", "home.html"]),
  {
    linterOptions: {
      noInlineConfig: true,
      reportUnusedDisableDirectives: "error",
      reportUnusedInlineConfigs: "error",
    },
  },
  {
    files: ["**/*.{ts,tsx,mts,mjs}"],
    extends: [tseslint.configs.strictTypeChecked],
    languageOptions: {
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
  },
  { ...nextCoreWebVitals, rules: nextRulesAsErrors },
  {
    files: ["**/*.{ts,tsx,mts,mjs}"],
    plugins: {
      unicorn,
      portfolio: portfolioPlugin,
    },
    rules: {
      "portfolio/no-comments": "error",
      "portfolio/no-direct-environment": "error",
      "@typescript-eslint/ban-ts-comment": [
        "error",
        {
          "ts-expect-error": true,
          "ts-ignore": true,
          "ts-nocheck": true,
          "ts-check": true,
        },
      ],
      "@typescript-eslint/no-explicit-any": "error",
      "@typescript-eslint/no-non-null-assertion": "error",
      "@typescript-eslint/consistent-type-assertions": [
        "error",
        { assertionStyle: "never" },
      ],
      "padding-line-between-statements": [
        "error",
        { blankLine: "always", prev: "*", next: "return" },
        { blankLine: "always", prev: "block-like", next: "*" },
        { blankLine: "always", prev: ["const", "let"], next: "expression" },
        { blankLine: "always", prev: "expression", next: ["const", "let"] },
      ],
      "unicorn/name-replacements": [
        "error",
        {
          allowList: {
            dynamicParams: true,
            generateStaticParams: true,
          },
        },
      ],
      "unicorn/filename-case": ["error", { case: "kebabCase" }],
    },
  },
  {
    files: [
      "src/server/environment.ts",
      "scripts/**",
      "drizzle.config.ts",
      "eslint-rules/tests/no-direct-environment.test.ts",
    ],
    rules: {
      "portfolio/no-direct-environment": "off",
    },
  },
  {
    files: ["src/widgets/board/ui/board-note.tsx"],
    rules: {
      "@next/next/no-img-element": "off",
    },
  },
  {
    files: ["src/**"],
    rules: {
      "portfolio/no-avoided-glossary-words": [
        "error",
        { terms: enforcedAvoidedTerms },
      ],
    },
  },
  prettierConfig,
);
