import path from "node:path";
import type { Project } from "@/entities/project/model/schema";

export const PROJECTS: Project[] = [
  {
    id: "bottega-ui",
    data: {
      name: "bottega-ui",
      status: "wip",
      description:
        "My React component library, with its own look, motion and accessibility tests.",
      projectType: "component library",
      cardLine:
        "A React component library I designed and published to npm, so my apps stop looking like a default kit.",
      role: [
        "Picked the look: one thick line, taken from 1964 Milan Metro signs.",
        "Designed and built accessible primitive components.",
        "Tested each in a real browser and logged which WCAG rules it covers.",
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
        "The docs and catalogue site for bottega-ui, built with its own components.",
      projectType: "docs site",
      cardLine:
        "Docs for bottega-ui, with every component running live on the page.",
      role: [
        "Built in Next.js on the npm package, the way a stranger would use it.",
        "Gave every component a page showing each state and what's tested.",
        "Added a token editor: restyle every component, then copy the CSS.",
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
        "An open-source engine that turns a DOCX or PDF into page images. It renders my résumé.",
      projectType: "rendering engine",
      cardLine:
        "Send it a Word or PDF file and get back an image of every page.",
      role: [
        "Started it after rewriting the same conversion code on every project.",
        "It renders my résumé here: one command turns a Word file into pages.",
        "Cut it off from the internet, so a file can't pull anything in.",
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
        "A 3D drone you fly over an interactive map of BC to see how far each wildfire has spread.",
      projectType: "3D map",
      cardLine:
        "Fly a drone over BC's wildfires and see how far each one has spread.",
      role: [
        "Put a Three.js drone in a Mapbox map. Fly it by keyboard or touch.",
        "Live fires from the BC Wildfire Service, with burned areas drawn in.",
        "Search a town and the drone flies itself there, over the mountains.",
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
