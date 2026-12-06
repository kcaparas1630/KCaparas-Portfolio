import "server-only";
import { readFile } from "node:fs/promises";
import type { ReactNode } from "react";
import { isJob } from "@/entities/project/lib/format";
import type { Project } from "@/entities/project/model/schema";
import { isProduction } from "@/server/environment";
import { renderMdx } from "./mdx";
import { PROJECTS, projectWriteUpPath } from "./project-list";

const isVisible = (project: Project): boolean =>
  isProduction ? !project.data.draft : true;

const shippedAt = (project: Project): number =>
  project.data.date?.getTime() ?? 0;

export function getProjects(): Promise<Project[]> {
  return Promise.resolve(
    PROJECTS.filter(isVisible).sort((a, b) => {
      if (isJob(a) !== isJob(b)) return isJob(a) ? -1 : 1;

      return shippedAt(b) - shippedAt(a);
    }),
  );
}

export async function getRecentProjects(limit: number): Promise<Project[]> {
  return (await getProjects()).filter((p) => !isJob(p)).slice(0, limit);
}

export async function getProjectById(id: string): Promise<Project | null> {
  return (await getProjects()).find((project) => project.id === id) ?? null;
}

export async function renderProject(project: Project): Promise<ReactNode> {
  return renderMdx(await readFile(projectWriteUpPath(project.id), "utf8"));
}
