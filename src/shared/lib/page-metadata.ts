import type { Metadata } from "next";
import { HEADLINE } from "./headline";

const DEFAULT_TITLE = "kent caparas";
const DEFAULT_DESCRIPTION = `${HEADLINE} If you're hiring, let's talk.`;

interface PageMeta {
  path: string;
  title?: string;
  description?: string;
}

export function pageMetadata({
  path,
  title = DEFAULT_TITLE,
  description = DEFAULT_DESCRIPTION,
}: PageMeta): Metadata {
  return {
    title,
    description,
    openGraph: { type: "website", title, description, url: path },
    twitter: { card: "summary_large_image", title, description },
    alternates: {
      canonical: path,
      types: {
        "application/rss+xml": [
          { url: "/rss.xml", title: "Kent Caparas, writing" },
        ],
      },
    },
  };
}
