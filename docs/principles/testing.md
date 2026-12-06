---
description: Where tests go and what makes one worth keeping. Read before writing or changing a test, or before changing a rule on the server.
applies-to: src/server, src/entities, src/widgets, eslint-rules, scripts
---

# Testing

Only rules that need a reviewer's judgment are written here.

## Rules are built test-first

**We want**: each rule (moderation, rate limiting, note validation, the board layout) to arrive with a test, written before the code, one test and one piece of code at a time.
**We don't want**: a rule added or changed with no test, or a batch of tests written before any code.
**Checked by**: the review agent, which refuses a pull request that changes a rule without a test for it.

## A bug fix starts with a failing test

**We want**: a test that fails because of the bug, then the fix.
**We don't want**: a fix with an explanation instead of a test.
**Checked by**: the review agent.

## A title states behaviour

**We want**: a test title that is a sentence in glossary words, such as "flags a submission that tries to change the moderation instructions".
**We don't want**: a title that names a function or says "works correctly".
**Checked by**: the review agent.

## A test survives a rewrite

**We want**: a test that checks what a module gives back, against a value worked out independently of the code.
**We don't want**: a test that reads storage directly, replaces one of our own modules with a fake, or recomputes the expected value the way the code does.
**Checked by**: the review agent.

## Fakes are only for what we do not own

**We want**: a fake only for an outside service: Claude, Redis, S3, Slack.
**We don't want**: a fake of our own code.
**Checked by**: the review agent.

## Tests go where the rules are

**We want**: tests for server rules, for pure logic in slices, and for our own tooling (lint rules, scripts).
**We don't want**: tests for tRPC procedures that only pass through, or a coverage percentage as a goal.
**Checked by**: the review agent.
