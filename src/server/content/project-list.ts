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
        "React components you install and upgrade, or eject one when you need its source.",
      role: [
        "Built seven component families, from buttons to a stepper.",
        "Made any component ejectable with one shadcn command.",
        "Tested each one in a real browser for keyboard use and accessibility.",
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
      cardLine: "Docs for bottega-ui, with every component running live.",
      role: [
        "Built it in Next.js, installing bottega-ui from npm like any other app.",
        "Wrote a page per component that shows every state.",
        "Added a token editor so you can restyle the components and copy the CSS.",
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
      cardLine: "Send it a DOCX or PDF, get back an image of every page.",
      role: [
        "Wrote the engine in Python and FastAPI.",
        "Ran a pool of LibreOffice converters and restarted any that hung.",
        "Cut the container off from the network so documents can't fetch anything.",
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
        "A 3D map of BC's active wildfires that you explore by flying a drone.",
      projectType: "3D map",
      cardLine: "Fly a drone over BC and see the wildfires burning near you.",
      role: [
        "Pulled live fire data from the BC Wildfire Service.",
        "Put a Three.js drone inside a Mapbox map.",
        "Made the drone follow the terrain so it clears the mountains.",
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
