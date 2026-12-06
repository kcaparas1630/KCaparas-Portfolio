import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";
import { environment } from "@/server/environment";

export const ADMIN_COOKIE = "wall_admin";
export const ADMIN_COOKIE_MAX_AGE = 60 * 60 * 24 * 7;

const PAYLOAD = "admin";

function sign(secret: string): string {
  return `v1.${createHmac("sha256", secret).update(PAYLOAD).digest("hex")}`;
}

function safeEqual(a: string, b: string): boolean {
  const ab = Buffer.from(a);
  const bb = Buffer.from(b);
  if (ab.length !== bb.length) return false;

  return timingSafeEqual(ab, bb);
}

export function makeAdminCookieValue(): string {
  return sign(environment.WALL_ADMIN_TOKEN);
}

export function verifyAdminCookieValue(
  value: string | undefined | null,
): boolean {
  if (!value) return false;

  return safeEqual(value, sign(environment.WALL_ADMIN_TOKEN));
}

export function tokenMatches(provided: string | undefined | null): boolean {
  if (!provided) return false;

  return safeEqual(provided, environment.WALL_ADMIN_TOKEN);
}
