import "server-only";
import { Redis } from "@upstash/redis";
import { environment } from "@/server/environment";

export const redis = new Redis({
  url: environment.UPSTASH_REDIS_REST_URL,
  token: environment.UPSTASH_REDIS_REST_TOKEN,
});
