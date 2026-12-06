# PRODUCT.md is allowed prose

PRODUCT.md records who the site is for, what it must say and what it must never claim. Impeccable, the design skill agents use on this repo, reads it from the repo root before any design work. Code cannot say these things, so it is prose of the kind ADR 0001 keeps, and it joins the allowed files. bottega-ui keeps a PRODUCT.md under the same rule.

## Considered Options

- **Move it under docs/.** Rejected because Impeccable looks for it at the root, and every session would need a path override.
- **Keep it out of git.** Rejected because a new session would lose the product decisions and repeat the interview.

## Consequences

- PRODUCT.md holds product facts only. Visual decisions go to DESIGN.md, which needs its own ADR before it is added.
- When the product changes, PRODUCT.md changes in the same pull request.
