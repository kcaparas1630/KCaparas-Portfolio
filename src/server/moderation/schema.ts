import { z } from "zod/v4";

export const ModerationResultSchema = z.object({
  verdict: z.enum(["approve", "flag"]),
  confidence: z.number().min(0).max(1),
  reason: z.string().min(1).max(400),
});
