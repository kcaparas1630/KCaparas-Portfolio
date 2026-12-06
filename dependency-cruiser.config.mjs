export default {
  forbidden: [
    {
      name: "no-circular",
      comment: "No dependency cycles anywhere.",
      severity: "error",
      from: {},
      to: { circular: true },
    },
    {
      name: "server-imports-no-client-slices",
      comment:
        "The server imports only entity models and shared code, never views, widgets or features.",
      severity: "error",
      from: { path: "^src/server/" },
      to: { path: "^src/(views|widgets|features|app)/" },
    },
  ],
  options: {
    doNotFollow: { path: "node_modules" },
    tsPreCompilationDeps: true,
    tsConfig: { fileName: "tsconfig.json" },
    enhancedResolveOptions: {
      extensions: [".ts", ".tsx", ".js", ".mjs", ".json"],
      conditionNames: ["import", "require", "node", "default", "types"],
    },
  },
};
