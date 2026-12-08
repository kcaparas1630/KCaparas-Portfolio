import { createHash } from "node:crypto";

export interface VisitorSource {
  salt: string;
  now: Date;
  address: string;
}

export function readVisitorAddress(headers: Headers): string {
  const realAddress = headers.get("x-real-ip")?.trim();

  if (realAddress) {
    return realAddress;
  }

  return headers.get("x-forwarded-for")?.split(",").at(-1)?.trim() ?? "";
}

export function hashVisitor({ salt, now, address }: VisitorSource): string {
  const utcDate = now.toISOString().slice(0, 10);

  return createHash("sha256")
    .update(`${salt}${utcDate}${address}`)
    .digest("hex");
}
