import "server-only";
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { env } from "@/server/environment";
import * as schema from "./schema";

export const db = drizzle(postgres(env.DATABASE_URL, { prepare: false }), {
  schema,
});
