CREATE TYPE "public"."restyle_outcome" AS ENUM('passed', 'fixed', 'refused', 'model error');--> statement-breakpoint
CREATE TABLE "restyle" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"visitor" text NOT NULL,
	"outcome" "restyle_outcome" NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "restyle" ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
CREATE TABLE "restyle_refusal" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"restyle_id" uuid NOT NULL,
	"field" text NOT NULL,
	"reason" text NOT NULL
);
--> statement-breakpoint
ALTER TABLE "restyle_refusal" ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE "restyle_refusal" ADD CONSTRAINT "restyle_refusal_restyle_id_restyle_id_fk" FOREIGN KEY ("restyle_id") REFERENCES "public"."restyle"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "restyle_created_at_index" ON "restyle" USING btree ("created_at");--> statement-breakpoint
CREATE INDEX "restyle_visitor_created_at_index" ON "restyle" USING btree ("visitor","created_at");--> statement-breakpoint
CREATE INDEX "restyle_refusal_restyle_id_index" ON "restyle_refusal" USING btree ("restyle_id");