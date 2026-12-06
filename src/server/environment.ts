import "server-only";
import { z } from "zod";

const schema = z.object({
  ANTHROPIC_API_KEY: z.string(),
  DATABASE_URL: z.url(),
  RATE_LIMIT_SALT: z.string().optional(),

  AWS_REGION: z.string(),
  AWS_S3_BUCKET: z.string(),
  AWS_ACCESS_KEY_ID: z.string(),
  AWS_SECRET_ACCESS_KEY: z.string(),
  S3_ENDPOINT: z.url().optional(),

  UPSTASH_REDIS_REST_URL: z.url().optional(),
  UPSTASH_REDIS_REST_TOKEN: z.string().optional(),

  GITHUB_TOKEN: z.string().optional(),
});

const provided = Object.fromEntries(
  Object.entries(process.env).filter(([, value]) => value !== ""),
);
const parsed = schema.safeParse(provided);

if (!parsed.success) {
  const problems = parsed.error.issues.map((issue) => {
    const name = issue.path.join(".");

    return `  ${name}: ${provided[name] === undefined ? "missing" : issue.message}`;
  });
  throw new Error(`Invalid environment variables:\n${problems.join("\n")}`);
}

export const environment = parsed.data;

export const isProduction = process.env.NODE_ENV === "production";

export const SITE_URL = "https://kcaparas.dev";
