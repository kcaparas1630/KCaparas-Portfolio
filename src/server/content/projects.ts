import "server-only";
import { readFile } from "node:fs/promises";
import type { ReactNode } from "react";
import { projectsInPriorityOrder } from "@/entities/project/model/order";
import type { Project } from "@/entities/project/model/schema";
import { isProduction } from "@/server/environment";
import { renderMdx } from "./mdx";
import { PROJECTS, projectWriteUpPath } from "./project-list";

const isVisible = (project: Project): boolean =>
  isProduction ? !project.data.draft : true;

export function getProjects(): Promise<Project[]> {
  return Promise.resolve(projectsInPriorityOrder(PROJECTS.filter(isVisible)));
}

export async function getProjectById(id: string): Promise<Project | null> {
  return (await getProjects()).find((project) => project.id === id) ?? null;
}

export async function renderProject(project: Project): Promise<ReactNode> {
  return renderMdx(await readFile(projectWriteUpPath(project.id), "utf8"));
}
