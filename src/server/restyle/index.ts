import "server-only";
import type { RestyleEvaluation } from "@/entities/restyle/model/restyle";
import { buildRestyleEvaluation } from "./restyle-evaluation";
import { countRefusalReasons, countRestyleOutcomes } from "./restyle-record";

export async function getRestyleEvaluation(): Promise<RestyleEvaluation> {
  const [outcomeCounts, refusalCounts] = await Promise.all([
    countRestyleOutcomes(),
    countRefusalReasons(),
  ]);

  return buildRestyleEvaluation(outcomeCounts, refusalCounts);
}
