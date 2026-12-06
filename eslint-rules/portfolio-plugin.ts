import type { CompatiblePlugin } from "typescript-eslint";
import { noAvoidedGlossaryWords } from "./no-avoided-glossary-words";
import { noComments } from "./no-comments";
import { noDirectEnvironment } from "./no-direct-environment";

const portfolioPluginWithRules = {
  meta: { name: "portfolio" },
  rules: {
    "no-comments": noComments,
    "no-avoided-glossary-words": noAvoidedGlossaryWords,
    "no-direct-environment": noDirectEnvironment,
  },
};

export const portfolioPlugin: CompatiblePlugin = portfolioPluginWithRules;
