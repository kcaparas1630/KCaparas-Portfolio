import path from "node:path";
import type { Project } from "@/entities/project/model/schema";

export const PROJECTS: Project[] = [
  {
    id: "bottega-ui",
    data: {
      name: "bottega-ui",
      status: "wip",
      description:
        "A React component library with its own design language, motion built in and accessibility enforced by tests.",
      projectType: "component library",
      cardLine:
        "A React and Tailwind component library you install and upgrade, with any one component ejectable as source.",
      role: [
        "Designed and built seven component families: button, carousel, checkbox, field, radio group, stepper and switch.",
        "Split each component into a behaviour layer and a styled primitive, with imports allowed in one direction only.",
        "Made any component ejectable through a shadcn-compatible registry, so a host app can take its source with one command.",
        "Tested every component in a real browser for keyboard use, accessibility and screenshots, and ran an install test against a fresh Next.js app before each release.",
        "Set up the repository's factory: shared lint rules published as their own package, dependency boundaries, Changesets releases and pre-commit hooks.",
      ],
      featured: 1,
      lastUpdated: new Date("2026-12-06"),
      tags: [],
      repo: "https://github.com/kcaparas1630/bottega-ui",
      draft: false,
    },
  },
  {
    id: "bottega-ui-site",
    data: {
      name: "bottega-ui-site",
      status: "wip",
      description:
        "The documentation and catalogue site for bottega-ui, built from the package's own components.",
      projectType: "docs site",
      cardLine:
        "The home of bottega-ui: live documentation for every component, a token editor and the eject registry.",
      role: [
        "Built the site in Next.js with the App Router, installing bottega-ui from npm the same way any host app would.",
        "Wrote one documentation page per component family, showing every state working live.",
        "Built a live token editor that restyles every component as a visitor changes colour, type, radius and motion, then copies the CSS.",
        "Published the component registry the shadcn command-line tool reads, plus an llms.txt and plain-text pages for coding agents.",
        "Added scroll-driven motion with GSAP, loaded only when it first runs and switched off under reduced motion.",
      ],
      featured: 2,
      lastUpdated: new Date("2026-12-05"),
      tags: [],
      repo: "https://github.com/kcaparas1630/bottega-ui-site",
      draft: false,
    },
  },
  {
    id: "diplex",
    data: {
      name: "Diplex",
      status: "wip",
      description:
        "An open-source engine that turns a DOCX or PDF into an image of every page, self-hosted as one Docker image.",
      projectType: "rendering engine",
      cardLine:
        "A document rendering engine: send a DOCX or PDF over HTTP, get back an image of every page.",
      role: [
        "Designed the engine's HTTP API in Python and FastAPI: a DOCX is converted to PDF, then every page is rendered to an image.",
        "Built a dispatcher that runs a pool of LibreOffice converters, hands each document to a free one, and kills and restarts any that hang.",
        "Kept storage with the consumer: the engine stores nothing and returns the results for the calling app to keep.",
        "Locked the engine's container out of the network so an untrusted document cannot fetch anything, and checked it in CI on every pull request.",
        "Built a Next.js playground that uses the engine like any consumer, with Postgres and an S3-compatible bucket.",
      ],
      featured: 3,
      lastUpdated: new Date("2026-11-12"),
      tags: [],
      repo: "https://github.com/kcaparas1630/Diplex",
      draft: false,
    },
  },
  {
    id: "fireflybc",
    data: {
      name: "FireflyBC",
      status: "wip",
      description:
        "A 3D map of British Columbia's active wildfires, explored by flying a drone over the terrain.",
      projectType: "3D map",
      cardLine:
        "A 3D wildfire map of British Columbia: fly a drone to any place and see the active fires around it.",
      role: [
        "Pulled live wildfire data from the BC Wildfire Service's public feed, straight from the browser.",
        "Rendered a Three.js drone inside Mapbox as a custom 3D layer.",
        "Built auto-routing that flies the drone in a straight line to a searched place, following the terrain's height so it clears the mountains.",
        "Added place search with Mapbox's search API behind a debounced combobox.",
        "Built it as a Vite and React app with Redux Toolkit, Feature-Sliced Design, and Vitest and Playwright tests.",
      ],
      featured: 4,
      lastUpdated: new Date("2026-11-12"),
      tags: [],
      repo: "https://github.com/kcaparas1630/FireflyBC",
      draft: false,
    },
  },
];

export function projectWriteUpPath(slug: string): string {
  return path.join(process.cwd(), "content", "projects", `${slug}.mdx`);
}
