import { readFile } from "node:fs/promises";
import { PutObjectCommand, S3Client } from "@aws-sdk/client-s3";
import { z } from "zod";
import { publishResume } from "./publish-resume";

const environment = z
  .object({
    DIPLEX_URL: z.url(),
    DIPLEX_API_KEY: z.string().optional(),
    AWS_REGION: z.string(),
    AWS_S3_BUCKET: z.string(),
    AWS_ACCESS_KEY_ID: z.string(),
    AWS_SECRET_ACCESS_KEY: z.string(),
    S3_ENDPOINT: z.url().optional(),
  })
  .parse(
    Object.fromEntries(
      Object.entries(process.env).filter(([, value]) => value !== ""),
    ),
  );

const path = process.argv[2];
if (!path) {
  console.error("Usage: bun run resume:render <path to résumé .docx>");
  process.exit(1);
}

const s3 = new S3Client({
  region: environment.AWS_REGION,
  credentials: {
    accessKeyId: environment.AWS_ACCESS_KEY_ID,
    secretAccessKey: environment.AWS_SECRET_ACCESS_KEY,
  },
  ...(environment.S3_ENDPOINT && {
    endpoint: environment.S3_ENDPOINT,
    forcePathStyle: true,
  }),
});

await publishResume({
  document: new Blob([await readFile(path)]),
  render: async (document) => {
    const body = new FormData();

    body.append("document", document, "resume.docx");

    return fetch(new URL("/render", environment.DIPLEX_URL), {
      method: "POST",
      body,
      headers: {
        "Diplex-Api-Version": "1",
        ...(environment.DIPLEX_API_KEY && {
          Authorization: `Bearer ${environment.DIPLEX_API_KEY}`,
        }),
      },
    });
  },
  storage: {
    put: async (key, body, contentType) => {
      await s3.send(
        new PutObjectCommand({
          Bucket: environment.AWS_S3_BUCKET,
          Key: key,
          Body: body,
          ContentType: contentType,
        }),
      );
    },
  },
  renderId: new Date().toISOString().replaceAll(/[:.]/g, "-"),
});

console.log("Résumé published.");
