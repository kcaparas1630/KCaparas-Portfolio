import type { Project } from "../../model/schema";
import { featuredProjects } from "../featured";

function project(id: string, featured?: number): Project {
  return {
    id,
    s3Key: `projects/${id}.mdx`,
    data: {
      name: id,
      status: "live",
      description: `${id} description`,
      cardLine: `${id} card line`,
      featured,
      tags: [],
      draft: false,
    },
  };
}

describe("choosing the featured projects", () => {
  it("lists featured projects by their featured position", () => {
    const projects = [
      project("diplex", 3),
      project("bottega-ui", 1),
      project("bottega-ui-site", 2),
    ];

    expect(featuredProjects(projects).map(({ id }) => id)).toEqual([
      "bottega-ui",
      "bottega-ui-site",
      "diplex",
    ]);
  });

  it("leaves out a project with no featured position", () => {
    const projects = [project("fireflybc", 4), project("ledger")];

    expect(featuredProjects(projects).map(({ id }) => id)).toEqual([
      "fireflybc",
    ]);
  });
});
