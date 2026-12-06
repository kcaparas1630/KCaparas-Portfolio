import "server-only";
import type { ReactNode } from "react";
import { compileMDX } from "next-mdx-remote/rsc";

export async function renderMdx(source: string): Promise<ReactNode> {
  const { content } = await compileMDX({ source });

  return content;
}
