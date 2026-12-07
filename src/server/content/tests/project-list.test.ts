import { existsSync } from "node:fs";
import { PROJECTS, projectWriteUpPath } from "../project-list";

describe("the project list", () => {
  it("gives every project a write-up in the repository", () => {
    const missing = PROJECTS.filter(
      (project) => !existsSync(projectWriteUpPath(project.id)),
    ).map((project) => project.id);

    expect(missing).toEqual([]);
  });

  it("never gives two projects the same slug", () => {
    const slugs = PROJECTS.map((project) => project.id);

    expect(new Set(slugs).size).toBe(slugs.length);
  });
});
