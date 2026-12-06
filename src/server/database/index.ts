import "server-only";
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { environment } from "@/server/environment";
import * as schema from "./schema";

export const database = drizzle(
  postgres(environment.DATABASE_URL, { prepare: false }),
  {
    schema,
  },
);
