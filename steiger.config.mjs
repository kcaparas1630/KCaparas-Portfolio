import { defineConfig } from "steiger";
import fsd from "@feature-sliced/steiger-plugin";

export default defineConfig([
  ...fsd.configs.recommended,
  {
    rules: { "fsd/insignificant-slice": "off" },
  },
  {
    files: ["./src/server/**"],
    rules: { "fsd/no-public-api-sidestep": "off" },
  },
  {
    files: ["./src/shared/styles/**"],
    rules: { "fsd/public-api": "off" },
  },
  {
    files: ["./src/app/**"],
    rules: { "fsd/segments-by-purpose": "off" },
  },
]);
