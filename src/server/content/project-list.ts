import path from "node:path";
import type { Project } from "@/entities/project/model/schema";

export const PROJECTS: Project[] = [
  {
    id: "trelent",
    data: {
      name: "Trelent",
      status: "archived",
      description:
        "A family law app that turns a client's financial documents into court-ready forms.",
      projectType: "client work",
      cardLine:
        "A family law app that turns a client's financial documents into court-ready forms.",
      role: [
        "Built the court forms from the form package's React components.",
        "Built the step where lawyers check every value the AI pulled out.",
        "Built the client portal: upload by secure link, no account needed.",
      ],
      featured: 1,
      lastUpdated: new Date("2026-10-26"),
      draft: false,
    },
  },
  {
    id: "bottega-ui",
    data: {
      name: "bottega-ui",
      status: "wip",
      description:
        "A React component library I designed and published to npm, so my apps stop looking like a default kit.",
      projectType: "component library",
      cardLine:
        "A React component library I designed and published to npm, so my apps stop looking like a default kit.",
      role: [
        "Picked the look: one thick line, taken from 1964 Milan Metro signs.",
        "Designed and built accessible primitive components.",
        "Tested each in a real browser and logged which WCAG rules it covers.",
      ],
      featured: 2,
      lastUpdated: new Date("2026-12-06"),
      repo: "https://github.com/kcaparas1630/bottega-ui",
      demo: "https://bottega-ui.dev",
      draft: false,
    },
  },
  {
    id: "bottega-ui-site",
    data: {
      name: "bottega-ui-site",
      status: "wip",
      description:
        "Docs for bottega-ui, with every component running live on the page.",
      projectType: "docs site",
      cardLine:
        "Docs for bottega-ui, with every component running live on the page.",
      role: [
        "Built in Next.js on the npm package, the way a stranger would use it.",
        "Gave every component a page showing each state and what's tested.",
        "Added a token editor: restyle every component, then copy the CSS.",
      ],
      featured: 3,
      lastUpdated: new Date("2026-12-05"),
      repo: "https://github.com/kcaparas1630/bottega-ui-site",
      demo: "https://bottega-ui.dev",
      draft: false,
    },
  },
  {
    id: "diplex",
    data: {
      name: "Diplex",
      status: "wip",
      description:
        "Send it a Word or PDF file and get back an image of every page.",
      projectType: "rendering engine",
      cardLine:
        "Send it a Word or PDF file and get back an image of every page.",
      role: [
        "Started it after rewriting the same conversion code on every project.",
        "It renders my résumé here: one command turns a Word file into pages.",
        "Cut it off from the internet, so a file can't pull anything in.",
      ],
      featured: 4,
      lastUpdated: new Date("2026-11-12"),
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
        "Fly a drone over BC's wildfires and see how far each one has spread.",
      projectType: "3D map",
      cardLine:
        "Fly a drone over BC's wildfires and see how far each one has spread.",
      role: [
        "Put a Three.js drone in a Mapbox map. Fly it by keyboard or touch.",
        "Live fires from the BC Wildfire Service, with burned areas drawn in.",
        "Search a town and the drone flies itself there, over the mountains.",
      ],
      lastUpdated: new Date("2026-11-12"),
      repo: "https://github.com/kcaparas1630/FireflyBC",
      draft: false,
    },
  },
];

export function projectWriteUpPath(slug: string): string {
  return path.join(process.cwd(), "content", "projects", `${slug}.mdx`);
}
