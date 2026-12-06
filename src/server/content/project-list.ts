import path from "node:path";
import type { Project } from "@/entities/project/model/schema";

export const PROJECTS: Project[] = [
  {
    id: "bottega-ui",
    data: {
      name: "bottega-ui",
      status: "wip",
      description: "Placeholder description.",
      projectType: "component library",
      cardLine: "Placeholder card line.",
      role: [
        "Placeholder: what Kent did on it.",
        "Placeholder: another thing Kent did.",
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
      description: "Placeholder description.",
      projectType: "docs site",
      cardLine: "Placeholder card line.",
      role: [
        "Placeholder: what Kent did on it.",
        "Placeholder: another thing Kent did.",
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
      description: "Placeholder description.",
      projectType: "rendering engine",
      cardLine: "Placeholder card line.",
      role: [
        "Placeholder: what Kent did on it.",
        "Placeholder: another thing Kent did.",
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
      description: "Placeholder description.",
      projectType: "3D map",
      cardLine: "Placeholder card line.",
      role: [
        "Placeholder: what Kent did on it.",
        "Placeholder: another thing Kent did.",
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
