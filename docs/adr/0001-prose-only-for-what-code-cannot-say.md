# Prose only for what code cannot say; code is comment-free

Prose that describes what code does goes stale, and a coding agent will trust the stale prose over the code. So prose is kept only for what code cannot say, in a fixed list of places, and source files carry no comments at all. This is the same decision as the household ledger's ADR 0007 and bottega-ui's ADR 0004, so every repo of Kent's follows one convention.

Allowed prose:

- `GLOSSARY.md`: what the words mean.
- `docs/adr/`: why a decision was made and what was rejected.
- `docs/principles/`: rules that need a reviewer's judgment.
- `docs/agents/`: where agents find the issue tracker and its labels.
- `AGENTS.md` and `CLAUDE.md`: the index for agents.
- `README.md`: what this is and how to run it, for people.

Everything else is forbidden: architecture overviews, folder guides, per-module READMEs, API docs. Plans and specs are GitHub issues, never files, and are closed when their code is merged. Post bodies are MDX in object storage, not in the repository, so this rule does not reach them.

A rule that a tool enforces is written only in that tool's config. When a tool becomes able to check a rule in `docs/principles/`, the prose is deleted in the same change.

## Considered Options

- **Comments that explain why.** The usual advice. Rejected because "why" and "what" cannot be told apart by a tool, so the rule could not be enforced, and comments drift the same way documents do.
- **A spec document in the repo.** Rejected because it describes the future until the code exists and the past afterwards, and is wrong in between.

## Consequences

- Names carry the meaning comments would have. Abbreviations are banned and names use glossary words.
- A surprising piece of code cannot carry an explanation. It is isolated in a named function with a test whose title states the reason.
- There is no way to switch a lint or type rule off for one line. A wrong rule is changed for the whole repo.
- Text that is part of the product, such as the moderation prompt sent to Claude, is not a comment and stays.
