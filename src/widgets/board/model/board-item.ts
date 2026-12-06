export type BoardKind =
  "photo" | "about" | "post" | "project" | "link" | "invite" | "visitor";

export interface BoardImage {
  src: string;
  srcset: string;
  alt: string;
}

export interface BoardItem {
  id: string;
  kind: BoardKind;
  word?: string;
  label: string;
  meta?: string;
  title?: string;
  body?: string | undefined;
  href?: string;
  image?: BoardImage;
  createdAt?: string;
  topic?: string;
  pinned?: boolean;
}
