import "server-only";
import type { ComponentProps, ReactNode } from "react";
import { compileMDX } from "next-mdx-remote/rsc";
import { isSitePath } from "@/shared/lib/carried-query";
import { SiteLink } from "@/shared/ui";

function MdxLink({ href = "", title, children, ...rest }: ComponentProps<"a">) {
  return isSitePath(href) ? (
    <SiteLink href={href} title={title}>
      {children}
    </SiteLink>
  ) : (
    <a href={href} title={title} {...rest}>
      {children}
    </a>
  );
}

export async function renderMdx(source: string): Promise<ReactNode> {
  const { content } = await compileMDX({ source, components: { a: MdxLink } });

  return content;
}
