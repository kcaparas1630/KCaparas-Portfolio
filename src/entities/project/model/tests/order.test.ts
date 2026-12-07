import { featuredProjects, projectsInPriorityOrder } from "../order";
import type { Project } from "../schema";

function project(
  id: string,
  { featured, date }: { featured?: number; date?: string } = {},
): Project {
  return {
    id,
    data: {
      name: id,
      status: "live",
      description: `${id} description`,
      cardLine: `${id} card line`,
      featured,
      date: date === undefined ? undefined : new Date(date),
      draft: false,
    },
  };
}

const ids = (projects: Project[]) => projects.map(({ id }) => id);

describe("choosing the featured projects", () => {
  it("lists featured projects by their featured position", () => {
    const projects = [
      project("diplex", { featured: 3 }),
      project("bottega-ui", { featured: 1 }),
      project("bottega-ui-site", { featured: 2 }),
    ];

    expect(ids(featuredProjects(projects))).toEqual([
      "bottega-ui",
      "bottega-ui-site",
      "diplex",
    ]);
  });

  it("leaves out a project with no featured position", () => {
    const projects = [project("fireflybc", { featured: 4 }), project("ledger")];

    expect(ids(featuredProjects(projects))).toEqual(["fireflybc"]);
  });
});

describe("ordering every project", () => {
  it("puts featured projects first, by their featured position", () => {
    const projects = [
      project("ledger", { date: "2026-12-01" }),
      project("diplex", { featured: 2 }),
      project("bottega-ui", { featured: 1 }),
    ];

    expect(ids(projectsInPriorityOrder(projects))).toEqual([
      "bottega-ui",
      "diplex",
      "ledger",
    ]);
  });

  it("lists projects with no featured position newest first", () => {
    const projects = [
      project("older", { date: "2025-01-01" }),
      project("undated"),
      project("newer", { date: "2026-06-01" }),
    ];

    expect(ids(projectsInPriorityOrder(projects))).toEqual([
      "newer",
      "older",
      "undated",
    ]);
  });
});
