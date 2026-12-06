import type { Project } from "../model/schema";

export function featuredProjects(projects: Project[]): Project[] {
  return projects
    .filter((project) => project.data.featured !== undefined)
    .sort((a, b) => (a.data.featured ?? 0) - (b.data.featured ?? 0));
}
