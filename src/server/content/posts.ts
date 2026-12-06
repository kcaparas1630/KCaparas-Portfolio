import "server-only";
import { eq } from "drizzle-orm";
import type { ReactNode } from "react";
import type { Post } from "@/entities/post/model/schema";
import { database } from "@/server/database";
import { content, type Content } from "@/server/database/schema";
import { isProduction } from "@/server/environment";
import { getObjectText } from "@/server/object-storage";
import { renderMdx } from "./mdx";

function toPost(row: Content): Post {
  const meta = row.meta;
  if (!("tag" in meta)) throw new Error(`Post ${row.slug} has no post tag.`);

  return {
    id: row.slug,
    s3Key: row.s3Key,
    data: {
      title: row.title,
      date: row.publishedAt ?? row.createdAt,
      tag: meta.tag,
      readingTime: meta.readingTime,
      excerpt: row.excerpt,
      draft: row.status === "draft",
    },
  };
}

const isVisible = (post: Post): boolean =>
  isProduction ? !post.data.draft : true;

export async function getPublishedPosts(): Promise<Post[]> {
  const rows = await database
    .select()
    .from(content)
    .where(eq(content.category, "blog"));

  return rows
    .map(toPost)
    .filter(isVisible)
    .sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export async function getRecentPosts(limit = 4): Promise<Post[]> {
  return (await getPublishedPosts()).slice(0, limit);
}

export async function getPostById(id: string): Promise<Post | null> {
  return (await getPublishedPosts()).find((post) => post.id === id) ?? null;
}

export async function renderPost(post: Post): Promise<ReactNode> {
  return renderMdx(await getObjectText(post.s3Key));
}
