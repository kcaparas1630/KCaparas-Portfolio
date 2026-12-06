import {
  AST_NODE_TYPES,
  ESLintUtils,
  type TSESTree,
} from "@typescript-eslint/utils";

const createRule = ESLintUtils.RuleCreator.withoutDocs;

const processModules = new Set(["process", "node:process"]);

function readStaticName(node: TSESTree.Node): string | undefined {
  if (node.type === AST_NODE_TYPES.Identifier) {
    return node.name;
  }

  if (node.type === AST_NODE_TYPES.Literal && typeof node.value === "string") {
    return node.value;
  }

  return undefined;
}

function readPropertyName(node: TSESTree.MemberExpression) {
  if (node.computed && node.property.type === AST_NODE_TYPES.Identifier) {
    return undefined;
  }

  return readStaticName(node.property);
}

function holdsEnvironment(node: TSESTree.Node) {
  const isProcess =
    node.type === AST_NODE_TYPES.Identifier && node.name === "process";
  const isImportMeta =
    node.type === AST_NODE_TYPES.MetaProperty &&
    node.meta.name === "import" &&
    node.property.name === "meta";

  return isProcess || isImportMeta;
}

function picksEnvironment(pattern: TSESTree.ObjectPattern) {
  return pattern.properties.some(
    (property) =>
      property.type === AST_NODE_TYPES.Property &&
      !property.computed &&
      readStaticName(property.key) === "env",
  );
}

export const noDirectEnvironment = createRule({
  meta: {
    defaultOptions: [],
    type: "problem",
    docs: {
      description:
        "Environment variables are read only through src/server/environment.ts.",
    },
    messages: {
      directEnvironment:
        "Read environment variables only through src/server/environment.ts.",
    },
    schema: [],
  },
  create(context) {
    function report(node: TSESTree.Node) {
      context.report({ node, messageId: "directEnvironment" });
    }

    return {
      MemberExpression(node) {
        if (holdsEnvironment(node.object) && readPropertyName(node) === "env") {
          report(node);
        }
      },
      VariableDeclarator(node) {
        if (
          node.id.type === AST_NODE_TYPES.ObjectPattern &&
          node.init !== null &&
          holdsEnvironment(node.init) &&
          picksEnvironment(node.id)
        ) {
          report(node.id);
        }
      },
      ImportDeclaration(node) {
        if (!processModules.has(node.source.value)) {
          return;
        }

        for (const specifier of node.specifiers) {
          const isWholeModule =
            specifier.type === AST_NODE_TYPES.ImportNamespaceSpecifier;
          const isEnvironment =
            specifier.type === AST_NODE_TYPES.ImportSpecifier &&
            readStaticName(specifier.imported) === "env";
          if (isWholeModule || isEnvironment) {
            report(specifier);
          }
        }
      },
      ExportNamedDeclaration(node) {
        if (node.source === null || !processModules.has(node.source.value)) {
          return;
        }

        for (const specifier of node.specifiers) {
          if (readStaticName(specifier.local) === "env") {
            report(specifier);
          }
        }
      },
      ExportAllDeclaration(node) {
        if (processModules.has(node.source.value)) {
          report(node);
        }
      },
    };
  },
});
