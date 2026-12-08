import "server-only";
import type { RestyleEvaluation } from "@/entities/restyle/model/restyle";
import { buildRestyleEvaluation } from "./restyle-evaluation";
import { countRefusalReasons, countRestyleOutcomes } from "./restyle-record";

export async function getRestyleEvaluation(): Promise<
  RestyleEvaluation | undefined
> {
  try {
    const [outcomeCounts, refusalCounts] = await Promise.all([
      countRestyleOutcomes(),
      countRefusalReasons(),
    ]);

    return buildRestyleEvaluation(outcomeCounts, refusalCounts);
  } catch (error) {
    console.error(
      `restyle: could not read the evaluation panel: ${error instanceof Error ? error.message : String(error)}`,
    );

    return undefined;
  }
}
