# Conventions are copied from the household ledger and bottega-ui

Kent's repos follow one set of conventions: strict type-checked ESLint with custom rules, Prettier, a pre-commit hook, Jest for tooling tests, dependency-cruiser, a prose check, ADRs, principles and a glossary. This repo takes them from the household ledger, the closest match (a Next.js app with tRPC and Drizzle), and adds what bottega-ui has that the ledger lacks: the blank-line rule, the clean-clone check and the review workflow.

## Considered Options

- **Installing `@kcaparas1630/eslint-config-bottega`.** Rejected for now: the package is private and unpublished (bottega-ui ADR 0008). When it is published, this repo extends it and deletes `eslint-rules/`, keeping only `no-direct-environment`, which the package does not have.
- **Keeping only Steiger.** Rejected: Steiger checks Feature-Sliced Design, not comments, types, names or formatting.

## Consequences

- Steiger stays for the Feature-Sliced Design layers. dependency-cruiser only checks what Steiger cannot: cycles, and that `src/server` never imports views, widgets, features or the app layer. Unlike the ledger, Server Components import server code directly, so the ledger's rule that the web reaches the server only through tRPC is not copied.
- The lint rules are copies and can drift from the ledger's. A fix to one is made to both until the shared package is published.
- The existing code was written before these rules. Where a rule cannot be met yet, it is listed as not enforced yet in its config, never switched off per line.
