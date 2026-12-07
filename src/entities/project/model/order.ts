import type { Project } from "./schema";

const UNFEATURED = Number.POSITIVE_INFINITY;

const position = (project: Project): number =>
  project.data.featured ?? UNFEATURED;

const shippedAt = (project: Project): number =>
  project.data.date?.getTime() ?? 0;

export function projectsInPriorityOrder(projects: Project[]): Project[] {
  return projects.toSorted(
    (a, b) => position(a) - position(b) || shippedAt(b) - shippedAt(a),
  );
}

export function featuredProjects(projects: Project[]): Project[] {
  return projectsInPriorityOrder(
    projects.filter((project) => project.data.featured !== undefined),
  );
}
