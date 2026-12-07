import { listRepositoryFiles } from "./list-repository-files";

const allowedFiles = [
  "GLOSSARY.md",
  "README.md",
  "AGENTS.md",
  "CLAUDE.md",
  "PRODUCT.md",
];
const allowedFolders = [
  "docs/adr/",
  "docs/principles/",
  "docs/agents/",
  "content/projects/",
];

function isAllowedProse(filePath: string) {
  return (
    allowedFiles.includes(filePath) ||
    allowedFolders.some((folder) => filePath.startsWith(folder))
  );
}

const repositoryFiles = listRepositoryFiles();

const forbiddenProse = repositoryFiles.filter(
  (filePath) =>
    /\.(md|mdx|markdown)$/i.test(filePath) && !isAllowedProse(filePath),
);

if (forbiddenProse.length > 0) {
  console.error(
    "Markdown is allowed only in GLOSSARY.md, README.md, AGENTS.md, CLAUDE.md, PRODUCT.md, docs/adr/, docs/principles/, docs/agents/ and content/projects/ (ADR 0001, ADR 0003, ADR 0005). Found:",
  );
  for (const filePath of forbiddenProse) {
    console.error(`  ${filePath}`);
  }

  process.exitCode = 1;
} else {
  console.log("Prose is only in the allowed places.");
}
