import {
  index,
  jsonb,
  pgEnum,
  pgTable,
  text,
  timestamp,
  uniqueIndex,
  uuid,
} from "drizzle-orm/pg-core";
import type { PostTag } from "@/entities/post/model/schema";
import { restyleOutcomes } from "@/entities/restyle/model/restyle";

export const contentCategory = pgEnum("content_category", ["blog"]);
export const contentStatus = pgEnum("content_status", ["draft", "published"]);

export interface BlogMeta {
  tag: PostTag;
  readingTime?: number;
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
    meta: jsonb("meta").$type<BlogMeta>().notNull(),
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

export const restyleOutcome = pgEnum("restyle_outcome", restyleOutcomes);

export const restyle = pgTable(
  "restyle",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    visitor: text("visitor").notNull(),
    outcome: restyleOutcome("outcome").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => [
    index("restyle_created_at_index").on(table.createdAt),
    index("restyle_visitor_created_at_index").on(
      table.visitor,
      table.createdAt,
    ),
  ],
).enableRLS();

export const restyleRefusal = pgTable(
  "restyle_refusal",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    restyleId: uuid("restyle_id")
      .notNull()
      .references(() => restyle.id, { onDelete: "cascade" }),
    field: text("field").notNull(),
    reason: text("reason").notNull(),
  },
  (table) => [index("restyle_refusal_restyle_id_index").on(table.restyleId)],
).enableRLS();
