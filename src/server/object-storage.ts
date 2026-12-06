import "server-only";
import {
  GetObjectCommand,
  PutObjectCommand,
  S3Client,
} from "@aws-sdk/client-s3";
import { environment } from "@/server/environment";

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

export async function putObject(
  key: string,
  body: string,
  contentType = "text/markdown; charset=utf-8",
) {
  await s3.send(
    new PutObjectCommand({
      Bucket: environment.AWS_S3_BUCKET,
      Key: key,
      Body: body,
      ContentType: contentType,
    }),
  );
}

export async function getObjectText(key: string): Promise<string> {
  const object = await s3.send(
    new GetObjectCommand({ Bucket: environment.AWS_S3_BUCKET, Key: key }),
  );
  if (!object.Body) throw new Error(`S3 object has no body: ${key}`);

  return object.Body.transformToString("utf-8");
}
