import "server-only";
import { Ratelimit } from "@upstash/ratelimit";
import { environment } from "@/server/environment";
import { redis } from "@/server/redis";

async function hashIp(ip: string): Promise<string> {
  const data = new TextEncoder().encode(
    `${ip}:${environment.RATE_LIMIT_SALT ?? ""}`,
  );
  const digest = await crypto.subtle.digest("SHA-256", data);

  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("")
    .slice(0, 24);
}

export interface RateLimitResult {
  success: boolean;
  remaining: number;
  reset: number;
}

export function createRateLimiter(prefix: string, perHour: number) {
  const limiter = new Ratelimit({
    redis,
    limiter: Ratelimit.slidingWindow(perHour, "1 h"),
    prefix,
    analytics: false,
  });

  return async (ip: string): Promise<RateLimitResult> =>
    limiter.limit(await hashIp(ip));
}
