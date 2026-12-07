# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: recruiters and hiring managers deciding whether Kent is worth an interview for an AI engineer or full-stack role. They give the site a few minutes.

Secondary: engineers and anyone else who wants to see Kent's work.

## Product Purpose

Kent's personal site, rebuilt from scratch. The previous site was well structured and looked polished but carried no message. The new site tells Kent's story in order: his work, what he loves doing most, then a call to action.

Success is a visitor emailing Kent about a role.

## Positioning

Kent is job hunting for an AI engineer or full-stack role.

Kent's own words, recorded as the meaning to carry and not as final copy: "I love building websites, the visually aesthetic ones, and performance-wise ones. I love automating manual workflows with AI so that I could focus elsewhere."

Headline draft, Kent's words: "Frontend-leaning full-stack engineer looking for my next role as an AI engineer or full-stack engineer. If you're hiring, let's talk." Open: the AI claim must be backed by AI work visible on the page. Kent writes the final headline; agents point out problems and do not draft it.

The site proves its claims with work, not adjectives. Quality words such as "beautiful" or "performant" stay out of the copy; the projects and the site itself make that case.

## Operating Context

The call to action is email.

The résumé carries work history, education and dates. The site does not repeat them.

## Capabilities and Constraints

Stack: Next.js, bun, bottega-ui for components, S3 object storage. Restyle adds its rate limiter when it is built.

The whole portfolio is built with bottega-ui: every control and component a visitor sees comes from the package, themed through its tokens with the portfolio's own visual identity. A component bottega-ui does not have yet is added to bottega-ui (its second tranche is in progress), not built locally in the portfolio. The site may claim it is built with bottega-ui only for the parts that are.

Featured projects, curated by hand in this order: Trelent, bottega-ui, bottega-ui-site, Diplex. FireflyBC stays on the projects page, unfeatured. Household Purchase Ledger is private and held back for now.

Project text is written by Kent in the portfolio's own content, never pulled from GitHub descriptions or READMEs. Each project has a card line that says what the project is and what Kent did on it, and a full page in MDX that tells the story: the problem, what he built, the decisions and what broke. Kent updates both when he releases changes. A command publishes a project (uploads the MDX and writes its content row); it does not exist yet.

Two facts per project are fetched from GitHub so they never go stale: last updated, the date of the latest commit on the default branch, and latest release, the newest GitHub release. A project without releases shows no release.

Résumé: a DOCX that Diplex, Kent's own document rendering engine, renders once into page images and a PDF, stored in S3. The site never calls Diplex live.

Restyle, the AI feature: a visitor describes a look in a short prompt. The model returns bottega-ui token values only. The server validates them against bottega-ui's token schema and checks WCAG contrast, then fixes or rejects a failing theme. The restyled view lives in the URL so it can be shared, with a reset back to Kent's design. It cannot change content or code. It is rate-limited and the prompt length is capped. It is offered in two places: across the whole site, and as a demo on bottega-ui's project page.

Restyle evaluation: a public panel shows how many restyles were requested, how many passed validation and contrast, and what was rejected and why.

Agent-readable portfolio: an llms.txt and a small read-only MCP server expose projects, the résumé and availability, so a recruiter's AI assistant can query the site.

Blog: kept, and hidden until the first post is published. Planned posts: how Kent structures his software factory (his package of rule sets, pre-commit hooks and CI hooks), and how the restyle feature was built and kept in bounds. The post tags postmortem, teardown, patch notes and field notes stay until real posts show whether they fit.

Removed: the wall and everything behind it (notes, moderation, admin sign-in, Slack alerts). The unused Redis rate limiter went too; Restyle brings its own.

## Evidence on Hand

Public GitHub repositories for bottega-ui, bottega-ui-site, Diplex and FireflyBC. The portrait photo at `src/views/home/assets/portrait.jpg`. The résumé DOCX.

There are no testimonials, no talks and no published posts. None may be invented, and the site does not claim skills its projects do not show.

## Product Principles

- Every section moves the visitor toward the email: work, then what Kent loves doing, then the ask.
- Show, do not claim. A claim on the page needs a project, a number or a working feature beneath it.
- AI features are bounded, validated and measured, and their limits are stated plainly.
- Nothing on the site depends on visitor traffic to make sense.
- The site runs itself where it can: the résumé re-renders without manual steps.
