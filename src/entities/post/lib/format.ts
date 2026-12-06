import type { Post, PostTag } from "../model/schema";

export function formatStamp(date: Date): string {
  const y = date.getUTCFullYear();
  const m = String(date.getUTCMonth() + 1).padStart(2, "0");
  const d = String(date.getUTCDate()).padStart(2, "0");

  return `${String(y)}.${m}.${d}`;
}

export function postTransitionName(post: Pick<Post, "id">): string {
  return `post-${post.id.replace(/[^a-z0-9-]/gi, "-")}`;
}

export function formatTag(tag: PostTag): string {
  return tag.replace(/-/g, " ");
}

export function postHref(post: Pick<Post, "id">): string {
  return `/blog/${post.id}`;
}
