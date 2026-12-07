ALTER TABLE "content" ALTER COLUMN "category" SET DATA TYPE text;--> statement-breakpoint
DROP TYPE "public"."content_category";--> statement-breakpoint
CREATE TYPE "public"."content_category" AS ENUM('blog');--> statement-breakpoint
ALTER TABLE "content" ALTER COLUMN "category" SET DATA TYPE "public"."content_category" USING "category"::"public"."content_category";