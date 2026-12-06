import "server-only";
import { requestIp } from "@/server/rate-limit/request-ip";

export function createContext({ req }: { req: Request }) {
  return { ip: requestIp(req.headers) };
}

export type Context = ReturnType<typeof createContext>;
