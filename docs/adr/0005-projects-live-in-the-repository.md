# Projects live in the repository, not the database

A project's fields are written in code, in `src/server/content/project-list.ts`, and its write-up is an MDX file in `content/projects/`, named by its slug. Projects are not read from Postgres or object storage. Kent changes a project with a commit, and every preview shows it.

This narrows ADR 0001 for one folder: `content/projects/` holds MDX because a write-up is content a visitor reads, not prose about the code.

## Considered Options

- **Keep projects as rows in the content table with MDX in object storage.** Rejected because there is no admin screen, so every change to a card line is a SQL migration, and a preview shows nothing until that migration reaches the production database.
- **Keep the fields in MDX frontmatter as well as the write-up.** Rejected because typed fields in code are checked by the compiler, and frontmatter is not.

## Consequences

- A project without a write-up file fails the tests.
- Blog posts stay in the database until Kent decides otherwise.
- The project rows already in the content table are no longer read.
