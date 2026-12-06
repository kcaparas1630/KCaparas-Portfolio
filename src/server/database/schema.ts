import {
  jsonb,
  pgEnum,
  pgTable,
  text,
  timestamp,
  uniqueIndex,
  uuid,
} from "drizzle-orm/pg-core";
import type { PostTag } from "@/entities/post/model/schema";
import type { ProjectStatus } from "@/entities/project/model/schema";

export const contentCategory = pgEnum("content_category", ["blog", "project"]);
export const contentStatus = pgEnum("content_status", ["draft", "published"]);

export interface BlogMeta {
  tag: PostTag;
  readingTime?: number;
}

export interface ProjectMeta {
  status: ProjectStatus;
  tags: string[];
  projectType?: string;
  cardLine?: string;
  featured?: number;
  image?: string;
  lastUpdated?: string;
  latestRelease?: string;
  repo?: string;
  demo?: string;
}

export const content = pgTable(
  "content",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    slug: text("slug").notNull(),
    category: contentCategory("category").notNull(),
    title: text("title").notNull(),
    excerpt: text("excerpt").notNull(),
    status: contentStatus("status").notNull().default("draft"),
    publishedAt: timestamp("published_at", { withTimezone: true }),
    s3Key: text("s3_key").notNull(),
    meta: jsonb("meta").$type<BlogMeta | ProjectMeta>().notNull(),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow()
      .$onUpdate(() => new Date()),
  },
  (table) => [
    uniqueIndex("content_category_slug_unique").on(table.category, table.slug),
  ],
).enableRLS();

export type Content = typeof content.$inferSelect;
export type NewContent = typeof content.$inferInsert;
