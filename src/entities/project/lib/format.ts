import type { Project, ProjectStatus } from "../model/schema";

const STATUS_LABELS: Record<ProjectStatus, string> = {
  live: "live",
  broken: "broken",
  wip: "wip",
  archived: "archived",
};

export function statusLabel(status: ProjectStatus): string {
  return STATUS_LABELS[status];
}

export function projectTransitionName(project: Pick<Project, "id">): string {
  return `project-${project.id.replace(/[^a-z0-9-]/gi, "-")}`;
}

export function projectHref(project: Pick<Project, "id">): string {
  return `/projects/${project.id}`;
}
