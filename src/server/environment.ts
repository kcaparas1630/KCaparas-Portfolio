import "server-only";
import { z } from "zod";

const schema = z.object({
  DATABASE_URL: z.url(),

  AWS_REGION: z.string(),
  AWS_S3_BUCKET: z.string(),
  AWS_ACCESS_KEY_ID: z.string(),
  AWS_SECRET_ACCESS_KEY: z.string(),
  S3_ENDPOINT: z.url().optional(),

  ANTHROPIC_API_KEY: z.string().optional(),
  RESTYLE_SALT: z.string().optional(),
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
