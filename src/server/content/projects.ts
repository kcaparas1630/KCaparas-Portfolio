import "server-only";
import { eq } from "drizzle-orm";
import type { ReactNode } from "react";
import { isJob } from "@/entities/project/lib/format";
import type { Project } from "@/entities/project/model/schema";
import { database } from "@/server/database";
import { content, type Content } from "@/server/database/schema";
import { isProduction } from "@/server/environment";
import { findObjectText } from "@/server/object-storage";
import { renderMdx } from "./mdx";

function toProject(row: Content): Project {
  const meta = row.meta;
  if (!("status" in meta))
    throw new Error(`Project ${row.slug} has no project status.`);

  return {
    id: row.slug,
    s3Key: row.s3Key,
    data: {
      name: row.title,
      status: meta.status,
      description: row.excerpt,
      tags: meta.tags,
      projectType: meta.projectType,
      cardLine: meta.cardLine,
      featured: meta.featured,
      image: meta.image,
      lastUpdated:
        meta.lastUpdated === undefined ? undefined : new Date(meta.lastUpdated),
      latestRelease: meta.latestRelease,
      repo: meta.repo,
      demo: meta.demo,
      date: row.publishedAt ?? undefined,
      draft: row.status === "draft",
    },
  };
}

const isVisible = (project: Project): boolean =>
  isProduction ? !project.data.draft : true;

const shippedAt = (project: Project): number =>
  project.data.date?.getTime() ?? 0;

export async function getProjects(): Promise<Project[]> {
  const rows = await database
    .select()
    .from(content)
    .where(eq(content.category, "project"));

  return rows
    .map(toProject)
    .filter(isVisible)
    .sort((a, b) => {
      if (isJob(a) !== isJob(b)) return isJob(a) ? -1 : 1;

      return shippedAt(b) - shippedAt(a);
    });
}

export async function getRecentProjects(limit: number): Promise<Project[]> {
  return (await getProjects()).filter((p) => !isJob(p)).slice(0, limit);
}

export async function getProjectById(id: string): Promise<Project | null> {
  return (await getProjects()).find((project) => project.id === id) ?? null;
}

export async function renderProject(project: Project): Promise<ReactNode> {
  const body = await findObjectText(project.s3Key);

  return body === undefined ? null : renderMdx(body);
}
