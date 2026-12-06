---
description: How the site is sliced. Read before adding or changing anything under src outside src/server.
applies-to: src/app, src/views, src/widgets, src/features, src/entities, src/shared
---

# Web

Only rules that need a reviewer's judgment are written here. Feature-Sliced Design layers, public APIs and sibling imports are enforced by Steiger; cycles and the ban on importing server code are enforced by dependency-cruiser. Neither is repeated.

## The client decides nothing the server owns

**We want**: slices that fetch through tRPC, show what came back and send what the visitor or admin did.
**We don't want**: a moderation, rate-limit or visibility decision made again in the browser. The client shows what the server decided.
**Checked by**: the review agent.

## Each layer has one job

**We want**: an entity slice that shows one domain thing, a feature slice that handles one action, a widget that combines several into a block, and a view that arranges them for one route.
**We don't want**: a feature that is really a view, an entity that performs an action, or a widget created for a block used by one feature.
**Checked by**: the review agent.

## Shared needs move down

**We want**: something two slices both need moved to the layer below them.
**We don't want**: the same code copied into two slices to get around the ban on sibling imports.
**Checked by**: the review agent.
