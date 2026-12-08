import "server-only";
import type { RestyleEvaluation } from "@/entities/restyle";

export async function getRestyleEvaluation(): Promise<RestyleEvaluation> {
  await Promise.resolve();

  return {
    counts: { passed: 0, fixed: 0, refused: 0, "model error": 0 },
    refusals: [],
  };
}
