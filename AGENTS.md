<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Portfolio

Read these before writing code. They are the only prose in this repo; everything else is in the code, the tests and the tool configs.

- [GLOSSARY.md](GLOSSARY.md): what every domain word means. Use these words exactly.
- [PRODUCT.md](PRODUCT.md): who the site is for, what it must say and what it must never claim. Read before changing anything a visitor sees.
- [docs/adr/](docs/adr/): decisions already made and what was rejected. Do not work against one; propose a new one.
- [docs/principles/](docs/principles/): rules a reviewer checks. Read the file for the area you are touching:
  - [domain-language.md](docs/principles/domain-language.md): naming anything.
  - [testing.md](docs/principles/testing.md): writing a test or changing a rule on the server.
  - [web.md](docs/principles/web.md): anything under `src` outside `src/server`.

## Commands

- `bun install`: install packages and the commit hook.
- `bun run check`: everything a pull request must pass.
- `bun run check:clean`: `check` in a fresh clone of the current commit.
- `bun run format`
- `bun run lint`
- `bun run typecheck`
- `bun run fsd`: Steiger, for the Feature-Sliced Design layers.
- `bun run boundaries`: dependency-cruiser.
- `bun run prose`: Markdown only in the allowed places.
- `bun run folder-names`: no layer or slice named lib, utils, helpers or common.
- `bun run test`, or `bun run test <path>` for one file or folder.
- `bun run dev`: needs a `.env` filled in from `.env.example`.
- `bun run db:local` and `bun run s3:local`: Postgres and MinIO for development.

## How work moves

- Work comes from a GitHub issue. Plans and specs are never written to files.
- An issue labelled `epic` is a coarse piece of work. Kent splits it into sub-issues of one to three story points. Nobody builds an epic directly.
- Each epic has its own branch. Each sub-issue has one branch off it and one pull request into it.
- An epic's branch merges to `main` when all of its sub-issues are done.
- Pull request titles follow Conventional Commits.
- Agents open pull requests and never merge them.

## Agent skills

### Issue tracker

Issues and specs live as GitHub issues in this repo, never as files. See `docs/agents/issue-tracker.md`.

### Triage labels

The five default triage labels, unchanged. See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: one `GLOSSARY.md` and `docs/adr/` at the repo root. See `docs/agents/domain.md`.
