import type { Metadata } from "next";
import { HEADLINE } from "./profile";

const DEFAULT_TITLE = "kent caparas";
const DEFAULT_DESCRIPTION = `${HEADLINE} If you're hiring, let's talk.`;

export const SITE_IMAGE = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: "Kent Caparas: frontend-leaning full-stack engineer looking for an AI or full-stack role.",
};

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
    openGraph: {
      type: "website",
      title,
      description,
      url: path,
      images: [SITE_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [SITE_IMAGE],
    },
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
